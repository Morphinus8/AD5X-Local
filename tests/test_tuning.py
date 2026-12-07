import unittest
from unittest.mock import AsyncMock

from app.printer import Printer, DEMO_DETAIL


class PrintTuningTests(unittest.IsolatedAsyncioTestCase):
    async def test_silent_preserves_cooling_and_z_and_checks_current_job(self):
        p = Printer(dict(demo_mode=False, printer_host='10.0.0.9',
                         serial_number='SNTEST', check_code='00000000'))
        detail = dict(DEMO_DETAIL, zAxisCompensation=.05)
        p.post = AsyncMock(side_effect=[{'detail': detail}, {}, {'detail': detail}])
        await p.tune_print(detail['printFileName'], 'silent', 50)
        args = p.post.await_args.args[1]['payload']['args']
        self.assertEqual(args, {'speed': 50, 'coolingFan': 60, 'chamberFan': 0,
                                'coolingLeftFan': 0, 'zAxisCompensation': .05})
        with self.assertRaises(ValueError):
            await p.tune_print('different.3mf', 'fan', 0)
        self.assertEqual(p.post.await_count, 3)
