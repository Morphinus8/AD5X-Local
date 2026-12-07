"""Collect printer camera frames by layer and serve archives of completed runs."""
import asyncio
import json
import re
import secrets
import shutil
import tempfile
import time
from pathlib import Path
from zipfile import ZipFile

from aiohttp import web

from .printer import PrinterError

MIN_FREE = 1024 ** 3
MAX_RUN_BYTES = 512 * 1024 ** 2


class CameraFrames:
    def __init__(self, root, printer, snapshot):
        self.root = root
        self.printer = printer
        self.snapshot = snapshot
        self.enabled = False
        self.active = None
        self.error = ''
        self.archive_lock = asyncio.Lock()
        if root.exists():
            for run in root.glob('*/run.json'):
                data = json.loads(run.read_text(encoding='utf-8'))
                if not data.get('finished'):
                    data['finished'] = 'interrupted'
                    self.save(run, data)

    @staticmethod
    def save(path, data):
        temp = path.with_suffix('.tmp')
        temp.write_text(json.dumps(data), encoding='utf-8')
        temp.replace(path)

    def set_enabled(self, enabled):
        self.enabled = enabled
        self.error = ''
        if not enabled:
            self.finish('stopped')

    def finish(self, state):
        if self.active:
            self.active['finished'] = state
            self.save(self.root / self.active['id'] / 'run.json', self.active)
            self.active = None

    def summary(self):
        runs = [json.loads(p.read_text(encoding='utf-8')) for p in self.root.glob('*/run.json')]
        runs.sort(key=lambda row: row['started'], reverse=True)
        return {'enabled': self.enabled, 'error': self.error, 'runs': runs}

    async def run(self):
        while True:
            if self.enabled:
                try:
                    await self.capture()
                except (OSError, PrinterError) as error:
                    self.error = str(error) if isinstance(error, PrinterError) else 'Błąd zapisu klatki.'
            await asyncio.sleep(1 if self.active else 2)

    async def capture(self):
        status = await self.printer.status()
        state = status['state']
        if state != 'printing':
            if self.active and state in ('completed', 'cancel', 'cancelled', 'ready', 'idle', 'error'):
                self.finish(state)
                self.enabled = False
            return
        layer = status['layer']
        if not self.enabled or not status['filename'] or layer < 1:
            return
        if self.active and self.active['name'] != status['filename']:
            self.finish('interrupted')
            self.enabled = False
            return
        if self.active is None:
            ident = secrets.token_hex(8)
            (self.root / ident).mkdir(parents=True, mode=0o700)
            self.active = {'id': ident, 'name': status['filename'], 'started': int(time.time()),
                           'layers': [], 'expected': status['layers'], 'bytes': 0, 'finished': None}
            self.save(self.root / ident / 'run.json', self.active)
        run = self.active
        if layer in run['layers']:
            return
        if run['bytes'] >= MAX_RUN_BYTES or shutil.disk_usage(self.root).free < MIN_FREE:
            self.error = 'Pominięto dalsze klatki z powodu limitu miejsca.'
            self.finish('storage_limit')
            self.enabled = False
            return
        jpeg = await self.snapshot(self.printer)
        if self.active is not run:
            return
        # A slow snapshot may arrive after the printer has moved to another layer.
        current = await self.printer.status()
        if self.active is not run or current['state'] not in ('printing', 'paused') or (
                current['filename'], current['layer']) != (run['name'], layer):
            return
        path = self.root / run['id'] / f'{layer:06d}.jpg'
        temp = path.with_suffix('.tmp')
        temp.write_bytes(jpeg)
        temp.replace(path)
        run['layers'].append(layer)
        run['bytes'] += len(jpeg)
        run['expected'] = max(run['expected'], current['layers'])
        self.save(path.parent / 'run.json', run)
        self.error = ''


def write_zip(folder, target, metadata):
    with ZipFile(target, 'w') as archive:
        archive.writestr('warstwy.json', json.dumps(metadata, ensure_ascii=False, indent=2))
        for path in sorted(folder.glob('*.jpg')):
            archive.write(path, path.name)


async def camera_zip(request):
    if not request.app['zmod_enabled'] or request.app['printer'].demo:
        raise web.HTTPNotFound()
    ident = request.match_info['ident']
    if not re.fullmatch(r'[a-f0-9]{16}', ident):
        raise web.HTTPNotFound()
    capture = request.app['camera_frames']
    folder = capture.root / ident
    meta = folder / 'run.json'
    if not meta.is_file():
        raise web.HTTPNotFound()
    data = json.loads(meta.read_text(encoding='utf-8'))
    if not data.get('finished'):
        raise web.HTTPConflict(text='Zakończ zbieranie klatek przed pobraniem ZIP.')
    if shutil.disk_usage(capture.root).free < data['bytes'] + 1024 ** 2:
        raise web.HTTPInsufficientStorage(text='Za mało miejsca na plik ZIP.')
    with tempfile.TemporaryDirectory(dir=capture.root) as directory:
        target = Path(directory) / 'frames.zip'
        async with capture.archive_lock:
            if not meta.is_file():
                raise web.HTTPNotFound()
            await asyncio.to_thread(write_zip, folder, target, data)
        response = web.StreamResponse(headers={'Content-Type': 'application/zip',
                                               'Content-Disposition': f'attachment; filename="AD5X-{ident}.zip"',
                                               'Content-Length': str(target.stat().st_size),
                                               'Cache-Control': 'no-store'})
        await response.prepare(request)
        try:
            with target.open('rb') as stream:
                while chunk := stream.read(65536):
                    await response.write(chunk)
        except OSError:
            pass
        return response


async def delete_camera_run(request):
    if not request.app['zmod_enabled'] or request.app['printer'].demo:
        raise web.HTTPNotFound()
    ident = request.match_info['ident']
    if not re.fullmatch(r'[a-f0-9]{16}', ident):
        raise web.HTTPNotFound()
    capture = request.app['camera_frames']
    folder = capture.root / ident
    async with capture.archive_lock:
        meta = folder / 'run.json'
        if not meta.is_file():
            raise web.HTTPNotFound()
        data = json.loads(meta.read_text(encoding='utf-8'))
        if not data.get('finished') or (capture.active and capture.active['id'] == ident):
            raise web.HTTPConflict(text='Zakończ zbieranie klatek przed usunięciem sesji.')
        shutil.rmtree(folder)
    return web.json_response(capture.summary())
