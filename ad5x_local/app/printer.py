"""Small allowlisted LAN adapter; credentials and raw replies never reach the UI."""
import asyncio
import base64
import copy
import ipaddress
import json
import re
from pathlib import Path
import xml.etree.ElementTree as ET
import zipfile

import aiohttp

PRIVATE = tuple(ipaddress.ip_network(n) for n in ('10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16'))
IDLE = {'ready', 'idle', 'completed'}


class PrinterError(Exception):
    pass


def safe_name(name):
    if not isinstance(name, str) or not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.() -]{0,119}\.3mf', name, re.I):
        raise ValueError('Use a simple .3mf filename, up to 124 characters; no directories.')
    return name


def parse_plate(path):
    """Inspect a bounded sliced archive without extracting user paths or executing G-code."""
    try:
        with zipfile.ZipFile(path) as archive:
            entries = archive.infolist()
            if len(entries) > 200 or len({i.filename for i in entries}) != len(entries):
                raise ValueError('Archive has too many or duplicate entries.')
            if sum(i.file_size for i in entries) > 256 * 1024 * 1024:
                raise ValueError('Uncompressed archive is too large.')
            gcode = [i for i in entries if i.filename.endswith('.gcode')]
            if len(gcode) != 1 or not gcode[0].file_size:
                raise ValueError('Export one sliced plate, not a project or several plates.')
            info = archive.getinfo('Metadata/slice_info.config')
            if info.file_size > 1024 * 1024 or info.file_size > max(1, info.compress_size) * 200:
                raise ValueError('Invalid slice metadata size.')
            xml = archive.read(info)
            if b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
                raise ValueError('XML declarations are not allowed.')
            root = ET.fromstring(xml)
            plates = root.findall('plate')
            if len(plates) != 1:
                raise ValueError('Only one sliced plate is supported.')
            meta = {m.get('key'): m.get('value') for m in plates[0].findall('metadata')}
            if 'ad5x' not in str(meta.get('printer_model_id', '')).lower():
                raise ValueError('This plate must be sliced for AD5X.')
            tools = []
            for filament in plates[0].findall('filament'):
                tool = int(filament.get('id', '0')) - 1
                material = filament.get('type', '')
                color = filament.get('color', '')
                if not 0 <= tool <= 3 or not re.fullmatch(r'[A-Za-z0-9 _+-]{1,24}', material) or not re.fullmatch(r'#[a-fA-F0-9]{6}', color):
                    raise ValueError('Invalid filament metadata.')
                tools.append({'tool': tool, 'material': material, 'color': color})
            if not 1 <= len(tools) <= 4 or len({t['tool'] for t in tools}) != len(tools):
                raise ValueError('Invalid tool list.')
            return {'tools': tools, 'seconds': float(meta.get('prediction', '0')), 'grams': float(meta.get('weight', '0'))}
    except (zipfile.BadZipFile, KeyError, ET.ParseError, OSError) as error:
        raise ValueError('The file is not a supported sliced 3MF.') from error


def public_status(detail):
    def percentage(key):
        value = detail.get(key)
        return value if type(value) is int and 0 <= value <= 300 else None

    def number(key, fallback=0):
        try:
            value = float(detail.get(key, fallback))
            return value if abs(value) < 1e9 else fallback
        except (TypeError, ValueError):
            return fallback
    slots = []
    for raw in detail.get('matlStationInfo', {}).get('slotInfos', [])[:4]:
        slot = raw.get('slotId')
        if slot not in (1, 2, 3, 4):
            continue
        color = raw.get('materialColor', '')
        slots.append({'id': slot, 'loaded': raw.get('hasFilament') is True,
                      'material': str(raw.get('materialName', ''))[:24],
                      'color': '#' + color.lstrip('#').upper()
                      if isinstance(color, str) and re.fullmatch(r'#?[0-9a-fA-F]{6}', color) else '#667085'})
    return {'online': True, 'state': str(detail.get('status', 'unknown'))[:32],
            'speed_percent': percentage('printSpeedAdjust'),
            'model_fan_percent': percentage('coolingFanSpeed'),
            'model': 'AD5X', 'firmware': str(detail.get('firmwareVersion', ''))[:40],
            'progress': max(0, min(100, number('printProgress') * 100)),
            'nozzle': number('rightTemp'), 'nozzle_target': number('rightTargetTemp'),
            'bed': number('platTemp'), 'bed_target': number('platTargetTemp'),
            'layer': int(number('printLayer')), 'layers': int(number('targetPrintLayer')),
            'remaining': number('estimatedTime'), 'elapsed': number('printDuration'),
            'filename': str(detail.get('printFileName', ''))[:160], 'slots': slots,
            'storage_gb': number('remainingDiskSpace'),
            'error_code': str(detail.get('errorCode') or '')[:48],
            'z_offset': number('zAxisCompensation', None),
            'chamber_fan_percent': percentage('chamberFanSpeed'),
            'left_fan_percent': percentage('coolingFanLeftSpeed')}


def make_mappings(tools, choices, status):
    if not isinstance(choices, dict) or len(choices) != len(tools):
        raise ValueError('Choose one IFS slot per tool.')
    result, used = [], set()
    for tool in tools:
        slot_id = choices.get(str(tool['tool']))
        slot = next((s for s in status['slots'] if s['id'] == slot_id), None)
        if not slot or not slot['loaded'] or slot_id in used:
            raise ValueError('Choose a unique loaded IFS slot for each tool.')
        if slot['material'].strip().upper() != tool['material'].strip().upper():
            raise ValueError('The file and loaded slot must use the same material.')
        used.add(slot_id)
        result.append({'toolId': tool['tool'], 'slotId': slot_id, 'materialName': tool['material'],
                       'toolMaterialColor': tool['color'], 'slotMaterialColor': slot['color']})
    return result


DEMO_DETAIL = {'pid': 38, 'status': 'printing', 'firmwareVersion': 'demo',
               'printSpeedAdjust': 100, 'coolingFanSpeed': 60, 'chamberFanSpeed': 0,
               'coolingFanLeftSpeed': 0, 'zAxisCompensation': 0,
               'printProgress': 0.42, 'rightTemp': 221, 'rightTargetTemp': 220,
               'platTemp': 60, 'platTargetTemp': 60, 'printLayer': 126, 'targetPrintLayer': 300,
               'estimatedTime': 3480, 'printDuration': 2520, 'printFileName': 'organizer.gcode.3mf',
               'remainingDiskSpace': 4.8,
               'matlStationInfo': {'slotInfos': [
                   {'slotId': 1, 'hasFilament': True, 'materialName': 'PLA', 'materialColor': '#B4EDC4'},
                   {'slotId': 2, 'hasFilament': True, 'materialName': 'PETG', 'materialColor': '#303641'},
                   {'slotId': 3, 'hasFilament': True, 'materialName': 'PLA', 'materialColor': '#F5B76D'},
                   {'slotId': 4, 'hasFilament': False, 'materialName': '', 'materialColor': '#667085'}]}}


def file_estimate(value):
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if 0 < number < 1e9 else None


class Printer:
    def __init__(self, options):
        self.demo = options.get('demo_mode', True)
        self.host = options.get('printer_host', '')
        self.identity = {'serialNumber': options.get('serial_number', ''), 'checkCode': options.get('check_code', '')}
        if not self.demo:
            ip = ipaddress.IPv4Address(self.host)
            if not any(ip in subnet for subnet in PRIVATE):
                raise ValueError('Printer host must be a private LAN IPv4 address.')
            if not re.fullmatch(r'SN[A-Za-z0-9_-]+', self.identity['serialNumber']) or not re.fullmatch(r'[a-fA-F0-9]{8}', self.identity['checkCode']):
                raise ValueError('Set the printer serial number and LAN check code in addon options.')
        self.session = None
        self.lock = asyncio.Lock()
        self.demo_detail = copy.deepcopy(DEMO_DETAIL)

    async def close(self):
        if self.session:
            await self.session.close()

    async def http(self):
        if self.session is None:
            self.session = aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=12), trust_env=False)
        return self.session

    async def moonraker(self, resource):
        paths = {
            'status': '/printer/objects/query?print_stats&bed_mesh&extruder&heater_bed&display_status',
            'files': '/server/files/list?root=gcodes',
            'led': '/printer/objects/query?led%20chamber_led',
            'messages': '/server/gcode_store?count=30',
            'timelapse_settings': '/machine/timelapse/settings',
            'timelapse_files': '/server/files/list?root=timelapse',
        }
        try:
            session = await self.http()
            async with session.get(f'http://{self.host}:7125{paths[resource]}', allow_redirects=False,
                                   timeout=aiohttp.ClientTimeout(total=5)) as reply:
                reply.raise_for_status()
                return (await reply.json())['result']
        except (aiohttp.ClientError, TimeoutError, ValueError, KeyError) as error:
            raise PrinterError('Moonraker jest niedostępny.') from error

    async def delete_zmod_file(self, path):
        from urllib.parse import quote

        try:
            session = await self.http()
            url = f'http://{self.host}:7125/server/files/gcodes/{quote(path, safe="")}'
            async with session.delete(url, allow_redirects=False,
                                      timeout=aiohttp.ClientTimeout(total=8)) as reply:
                reply.raise_for_status()
        except (aiohttp.ClientError, TimeoutError) as error:
            raise PrinterError('Moonraker nie potwierdził usunięcia pliku.') from error

    async def set_zmod_led(self, enabled):
        script = 'LED_ON' if enabled else 'LED_OFF'
        try:
            session = await self.http()
            async with session.post(f'http://{self.host}:7125/printer/gcode/script',
                                    json={'script': script}, allow_redirects=False,
                                    timeout=aiohttp.ClientTimeout(total=8)) as reply:
                reply.raise_for_status()
                if (await reply.json()).get('result') != 'ok':
                    raise PrinterError('Moonraker nie potwierdził zmiany oświetlenia.')
        except (aiohttp.ClientError, TimeoutError, ValueError) as error:
            raise PrinterError('Moonraker nie potwierdził zmiany oświetlenia.') from error

    async def post(self, endpoint, body=None):
        if endpoint not in {'/detail', '/gcodeList', '/control', '/gcodeThumb', '/printGcode'}:
            raise ValueError('Unsupported printer operation.')
        try:
            session = await self.http()
            async with session.post(f'http://{self.host}:8898{endpoint}', json=dict(self.identity, **(body or {})), allow_redirects=False) as reply:
                if reply.status != 200:
                    raise PrinterError('Printer refused the request.')
                raw = bytearray()
                async for chunk in reply.content.iter_chunked(64 * 1024):
                    raw.extend(chunk)
                    if len(raw) > 2 * 1024 * 1024:
                        raise PrinterError('Printer reply was too large.')
                data = json.loads(raw)
                if data.get('code') != 0:
                    raise PrinterError('Printer rejected the request; check LAN mode and pairing.')
                return data
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as error:
            raise PrinterError('Printer is unavailable or returned an invalid reply.') from error

    async def status(self):
        detail = self.demo_detail if self.demo else (await self.post('/detail')).get('detail', {})
        if detail.get('pid') != 38:
            raise PrinterError('Only a confirmed AD5X (PID 38) is supported.')
        return public_status(detail)

    async def recent(self):
        if self.demo:
            return [{'name': 'organizer.gcode.3mf', 'seconds': 6000, 'grams': 48},
                    {'name': 'desk-tray.gcode.3mf', 'seconds': 4200, 'grams': 32}]
        data = await self.post('/gcodeList')
        files = []
        details = {}
        for entry in (data.get('gcodeListDetail') or []):
            if isinstance(entry, dict) and isinstance(entry.get('gcodeFileName'), str):
                details[entry['gcodeFileName']] = entry
        for name in (data.get('gcodeList') or list(details))[:10]:
            if isinstance(name, dict):
                entry = name
                name = entry.get('gcodeFileName')
            else:
                entry = details.get(name, {}) if isinstance(name, str) else {}
            if not isinstance(name, str):
                continue
            try:
                safe_name(name)
                tools = []
                for item in (entry.get('gcodeToolDatas') or [])[:4]:
                    if not isinstance(item, dict):
                        continue
                    color = item.get('materialColor')
                    tools.append({
                        'tool': item.get('toolId'),
                        'material': str(item.get('materialName') or '')[:32],
                        'color': color if isinstance(color, str) and re.fullmatch(r'#?[0-9a-fA-F]{6}', color) else None,
                        'grams': file_estimate(item.get('filamentWeight')),
                    })
                files.append({'name': name, 'seconds': file_estimate(entry.get('printingTime')),
                              'grams': file_estimate(entry.get('totalFilamentWeight')), 'tools': tools})
            except ValueError:
                pass
        return files

    async def tune_print(self, name, action, value):
        detail = self.demo_detail if self.demo else (await self.post('/detail')).get('detail', {})
        status = public_status(detail)
        if detail.get('pid') != 38 or status['state'] != 'printing' or status['layer'] < 2 or not name or name != status['filename']:
            raise ValueError('Ustawienia są dostępne od drugiej warstwy bieżącego wydruku.')
        fields = {'speed': 'printSpeedAdjust', 'coolingFan': 'coolingFanSpeed',
                  'chamberFan': 'chamberFanSpeed', 'coolingLeftFan': 'coolingFanLeftSpeed',
                  'zAxisCompensation': 'zAxisCompensation'}
        args = {key: detail.get(source) for key, source in fields.items()}
        if any(type(args[key]) is not int or not 0 <= args[key] <= (300 if key == 'speed' else 100)
               for key in ('speed', 'coolingFan', 'chamberFan', 'coolingLeftFan')):
            raise ValueError('Drukarka nie zwróciła pełnych ustawień prędkości i chłodzenia.')
        z = args['zAxisCompensation']
        if type(z) not in (int, float) or not -10 <= z <= 10:
            raise ValueError('Drukarka nie zwróciła aktualnej kompensacji Z.')
        target = {'speed': 'speed', 'silent': 'speed', 'fan': 'coolingFan', 'chamber-fan': 'chamberFan'}[action]
        args[target] = 50 if action == 'silent' else value
        if self.demo:
            self.demo_detail.update(printSpeedAdjust=args['speed'], coolingFanSpeed=args['coolingFan'],
                                    chamberFanSpeed=args['chamberFan'])
        else:
            await self.post('/control', {'payload': {'cmd': 'printerCtl_cmd', 'args': args}})

    async def configure_slot(self, slot, material, color):
        if self.demo:
            for item in self.demo_detail['matlStationInfo']['slotInfos']:
                if item['slotId'] == slot:
                    item['materialColor'] = color
                    item['materialName'] = material
        else:
            await self.post('/control', {'payload': {'cmd': 'msConfig_cmd',
                            'args': {'slot': slot, 'mt': material, 'rgb': color[1:]}}})

    async def start_saved(self, name, mappings, *, leveling=False):
        safe_name(name)
        if not self.demo:
            await self.post('/printGcode', {
                'fileName': name, 'levelingBeforePrint': leveling,
                'firstLayerInspection': False, 'flowCalibration': False,
                'timeLapseVideo': False, 'useMatlStation': True,
                'gcodeToolCnt': len(mappings), 'materialMappings': mappings,
            })

    async def thumbnail(self, name):
        safe_name(name)
        if self.demo:
            return None
        try:
            async with self.lock:
                data = await self.post('/gcodeThumb', {'fileName': name})
            raw = base64.b64decode(data.get('imageData', ''), validate=True)
        except (PrinterError, ValueError, TypeError):
            return None
        if raw.startswith(b'\x89PNG\r\n\x1a\n'):
            return raw, 'image/png'
        if raw.startswith(b'\xff\xd8\xff'):
            return raw, 'image/jpeg'
        return None

    async def upload(self, path, name, mappings):
        """Upload only. Never accepts a printNow/startNow parameter from the caller."""
        safe_name(name)
        if self.demo:
            return
        headers = dict(self.identity, fileSize=str(Path(path).stat().st_size), printNow='false',
                       levelingBeforePrint='false', flowCalibration='false', firstLayerInspection='false',
                       timeLapseVideo='false', useMatlStation='true', gcodeToolCnt=str(len(mappings)),
                       materialMappings=base64.b64encode(json.dumps(mappings).encode()).decode())
        session = await self.http()
        try:
            with open(path, 'rb') as stream:
                form = aiohttp.FormData()
                form.add_field('gcodeFile', stream, filename=name, content_type='application/octet-stream')
                async with session.post(f'http://{self.host}:8898/uploadGcode', data=form, headers=headers,
                                        expect100=True, allow_redirects=False,
                                        timeout=aiohttp.ClientTimeout(total=300)) as reply:
                    data = await reply.json(content_type=None)
                    if reply.status != 200 or data.get('code') != 0:
                        raise PrinterError('Printer did not confirm the upload.')
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as error:
            raise PrinterError('Upload outcome is unknown. Check printer files before retrying.') from error

    async def control(self, action):
        if action in ('led-on', 'led-off'):
            if not self.demo:
                await self.post('/control', {'payload': {'cmd': 'lightControl_cmd',
                                'args': {'status': 'open' if action == 'led-on' else 'close'}}})
            return
        if action == 'home-axes':
            if not self.demo:
                await self.home_axes()
            return
        if action not in ('pause', 'resume', 'cancel', 'clear-completed'):
            raise ValueError('Unsupported control.')
        if self.demo:
            self.demo_detail['status'] = {'pause': 'paused', 'resume': 'printing', 'cancel': 'ready',
                                          'clear-completed': 'ready'}[action]
            return
        if action == 'clear-completed':
            await self.post('/control', {'payload': {'cmd': 'stateCtrl_cmd', 'args': {'action': 'setClearPlatform'}}})
            return
        await self.post('/control', {'payload': {'cmd': 'jobCtl_cmd', 'args': {'jobID': '', 'action': 'continue' if action == 'resume' else action}}})

    async def home_axes(self):
        try:
            async with asyncio.timeout(20):
                reader, writer = await asyncio.open_connection(self.host, 8899, limit=4096)
                try:
                    writer.write(b'~G28\r\n')
                    await writer.drain()
                    for _ in range(32):
                        line = (await reader.readline()).strip().lower()
                        if line == b'ok':
                            return
                        if not line or b'error' in line:
                            break
                finally:
                    writer.close()
        except (OSError, TimeoutError, ValueError) as error:
            raise PrinterError('Brak potwierdzenia bazowania. Sprawdź stan drukarki.') from error
        raise PrinterError('Drukarka nie potwierdziła bazowania osi.')
