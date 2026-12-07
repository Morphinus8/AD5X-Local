import argparse
import json
import os
from pathlib import Path
from aiohttp import web
from .server import create_app

parser = argparse.ArgumentParser(description='AD5X Local')
parser.add_argument('--demo', action='store_true', help='Open loopback-only preview with synthetic data; no printer traffic')
parser.add_argument('--port', type=int, default=8090)
args = parser.parse_args()
os.umask(0o077)
if args.demo:
    data = Path(os.environ.get('AD5X_DATA_DIR', './data'))
    options = {'demo_mode': True, 'allow_controls': True}
else:
    data = Path('/data')
    options = json.loads((data/'options.json').read_text(encoding='utf-8'))
    if os.name == 'posix' and os.getuid() == 0:
        # Supervisor mounts /data as root. Drop privileges before serving requests.
        os.chown(data, 1000, 1000)
        for root, dirs, files in os.walk(data):
            for name in dirs + files:
                path = Path(root)/name
                if not path.is_symlink():
                    os.chown(path, 1000, 1000)
        os.setgroups([])
        os.setgid(1000)
        os.setuid(1000)
app = create_app(options, data, dev_demo=args.demo)
web.run_app(app, host='127.0.0.1' if args.demo else '0.0.0.0', port=args.port, access_log=None)
