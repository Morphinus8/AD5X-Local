"""HA ingress + optional independent authenticated PWA. No HA token required."""
import asyncio
from collections import OrderedDict
import hashlib
import hmac
import json
import logging
import os
from pathlib import Path
import re
import secrets
import time
from urllib.parse import quote, urlsplit

from aiohttp import ClientError, ClientTimeout, MultipartReader, web

from .printer import Printer, PrinterError, IDLE, parse_plate, make_mappings, safe_name
from .plans import Plans, add_plan, list_plans, remove_plan
from .camera_frames import CameraFrames, camera_zip, delete_camera_run

STATIC = Path(__file__).parent / 'static'
MAX_FILE = 100 * 1024 * 1024
IFS_MATERIALS = ('PLA', 'PLA-CF', 'PETG', 'PETG-CF', 'ABS', 'TPU', 'SILK', 'PA',
                 'PA-CF', 'PAHT-CF', 'PC', 'PC-ABS', 'PET-CF', 'PPS-CF')
INGRESS_PROXY = '172.30.32.2'


def is_ingress(request):
    return request.remote == INGRESS_PROXY and bool(re.fullmatch(r'/api/hassio_ingress/[A-Za-z0-9_-]+/?', request.headers.get('X-Ingress-Path', '')))


def base_path(request):
    return request.headers['X-Ingress-Path'].rstrip('/') + '/' if is_ingress(request) else '/'


def read_json(path, default):
    return json.loads(path.read_text(encoding='utf-8')) if path.exists() else default


def write_json(path, value):
    temp = path.with_suffix('.tmp')
    temp.write_text(json.dumps(value, indent=2), encoding='utf-8')
    temp.chmod(0o600)
    temp.replace(path)


@web.middleware
async def security(request, handler):
    app = request.app
    now = time.monotonic()
    for key, value in list(app['sessions'].items()):
        if value['expires'] <= now:
            del app['sessions'][key]
    ingress = is_ingress(request)
    session = app['sessions'].get(hashlib.sha256(request.cookies.get('ad5x_session', '').encode()).hexdigest())
    request['session'] = session
    request['authenticated'] = ingress or bool(session) or app['dev_demo']
    try:
        if request.path.startswith('/api/') and request.path not in ('/api/session', '/api/login') and not request['authenticated']:
            raise web.HTTPUnauthorized(text='Sign in through Home Assistant or with the standalone password.')
        if request.method not in ('GET', 'HEAD'):
            # Ingress proxy is the sole trusted source of forwarded origin headers.
            origin = request.headers.get('Origin')
            expected_host = request.headers.get('X-Forwarded-Host', request.host) if ingress else request.host
            if not origin or urlsplit(origin).netloc != expected_host:
                raise web.HTTPForbidden(text='Cross-origin request rejected.')
            if request.path != '/api/login':
                expected = app['ingress_csrf'] if ingress or app['dev_demo'] else (session or {}).get('csrf', '')
                supplied = request.headers.get('X-CSRF-Token', '')
                if not expected or not hmac.compare_digest(supplied, expected):
                    raise web.HTTPForbidden(text='Invalid request token; reload the app.')
        response = await handler(request)
    except web.HTTPException as error:
        headers = {k: v for k, v in error.headers.items() if k.lower() != 'content-type'}
        response = web.json_response({'error': error.text}, status=error.status, headers=headers)
    except (ValueError, KeyError, json.JSONDecodeError):
        response = web.json_response({'error': 'Invalid request or unsupported sliced file.'}, status=400)
    except PrinterError as error:
        response = web.json_response({'error': str(error)}, status=502)
    except Exception:
        # No exception payload, request body, address, headers or secrets in logs.
        logging.getLogger('ad5x_local').error('Request failed; sensitive diagnostics suppressed.')
        response = web.json_response({'error': 'Operation failed. Check the printer before retrying.'}, status=500)
    response.headers.update({'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'})
    if request.path.startswith('/api/'):
        response.headers['Cache-Control'] = 'no-store'
    return response


async def session_info(request):
    authenticated = request['authenticated']
    ingress = is_ingress(request)
    csrf = request.app['ingress_csrf'] if ingress or request.app['dev_demo'] else (request['session'] or {}).get('csrf')
    return web.json_response({'authenticated': authenticated, 'csrf': csrf if authenticated else None,
                             'demo': request.app['printer'].demo, 'controls': request.app['allow_controls'],
                             'tuning': request.app['allow_print_tuning'], 'uploads': request.app['allow_uploads'],
                             'ingress': ingress, 'version': '0.1.61', 'ifs_materials': IFS_MATERIALS,
                             'zmod': request.app['zmod_enabled']})


async def login(request):
    app = request.app
    now = time.monotonic()
    # Track failures only. Successful sign-ins never consume a shared proxy allowance.
    for key, value in list(app['failures'].items()):
        if value['until'] <= now:
            del app['failures'][key]
    ip = request.remote or 'unknown'
    record = app['failures'].get(ip, {'count': 0, 'until': now + 900})
    if record['count'] >= 6:
        return web.json_response({'error': 'Too many failed attempts. Try again later.'}, status=429,
                                 headers={'Retry-After': str(max(1, int(record['until'] - now)))})
    data = await request.json()
    password = data.get('password', '')
    valid = isinstance(password, str) and len(password) <= 512 and bool(app['password_hash'])
    candidate = await asyncio.to_thread(hashlib.pbkdf2_hmac, 'sha256', password.encode() if valid else b'', app['salt'], 300000)
    if not valid or not hmac.compare_digest(candidate, app['password_hash']):
        record['count'] += 1
        if len(app['failures']) >= 1000:
            app['failures'].pop(next(iter(app['failures'])))
        app['failures'][ip] = record
        raise web.HTTPUnauthorized(text='Incorrect password or standalone sign-in is disabled.')
    app['failures'].pop(ip, None)
    token, csrf = secrets.token_urlsafe(32), secrets.token_urlsafe(32)
    if len(app['sessions']) >= 100:
        app['sessions'].pop(next(iter(app['sessions'])))
    app['sessions'][hashlib.sha256(token.encode()).hexdigest()] = {'csrf': csrf, 'expires': now + 4 * 3600}
    response = web.json_response({'ok': True})
    response.set_cookie('ad5x_session', token, httponly=True, samesite='Strict', max_age=4 * 3600,
                        secure=app['secure_cookie'], path=base_path(request))
    return response


async def logout(request):
    digest = hashlib.sha256(request.cookies.get('ad5x_session', '').encode()).hexdigest()
    request.app['sessions'].pop(digest, None)
    response = web.json_response({'ok': True})
    response.del_cookie('ad5x_session', path=base_path(request))
    return response


async def status(request):
    app = request.app
    path = app['data'] / 'printer-events.json'
    try:
        snapshot = await app['printer'].status()
    except PrinterError:
        record_printer_event(path, {'state': 'offline', 'error_code': ''})
        raise
    record_printer_event(path, snapshot)
    return web.json_response(snapshot)


def record_printer_event(path, snapshot):
    event = {key: snapshot[key] for key in ('state', 'error_code')}
    try:
        rows = read_json(path, [])
        if not rows or any(rows[0].get(key) != value for key, value in event.items()):
            write_json(path, [dict(event, timestamp=int(time.time())), *rows[:199]])
    except (OSError, ValueError):
        logging.getLogger('ad5x_local').warning('Could not persist printer event')


async def printer_events(request):
    return web.json_response({'events': read_json(request.app['data'] / 'printer-events.json', [])})


async def zmod_info(request):
    printer = request.app['printer']
    if not request.app['zmod_enabled'] or printer.demo:
        raise web.HTTPNotFound(text='Obsługa Z-Mod jest wyłączona.')
    resource = request.match_info['resource']
    if resource not in ('status', 'files', 'messages'):
        raise web.HTTPNotFound()
    data = await printer.moonraker(resource)
    if resource == 'status':
        objects = data['status']
        mesh = objects.get('bed_mesh', {})
        return web.json_response({'print': objects.get('print_stats', {}),
                                  'mesh': {'name': mesh.get('profile_name'), 'points': mesh.get('probed_matrix', []),
                                           'profiles': [{'name': name, 'points': profile.get('points', [])}
                                                        for name, profile in mesh.get('profiles', {}).items()]},
                                  'nozzle': objects.get('extruder', {}), 'bed': objects.get('heater_bed', {})})
    if resource == 'files':
        return web.json_response({'files': [dict(path=row.get('path'), size=row.get('size')) for row in data]})
    return web.json_response({'messages': [row for row in data.get('gcode_store', []) if row.get('type') == 'response']})


async def camera_snapshot(printer):
    try:
        session = await printer.http()
        async with session.get(f'http://{printer.host}/webcam/?action=stream', allow_redirects=False,
                               timeout=ClientTimeout(total=8, connect=5, sock_read=8)) as upstream:
            if upstream.status != 200 or upstream.content_type != 'multipart/x-mixed-replace':
                raise PrinterError('Kamera nie udostępnia strumienia MJPEG.')
            frame = await MultipartReader.from_response(upstream).next()
            if frame is None:
                raise PrinterError('Kamera nie zwróciła klatki.')
            image = bytearray()
            while chunk := await frame.read_chunk():
                image.extend(chunk)
                if len(image) > 2 * 1024 * 1024:
                    raise PrinterError('Klatka kamery jest za duża.')
            if not image.startswith(b'\xff\xd8'):
                raise PrinterError('Nieprawidłowa klatka kamery.')
            return bytes(image)
    except (ClientError, OSError, ValueError):
        raise PrinterError('Kamera jest niedostępna.') from None


async def camera_media(request):
    printer = request.app['printer']
    if not request.app['zmod_enabled'] or printer.demo:
        raise web.HTTPNotFound()
    if request.match_info['mode'] == 'snapshot':
        return web.Response(body=await camera_snapshot(printer), content_type='image/jpeg',
                            headers={'Cache-Control': 'no-store'})
    response = None
    try:
        session = await printer.http()
        async with session.get(f'http://{printer.host}/webcam/?action=stream', allow_redirects=False,
                               timeout=ClientTimeout(total=None, connect=5, sock_read=8)) as upstream:
            if upstream.status != 200 or upstream.content_type != 'multipart/x-mixed-replace':
                raise PrinterError('Kamera nie udostępnia strumienia MJPEG.')
            response = web.StreamResponse(headers={'Content-Type': upstream.headers['Content-Type'],
                                                   'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'})
            await response.prepare(request)
            async for chunk in upstream.content.iter_any():
                await response.write(chunk)
    except (ClientError, OSError, ValueError):
        if response is None:
            raise PrinterError('Kamera jest niedostępna.') from None
    return response


async def printer_screen(request):
    printer = request.app['printer']
    if not request.app['zmod_enabled'] or printer.demo:
        raise web.HTTPNotFound(text='Ekran wymaga obsługi Z-Mod.')
    session = await printer.http()
    base = f'http://{printer.host}/screen/'
    try:
        if request.method == 'GET':
            async with session.get(base + 'snapshot', allow_redirects=False,
                                   timeout=ClientTimeout(total=4)) as reply:
                if reply.status != 200 or reply.content_type != 'image/jpeg':
                    raise PrinterError('Ekran drukarki jest niedostępny.')
                image = await reply.content.readexactly(reply.content_length) if (
                    reply.content_length is not None and 0 < reply.content_length <= 1024 * 1024
                ) else b''
                if not image.startswith(b'\xff\xd8'):
                    raise PrinterError('Ekran drukarki nie zwrócił obrazu.')
            return web.Response(body=image, content_type='image/jpeg')
        require_writes(request)
        body = await request.json()
        if not isinstance(body, dict):
            raise web.HTTPBadRequest()
        x, y = body.get('x'), body.get('y')
        if type(x) is not int or type(y) is not int or not (0 <= x < 800 and 0 <= y < 480):
            raise web.HTTPBadRequest(text='Dotyk poza ekranem.')
        async with printer.lock:
            for action in ('down', 'up'):
                params = {'act': action, 'x': str(x), 'y': str(y)}
                if action == 'up':
                    params['tap'] = '1'
                async with session.get(base + 'touch', params=params, allow_redirects=False,
                                       timeout=ClientTimeout(total=3)) as reply:
                    if reply.status != 200:
                        raise PrinterError('Drukarka nie potwierdziła dotyku.')
    except (ClientError, TimeoutError, asyncio.IncompleteReadError) as error:
        raise PrinterError('Brak odpowiedzi ekranu drukarki.') from error
    return web.json_response({'ok': True})


async def camera_frames(request):
    capture = request.app['camera_frames']
    if not request.app['zmod_enabled'] or request.app['printer'].demo:
        raise web.HTTPNotFound()
    if request.method == 'POST':
        require_writes(request)
        body = await request.json()
        if type(body.get('enabled')) is not bool:
            raise web.HTTPBadRequest()
        capture.set_enabled(body['enabled'])
    return web.json_response(capture.summary())


def timelapse_filename(name):
    return bool(re.fullmatch(r'[^/\\\x00-\x1f]{1,200}\.mp4', name, re.I))


async def camera_timelapse(request):
    printer = request.app['printer']
    if not request.app['zmod_enabled'] or printer.demo:
        raise web.HTTPNotFound()
    name = request.match_info.get('name')
    if name is None:
        try:
            settings = await printer.moonraker('timelapse_settings')
            rows = await printer.moonraker('timelapse_files')
        except PrinterError:
            return web.json_response({'available': False, 'files': []})
        return web.json_response({'available': True, 'enabled': settings.get('enabled'),
                                  'mode': settings.get('mode'),
                                  'files': [row['path'] for row in rows if timelapse_filename(row.get('path', ''))]})
    if not timelapse_filename(name):
        raise web.HTTPNotFound()
    session = await printer.http()
    async with session.get(f'http://{printer.host}:7125/server/files/timelapse/{quote(name, safe="")}',
                           allow_redirects=False, timeout=ClientTimeout(total=None, connect=5, sock_read=15)) as upstream:
        if upstream.status != 200:
            raise web.HTTPNotFound(text='Film jest niedostępny.')
        response = web.StreamResponse(headers={'Content-Type': 'video/mp4',
                                               'Content-Disposition': f"attachment; filename*=UTF-8''{quote(name, safe='')}",
                                               'Cache-Control': 'no-store',
                                               'X-Content-Type-Options': 'nosniff'})
        await response.prepare(request)
        try:
            async for chunk in upstream.content.iter_chunked(65536):
                await response.write(chunk)
        except (ClientError, OSError):
            pass
        return response


async def file_thumbnail(request):
    try:
        result = await request.app['printer'].thumbnail(request.query.get('name', ''))
    except ValueError as error:
        raise web.HTTPBadRequest(text=str(error)) from error
    if result is None:
        raise web.HTTPNotFound(text='Brak podglądu pliku.')
    body, content_type = result
    return web.Response(body=body, content_type=content_type, headers={'Cache-Control': 'no-store'})


async def files(request):
    rows, recent_unavailable = await request.app['plans'].files()
    return web.json_response({'files': rows, 'source': 'recent', 'full_storage': False,
                              'recent_unavailable': recent_unavailable})


async def remove_file(request):
    body = await request.json()
    if not isinstance(body, dict) or body.get('confirmed') is not True:
        raise web.HTTPBadRequest(text='Potwierdź usunięcie.')
    name = safe_name(body.get('name'))
    mode = body.get('mode')
    if mode not in ('history', 'printer'):
        raise web.HTTPBadRequest()
    plans = request.app['plans']
    printer = request.app['printer']
    history = request.app['data'] / 'sent-files.json'
    async with printer.lock:
        receipts = read_json(history, [])
        remaining = [row for row in receipts if row['name'] != name]
        if mode == 'history':
            if len(remaining) == len(receipts):
                raise web.HTTPNotFound(text='Tego wpisu już nie ma w historii.')
        else:
            require_writes(request)
            if any(row['name'] == name and row['state'] in ('scheduled', 'ready', 'dispatching')
                   for row in plans.rows):
                raise web.HTTPConflict(text='Najpierw anuluj zaplanowany wydruk tego pliku.')
            path = (await plans.storage_paths()).get(name)
            if not path:
                raise web.HTTPNotFound(text='Pliku nie znaleziono w pamięci dostępnej przez Moonraker.')
            state = (await printer.moonraker('status'))['status']['print_stats']['state']
            if state not in ('standby', 'complete', 'cancelled', 'error'):
                raise web.HTTPConflict(text='Poczekaj, aż drukarka zakończy pracę.')
            await printer.delete_zmod_file(path)
        if len(remaining) != len(receipts):
            write_json(history, remaining)
    return web.json_response({'ok': True})


def require_writes(request):
    if not request.app['allow_controls']:
        raise web.HTTPForbidden(text='Writes are disabled. Enable allow_controls in Home Assistant addon options.')


async def stage(request):
    if not request.app['allow_uploads']:
        raise web.HTTPForbidden(text='Przesyłanie plików jest wyłączone.')
    app = request.app
    # Fail before reading a potentially large file when the printer is busy.
    if (await app['printer'].status())['state'] not in IDLE:
        raise web.HTTPConflict(text='Wait until the printer is ready before uploading.')
    for ident, old in list(app['staged'].items()):
        if old['expires'] < time.monotonic():
            old['path'].unlink(missing_ok=True)
            del app['staged'][ident]
    if len(app['staged']) >= 4:
        raise web.HTTPTooManyRequests(text='Finish or cancel a pending upload first.')
    reader = await request.multipart()
    part = await reader.next()
    if not part or part.name != 'file':
        raise ValueError('File required.')
    name = safe_name(part.filename)
    ident = secrets.token_urlsafe(24)
    path = app['data'] / 'staging' / (ident + '.3mf')
    size = 0
    try:
        with path.open('xb') as stream:
            path.chmod(0o600)
            while chunk := await part.read_chunk(64 * 1024):
                size += len(chunk)
                if size > MAX_FILE:
                    raise web.HTTPRequestEntityTooLarge(max_size=MAX_FILE, actual_size=size)
                stream.write(chunk)
        meta = await asyncio.to_thread(parse_plate, path)
        app['staged'][ident] = {'path': path, 'name': name, 'meta': meta, 'expires': time.monotonic() + 900}
        return web.json_response({'id': ident, 'name': name, **meta})
    except BaseException:
        path.unlink(missing_ok=True)
        raise


async def discard(request):
    data = await request.json()
    entry = request.app['staged'].pop(data.get('id', ''), None)
    if entry:
        entry['path'].unlink(missing_ok=True)
    return web.json_response({'ok': True})


async def commit(request):
    if not request.app['allow_uploads']:
        raise web.HTTPForbidden(text='Przesyłanie plików jest wyłączone.')
    app = request.app
    data = await request.json()
    if data.get('upload_only') is not True or data.get('start_now') not in (None, False):
        raise ValueError('Upload-only acknowledgement required.')
    async with app['printer'].lock:
        entry = app['staged'].pop(data.get('id', ''), None)
        if not entry or entry['expires'] < time.monotonic():
            if entry:
                entry['path'].unlink(missing_ok=True)
            raise web.HTTPGone(text='Upload expired. Choose the file again.')
        try:
            current = await app['printer'].status()
            if current['state'] not in IDLE:
                raise web.HTTPConflict(text='Printer became busy; no file was sent.')
            mappings = make_mappings(entry['meta']['tools'], data.get('slots'), current)
            await app['printer'].upload(entry['path'], entry['name'], mappings)
            receipt = dict(entry['meta'], name=entry['name'], upload_mapping=mappings)
            history_saved = True
            try:
                history_path = app['data'] / 'sent-files.json'
                previous = read_json(history_path, [])
                remaining = [row for row in previous if row['name'] != receipt['name']]
                write_json(history_path, [receipt, *remaining[:49]])
            except (OSError, ValueError):
                logging.exception('Could not save upload history')
                history_saved = False
            return web.json_response({'ok': True, 'name': entry['name'], 'started': False,
                                      'history_saved': history_saved})
        finally:
            entry['path'].unlink(missing_ok=True)


async def control(request):
    require_writes(request)
    data = await request.json()
    if data.get('confirm') is not True:
        raise ValueError('Confirmation required.')
    action = request.match_info['action']
    allowed = {'pause': {'printing'}, 'resume': {'paused'}, 'cancel': {'printing', 'paused'},
               'clear-completed': {'completed'}, 'home-axes': {'ready', 'idle'},
               'led-on': None, 'led-off': None, 'led-toggle': None}
    if action not in allowed:
        raise web.HTTPNotFound()
    printer = request.app['printer']
    async with printer.lock:
        if action == 'led-toggle':
            if not request.app['zmod_enabled'] or printer.demo:
                raise web.HTTPConflict(text='Przełącznik LED wymaga Z-Mod.')
            data = await printer.moonraker('led')
            colors = data.get('status', {}).get('led chamber_led', {}).get('color_data')
            if not colors or any(not row or any(type(channel) not in (int, float) for channel in row) for row in colors):
                raise web.HTTPConflict(text='Nie udało się odczytać stanu LED.')
            enabled = not any(channel > 0 for row in colors for channel in row)
            await printer.set_zmod_led(enabled)
            return web.json_response({'ok': True, 'led_enabled': enabled})
        if request.app['zmod_enabled'] and not printer.demo and action in ('led-on', 'led-off'):
            await printer.set_zmod_led(action == 'led-on')
        else:
            state = (await printer.status())['state']
            if allowed[action] is not None and state not in allowed[action]:
                raise web.HTTPConflict(text='The printer state changed. Refresh before trying again.')
            await printer.control(action)
    return web.json_response({'ok': True})


async def configure_slot(request):
    require_writes(request)
    data = await request.json()
    slot_id, color = data.get('slot'), data.get('color')
    material = data.get('material')
    if material is not None and material not in IFS_MATERIALS:
        raise web.HTTPBadRequest(text='Wybierz rodzaj filamentu z listy.')
    if type(slot_id) is not int or slot_id not in (1, 2, 3, 4) or not isinstance(color, str) or not re.fullmatch(r'#[0-9a-fA-F]{6}', color):
        raise web.HTTPBadRequest(text='Wybierz slot IFS i prawidłowy kolor.')
    printer = request.app['printer']
    async with printer.lock:
        status = await printer.status()
        if status['state'] not in IDLE:
            raise web.HTTPConflict(text='Filament można edytować, gdy drukarka jest gotowa do pracy.')
        slot = next((item for item in status['slots'] if item['id'] == slot_id), None)
        if not slot or not slot['loaded'] or not (material or slot['material']):
            raise web.HTTPConflict(text='Załaduj filament i wybierz jego rodzaj.')
        await printer.configure_slot(slot_id, material or slot['material'], color.upper())
    return web.json_response({'ok': True})


async def tune_print(request):
    if not request.app['allow_print_tuning']:
        raise web.HTTPForbidden(text='Regulacja wydruku jest wyłączona.')
    data = await request.json()
    if not isinstance(data, dict) or data.get('confirmed') is not True:
        raise web.HTTPBadRequest(text='Potwierdź zmianę ustawienia.')
    action, value = data.get('action'), data.get('value')
    if action not in ('speed', 'fan', 'chamber-fan', 'silent') or (action != 'silent' and
            (type(value) is not int or not (0 if action in ('fan', 'chamber-fan') else 25) <= value <= 100)):
        raise web.HTTPBadRequest(text='Niedozwolona wartość.')
    printer = request.app['printer']
    async with printer.lock:
        try:
            await printer.tune_print(data.get('name'), action, value)
        except ValueError as error:
            raise web.HTTPConflict(text=str(error)) from error
    return web.json_response({'ok': True})


async def index(request):
    return web.Response(text=(STATIC/'index.html').read_text(encoding='utf-8').replace('__BASE__', base_path(request)), content_type='text/html')


async def asset(request):
    name = request.match_info['name']
    types = {'app.js': 'application/javascript', 'style.css': 'text/css', 'sw.js': 'application/javascript', 'icon.svg': 'image/svg+xml', 'ad5x-ifs.jpg': 'image/jpeg', 'ad5x-angle.png': 'image/png', 'ad5x-open.png': 'image/png', 'ad5x-clean.png': 'image/png', 'ad5x-user-loaded.jpg': 'image/jpeg'}
    if name not in types:
        raise web.HTTPNotFound()
    return web.Response(body=(STATIC/name).read_bytes(), content_type=types[name], headers={'Cache-Control': 'no-cache'})


async def manifest(request):
    base = base_path(request)
    return web.json_response({'id': base, 'name': 'AD5X Local', 'short_name': 'AD5X', 'start_url': base,
        'scope': base, 'display': 'standalone', 'background_color': '#101713', 'theme_color': '#101713',
        'icons': [{'src': base+'icon.svg', 'sizes': 'any', 'type': 'image/svg+xml', 'purpose': 'any maskable'}]})


def create_app(options, data_dir, printer=None, dev_demo=False):
    if dev_demo and options.get('demo_mode') is not True:
        raise ValueError('Open development mode is restricted to synthetic demo data.')
    password = options.get('standalone_password', '')
    if password and (not isinstance(password, str) or len(password) < 20):
        raise ValueError('Standalone password must have at least 20 characters.')
    data = Path(data_dir)
    data.mkdir(parents=True, exist_ok=True)
    (data/'staging').mkdir(exist_ok=True)
    # Only our own private scratch directory is cleaned; no user-selected paths.
    for scratch in (data/'staging').glob('*.3mf'):
        scratch.unlink()
    app = web.Application(middlewares=[security], client_max_size=MAX_FILE+1024*1024)
    app['printer'] = printer or Printer(options)
    app['plans'] = Plans(data/'print-plans.json', app['printer'], options.get('allow_print_start') is True,
                         zmod=options.get('zmod_enabled') is True)
    app['data'] = data
    app['allow_controls'] = options.get('allow_controls') is True
    app['allow_uploads'] = options.get('allow_uploads') is True or app['allow_controls']
    app['allow_print_tuning'] = options.get('allow_print_tuning') is True
    app['zmod_enabled'] = options.get('zmod_enabled') is True
    app['camera_frames'] = CameraFrames(data / 'camera-frames', app['printer'], camera_snapshot)
    app['dev_demo'] = dev_demo
    app['secure_cookie'] = options.get('standalone_cookie_secure', True) is True
    app['sessions'], app['failures'], app['staged'] = {}, {}, {}
    app['ingress_csrf'] = secrets.token_urlsafe(32)
    app['salt'] = secrets.token_bytes(32)
    app['password_hash'] = hashlib.pbkdf2_hmac('sha256', password.encode(), app['salt'], 300000) if password else b''
    app.router.add_get('/', index)
    app.router.add_get('/manifest.webmanifest', manifest)
    app.router.add_get('/api/session', session_info)
    app.router.add_post('/api/login', login)
    app.router.add_post('/api/logout', logout)
    app.router.add_get('/api/status', status)
    app.router.add_get('/api/diagnostics/events', printer_events)
    app.router.add_get('/api/zmod/{resource}', zmod_info)
    app.router.add_get(r'/api/camera/{mode:live|snapshot}', camera_media)
    app.router.add_get('/api/camera/timelapse', camera_timelapse)
    app.router.add_get('/api/camera/timelapse/{name}', camera_timelapse)
    app.router.add_get('/api/screen', printer_screen)
    app.router.add_post('/api/screen', printer_screen)
    app.router.add_get('/api/camera/frames', camera_frames)
    app.router.add_post('/api/camera/frames', camera_frames)
    app.router.add_get('/api/camera/frames/{ident}', camera_zip)
    app.router.add_delete('/api/camera/frames/{ident}', delete_camera_run)
    app.router.add_get('/api/files', files)
    app.router.add_delete('/api/files', remove_file)
    app.router.add_get('/api/files/thumbnail', file_thumbnail)
    app.router.add_get('/api/plans', list_plans)
    app.router.add_post('/api/plans', add_plan)
    app.router.add_delete('/api/plans/{id}', remove_plan)
    app.router.add_post('/api/uploads/stage', stage)
    app.router.add_post('/api/uploads/discard', discard)
    app.router.add_post('/api/uploads/commit', commit)
    app.router.add_post('/api/control/{action}', control)
    app.router.add_post('/api/print-tuning', tune_print)
    app.router.add_post('/api/ifs/color', configure_slot)
    app.router.add_get('/{name}', asset)

    async def plan_worker(_app):
        task = asyncio.create_task(_app['plans'].run())
        capture = asyncio.create_task(_app['camera_frames'].run()) if _app['zmod_enabled'] and not _app['printer'].demo else None
        try:
            yield
        finally:
            task.cancel()
            if capture:
                capture.cancel()
            await asyncio.gather(task, *([capture] if capture else []), return_exceptions=True)
    app.cleanup_ctx.append(plan_worker)

    async def close(_app):
        await _app['printer'].close()
        for entry in _app['staged'].values():
            entry['path'].unlink(missing_ok=True)
    app.on_cleanup.append(close)
    return app
