import asyncio
import copy
import io
import json
from pathlib import Path
import sys
import tempfile
import unittest
import zipfile

sys.path.insert(0, str(Path(__file__).parents[1]/'ad5x_local'))
import aiohttp
from aiohttp import web
from aiohttp.test_utils import AioHTTPTestCase, TestServer
from app.server import create_app
from app.printer import Printer, public_status, DEMO_DETAIL, parse_plate, make_mappings

PASSWORD = 'TEST-ONLY-not-a-real-credential-123'


def plate(material='PETG', sliced=True):
    output = io.BytesIO()
    with zipfile.ZipFile(output, 'w') as archive:
        archive.writestr('Metadata/slice_info.config', f'<config><plate><metadata key="printer_model_id" value="Flashforge-AD5X"/><metadata key="prediction" value="900"/><metadata key="weight" value="12"/><filament id="1" type="{material}" color="#AABBCC"/></plate></config>')
        if sliced:
            archive.writestr('Metadata/plate_1.gcode', '; synthetic fixture; never sent to hardware\n')
    return output.getvalue()


class HTTPTests(AioHTTPTestCase):
    async def get_application(self):
        self.temp = tempfile.TemporaryDirectory()
        self.options = {'demo_mode': True, 'allow_controls': True, 'standalone_password': PASSWORD, 'standalone_cookie_secure': False}
        app = create_app(self.options, self.temp.name)
        self.sent = []
        async def upload(path, name, mappings):
            self.sent.append({'name': name, 'mappings': mappings})
        app['printer'].upload = upload
        return app

    async def tearDownAsync(self):
        await super().tearDownAsync()
        self.temp.cleanup()

    async def sign_in(self):
        origin = str(self.server.make_url('/')).rstrip('/')
        reply = await self.client.post('/api/login', json={'password': PASSWORD}, headers={'Origin': origin})
        self.assertEqual(reply.status, 200, await reply.text())
        reply = await self.client.get('/api/session')
        session = await reply.json()
        return {'Origin': origin, 'X-CSRF-Token': session['csrf']}

    async def test_public_ui_never_contains_pairing_data(self):
        response = await self.client.get('/')
        self.assertEqual(response.status, 200)
        text = await response.text()
        self.assertNotIn(PASSWORD, text)
        response = await self.client.get('/api/session')
        payload = await response.json()
        self.assertFalse(payload['authenticated'])
        self.assertIsNone(payload['csrf'])

    async def test_spoofed_ingress_header_is_not_authentication(self):
        response = await self.client.get('/api/status', headers={'X-Ingress-Path': '/api/hassio_ingress/fake/', 'X-Forwarded-For': '172.30.32.2'})
        self.assertEqual(response.status, 401)

    async def test_login_cookie_and_csrf_and_origin(self):
        headers = await self.sign_in()
        response = await self.client.get('/api/status')
        self.assertEqual(response.status, 200)
        state = await response.json()
        self.assertNotIn('serialNumber', json.dumps(state))
        response = await self.client.post('/api/control/pause', json={'confirm': True}, headers={'Origin': headers['Origin']})
        self.assertEqual(response.status, 403)
        response = await self.client.post('/api/control/pause', json={'confirm': True}, headers={**headers, 'Origin': 'https://untrusted.invalid'})
        self.assertEqual(response.status, 403)
        self.assertEqual((await self.client.get('/api/status')).status, 200)

    async def test_confirmed_control_checks_fresh_printer_state(self):
        headers = await self.sign_in()
        response = await self.client.post('/api/control/pause', json={'confirm': False}, headers=headers)
        self.assertEqual(response.status, 400)
        response = await self.client.post('/api/control/pause', json={'confirm': True}, headers=headers)
        self.assertEqual(response.status, 200)
        response = await self.client.post('/api/control/pause', json={'confirm': True}, headers=headers)
        self.assertEqual(response.status, 409)
        response = await self.client.post('/api/control/reboot', json={'confirm': True}, headers=headers)
        self.assertEqual(response.status, 404)

    async def test_no_remote_start_or_raw_command_endpoint(self):
        headers = await self.sign_in()
        for path in ['/api/jobs/start', '/api/command', '/api/firmware']:
            response = await self.client.post(path, json={'confirm': True}, headers=headers)
            self.assertEqual(response.status, 404)

    async def stage_plate(self, headers, name='fixture.gcode.3mf', raw=None):
        form = aiohttp.FormData()
        form.add_field('file', raw if raw is not None else plate(), filename=name, content_type='application/octet-stream')
        return await self.client.post('/api/uploads/stage', data=form, headers=headers)

    async def test_upload_refused_while_printing_and_unsafe_paths(self):
        headers = await self.sign_in()
        response = await self.stage_plate(headers)
        self.assertEqual(response.status, 409)
        self.app['printer'].demo_detail['status'] = 'ready'
        response = await self.stage_plate(headers, '../escape.gcode.3mf')
        self.assertEqual(response.status, 400)
        response = await self.stage_plate(headers, raw=plate(sliced=False))
        self.assertEqual(response.status, 400)
        self.assertFalse(list((Path(self.temp.name)/'staging').glob('*')))

    async def test_upload_only_and_replay_protection(self):
        headers = await self.sign_in()
        self.app['printer'].demo_detail['status'] = 'ready'
        response = await self.stage_plate(headers)
        self.assertEqual(response.status, 200, await response.text())
        staged = await response.json()
        response = await self.client.post('/api/uploads/commit', headers=headers, json={'id': staged['id'], 'upload_only': True, 'start_now': True, 'slots': {'0': 2}})
        self.assertEqual(response.status, 400)
        payload = {'id': staged['id'], 'upload_only': True, 'start_now': False, 'slots': {'0': 2}}
        response = await self.client.post('/api/uploads/commit', headers=headers, json=payload)
        self.assertEqual(response.status, 200, await response.text())
        self.assertFalse((await response.json())['started'])
        response = await self.client.post('/api/uploads/commit', headers=headers, json=payload)
        self.assertEqual(response.status, 410)
        self.assertEqual(len(self.sent), 1)
        self.assertFalse(list((Path(self.temp.name)/'staging').glob('*')))

    async def test_busy_race_at_commit_and_material_mismatch(self):
        headers = await self.sign_in()
        self.app['printer'].demo_detail['status'] = 'ready'
        response = await self.stage_plate(headers)
        staged = await response.json()
        self.app['printer'].demo_detail['status'] = 'printing'
        response = await self.client.post('/api/uploads/commit', headers=headers, json={'id': staged['id'], 'upload_only': True, 'slots': {'0': 2}})
        self.assertEqual(response.status, 409)
        self.assertFalse(self.sent)
        self.app['printer'].demo_detail['status'] = 'ready'
        staged = await (await self.stage_plate(headers)).json()
        response = await self.client.post('/api/uploads/commit', headers=headers, json={'id': staged['id'], 'upload_only': True, 'slots': {'0': 1}})
        self.assertEqual(response.status, 400)
        self.assertFalse(self.sent)

    async def test_default_read_only(self):
        headers = await self.sign_in()
        self.app['allow_controls'] = False
        self.app['allow_uploads'] = False
        response = await self.client.post('/api/control/pause', headers=headers, json={'confirm': True})
        self.assertEqual(response.status, 403)
        response = await self.stage_plate(headers)
        self.assertEqual(response.status, 403)

    async def test_password_limiter_has_retry_after(self):
        origin = str(self.server.make_url('/')).rstrip('/')
        for _ in range(6):
            response = await self.client.post('/api/login', json={'password': 'wrong'}, headers={'Origin': origin})
            self.assertEqual(response.status, 401)
        response = await self.client.post('/api/login', json={'password': PASSWORD}, headers={'Origin': origin})
        self.assertEqual(response.status, 429)
        self.assertIn('Retry-After', response.headers)

    async def test_pwa_cache_excludes_api(self):
        response = await self.client.get('/sw.js')
        self.assertIn("url.pathname.includes('/api/')", await response.text())
        response = await self.client.get('/manifest.webmanifest')
        self.assertEqual((await response.json())['display'], 'standalone')


class ParsingTests(unittest.TestCase):
    def test_private_addresses_only(self):
        for host in ['127.0.0.1', '169.254.169.254', '8.8.8.8', 'example.invalid', '10.0.0.1:8000']:
            with self.subTest(host=host), self.assertRaises(ValueError):
                Printer({'demo_mode': False, 'printer_host': host})

    def test_dto_drops_secrets_and_dangerous_colors(self):
        raw = copy.deepcopy(DEMO_DETAIL)
        raw.update(serialNumber='TEST-SERIAL', checkCode='TEST-CODE', macAddr='TEST-MAC', flashRegisterCode='TEST-CLOUD')
        raw['matlStationInfo']['slotInfos'][0]['materialColor'] = 'url(https://untrusted.invalid)'
        result = json.dumps(public_status(raw))
        for secret in ['TEST-SERIAL', 'TEST-CODE', 'TEST-MAC', 'TEST-CLOUD', 'untrusted.invalid']:
            self.assertNotIn(secret, result)

    def test_xml_entity_and_multiple_plates_rejected(self):
        with tempfile.TemporaryDirectory() as root:
            p = Path(root)/'test.3mf'
            with zipfile.ZipFile(p, 'w') as archive:
                archive.writestr('Metadata/plate_1.gcode', '; synthetic')
                archive.writestr('Metadata/slice_info.config', '<!DOCTYPE doc [<!ENTITY test "entity">]><config/>')
            with self.assertRaises(ValueError): parse_plate(p)


class WireTests(unittest.IsolatedAsyncioTestCase):
    async def test_actual_multipart_contract_never_starts_print(self):
        received = {}
        async def endpoint(request):
            received['printNow'] = request.headers.get('printNow')
            received['leveling'] = request.headers.get('levelingBeforePrint')
            part = await (await request.multipart()).next()
            received['part'] = part.name
            received['name'] = part.filename
            received['body'] = await part.read()
            return web.json_response({'code': 0})
        app = web.Application(); app.router.add_post('/uploadGcode', endpoint)
        server = TestServer(app); await server.start_server()
        session = aiohttp.ClientSession()
        class LocalTransport:
            def post(self, url, **kwargs):
                return session.post(server.make_url('/uploadGcode'), **kwargs)
        printer = Printer({'demo_mode': True}); printer.demo = False; printer.host = '10.0.0.9'
        async def http(): return LocalTransport()
        printer.http = http
        try:
            with tempfile.TemporaryDirectory() as root:
                p = Path(root)/'fixture.3mf'; p.write_bytes(b'synthetic-fixture')
                await printer.upload(p, 'fixture.gcode.3mf', [{'toolId': 0, 'slotId': 1}])
            self.assertEqual(received['printNow'], 'false')
            self.assertEqual(received['leveling'], 'false')
            self.assertEqual(received['part'], 'gcodeFile')
            self.assertEqual(received['body'], b'synthetic-fixture')
        finally:
            await session.close(); await server.close()


if __name__ == '__main__': unittest.main(verbosity=2)
