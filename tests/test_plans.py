import asyncio
import tempfile
import time
import unittest
from pathlib import Path

import sys
sys.path.insert(0, str(Path(__file__).parents[1]/'ad5x_local'))
from app.plans import Plans
from app.printer import make_mappings


class ScheduledPrintTests(unittest.IsolatedAsyncioTestCase):
    async def test_dispatch_rechecks_and_does_not_repeat(self):
        tools = [dict(tool=0, material='PETG', color='#161616')]
        status = dict(state='ready', slots=[dict(id=1, loaded=True, material='PETG', color='#161616')])
        sent = []

        class FakePrinter:
            lock = asyncio.Lock()

            async def recent(self):
                return [dict(name='part.3mf', tools=tools)]

            async def status(self):
                return status

            async def start_saved(self, name, mappings, *, leveling=False):
                sent.append((name, mappings))

        with tempfile.TemporaryDirectory() as folder:
            plans = Plans(Path(folder) / 'plans.json', FakePrinter(), True)
            slots = {'0': 1}
            plan = dict(name='part.3mf', state='scheduled', at=time.time(), tools=tools, slots=slots,
                        mappings=make_mappings(tools, slots, status))
            plans.rows.append(plan)
            await plans.dispatch(plan)
            await plans.dispatch(plan)
            self.assertEqual(len(sent), 1)
            self.assertEqual(plan['state'], 'sent')
            sent.clear()
            status['state'] = 'printing'
            plan.update(state='scheduled', sent_at=0)
            await plans.dispatch(plan)
            self.assertEqual(plan['state'], 'skipped')
            self.assertFalse(sent)

