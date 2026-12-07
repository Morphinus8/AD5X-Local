"""Persist saved-file plans and dispatch only explicitly armed jobs."""
import asyncio
import json
import secrets
import time
from urllib.parse import unquote

from aiohttp import web

from .printer import IDLE, PrinterError, make_mappings, safe_name


class Plans:
    def __init__(self, path, printer, enabled, zmod=False):
        self.path = path
        self.printer = printer
        self.enabled = enabled
        self.zmod = zmod
        self.rows = json.loads(path.read_text()) if path.exists() else []
        for row in self.rows:
            if row['state'] in ('dispatching', 'ready'):
                row['state'] = 'unknown'
        self.save()

    def save(self):
        scratch = self.path.with_suffix('.tmp')
        scratch.write_text(json.dumps(self.rows))
        scratch.replace(self.path)

    async def files(self):
        try:
            rows = await self.printer.recent()
        except PrinterError:
            rows, recent_unavailable = [], True
        else:
            recent_unavailable = False
        history = self.path.parent / 'sent-files.json'
        sent = json.loads(history.read_text(encoding='utf-8')) if history.exists() else []
        receipts = {row['name']: row for row in sent}
        recent = {row['name'] for row in rows}
        missing = receipts.keys() - recent
        try:
            stored = await self.storage_paths()
        except PrinterError:
            stored = {}
        confirmed = []
        for row in rows:
            receipt = receipts.get(row['name'], {})
            file = dict(row, deletable=row['name'] in stored)
            if not file.get('tools') and receipt.get('tools'):
                file['tools'] = receipt['tools']
            if 'upload_mapping' in receipt:
                file['upload_mapping'] = receipt['upload_mapping']
            confirmed.append(file)
        extra = [dict(row, upload_receipt=row['name'] not in stored, deletable=row['name'] in stored)
                 for row in sent if row['name'] in missing]
        return extra + confirmed, recent_unavailable

    async def storage_paths(self):
        if not self.zmod or self.printer.demo:
            return {}
        paths = {}
        for row in await self.printer.moonraker('files'):
            path = row.get('path')
            if not isinstance(path, str) or '/' in path or '\\' in path:
                continue
            name = unquote(path)
            if name in paths:
                paths[name] = None
            else:
                paths[name] = path
        return {name: path for name, path in paths.items() if path is not None}

    async def tools(self, name):
        rows, _ = await self.files()
        file = next((row for row in rows if row['name'] == name and not row.get('upload_receipt')), None)
        if file is None:
            raise ValueError('Nie udało się potwierdzić obecności pliku na drukarce.')
        tools = file.get('tools', [])
        if not tools or any(type(t.get('tool')) is not int or not 0 <= t['tool'] <= 3
                            or not t.get('material') or not t.get('color') for t in tools):
            raise ValueError('Plik nie zawiera pełnych danych filamentu IFS.')
        if len({tool['tool'] for tool in tools}) != len(tools):
            raise ValueError('Nieprawidłowe dane narzędzi pliku.')
        return [dict(tool, color='#' + tool['color'].lstrip('#')) for tool in tools]

    async def dispatch(self, row):
        async with self.printer.lock:
            if row['state'] not in ('scheduled', 'ready'):
                return
            if not self.enabled or (row['state'] == 'scheduled' and time.time() - row['at'] > 30):
                row.update(state='skipped', message='Start wyłączony lub minął zaplanowany termin.')
                self.save()
                return
            try:
                if any(time.time() - item.get('sent_at', 0) < 60 for item in self.rows):
                    raise ValueError('Inne polecenie startu zostało niedawno wysłane.')
                tools = await self.tools(row['name'])
                if tools != row['tools']:
                    raise ValueError('Dane pliku zmieniły się od czasu potwierdzenia.')
                status = await self.printer.status()
                if status['state'] not in IDLE:
                    raise ValueError('Drukarka jest zajęta.')
                mappings = make_mappings(tools, row['slots'], status)
                if mappings != row['mappings']:
                    raise ValueError('Obsada lub kolory slotów IFS uległy zmianie.')
            except (ValueError, PrinterError) as error:
                row.update(state='skipped', message=str(error))
                self.save()
                return
            if row['state'] == 'cancelled':
                return
            if row['state'] == 'scheduled' and time.time() - row['at'] > 30:
                row.update(state='skipped', message='Minął zaplanowany termin.')
                self.save()
                return
            row['state'] = 'dispatching'
            row['sent_at'] = time.time()
            self.save()
            try:
                await self.printer.start_saved(row['name'], mappings, leveling=row.get('leveling', True))
            except PrinterError:
                row.update(state='unknown', message='Sprawdź drukarkę. Polecenie nie zostanie ponowione.')
            else:
                row['state'] = 'sent'
            self.save()

    async def run(self):
        while True:
            for row in list(self.rows):
                if row['state'] == 'scheduled' and row['at'] <= time.time():
                    await self.dispatch(row)
            await asyncio.sleep(1)


async def list_plans(request):
    plans = request.app['plans']
    return web.json_response(dict(enabled=plans.enabled, rows=[
        {key: row.get(key) for key in ('id', 'name', 'state', 'at', 'message')}
        for row in plans.rows
    ]))


async def add_plan(request):
    plans = request.app['plans']
    data = await request.json()
    if not isinstance(data, dict):
        raise web.HTTPBadRequest()
    name = safe_name(data.get('name'))
    mode = data.get('mode')
    if mode not in ('queue', 'start', 'schedule') or data.get('confirmed') is not True:
        raise web.HTTPBadRequest(text='Potwierdź wybrane działanie.')
    if len(plans.rows) >= 40:
        raise web.HTTPConflict(text='Usuń niepotrzebne pozycje z kolejki.')
    row = dict(id=secrets.token_urlsafe(12), name=name, state='queued')
    if mode == 'queue':
        rows, _ = await plans.files()
        if not any(file['name'] == name and not file.get('upload_receipt') for file in rows):
            raise web.HTTPNotFound(text='Nie ma tego pliku na aktualnej liście.')
    else:
        if not plans.enabled:
            raise web.HTTPForbidden(text='Start z aplikacji jest wyłączony.')
        at = data.get('at')
        if mode == 'schedule' and (type(at) not in (float, int) or not 5 <= at - time.time() <= 7*86400):
            raise web.HTTPBadRequest(text='Wybierz termin od 5 sekund do 7 dni w przyszłości.')
        tools = await plans.tools(name)
        slots = data.get('slots')
        if not isinstance(slots, dict) or any(type(value) is not int for value in slots.values()):
            raise web.HTTPBadRequest(text='Wybierz sloty IFS.')
        mappings = make_mappings(tools, slots, await plans.printer.status())
        row.update(state='scheduled' if mode == 'schedule' else 'ready', at=at if mode == 'schedule' else None,
                   tools=tools, slots=slots, mappings=mappings, leveling=data.get('leveling') is True)
    plans.rows.append(row)
    plans.save()
    if mode == 'start':
        await plans.dispatch(row)
    return await list_plans(request)


async def remove_plan(request):
    plans = request.app['plans']
    row = next((r for r in plans.rows if r['id'] == request.match_info['id']), None)
    if row is None:
        raise web.HTTPNotFound()
    if row['state'] in ('dispatching', 'ready'):
        raise web.HTTPConflict(text='Wysyłanie polecenia już trwa.')
    row['state'] = 'cancelled'
    plans.rows.remove(row)
    plans.save()
    return await list_plans(request)
