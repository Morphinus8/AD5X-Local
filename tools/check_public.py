"""Check release files for common credentials and local runtime artifacts."""
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
patterns = (
    rb"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    rb"(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})",
    rb"eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{12,}",
    rb"AIza[0-9A-Za-z_-]{35}",
)
bad = []
for path in root.rglob("*"):
    relative = path.relative_to(root)
    if not path.is_file() or set(relative.parts) & {".git", "__pycache__", ".venv"}:
        continue
    if path.name in {"options.json", "secrets.yaml"} or path.name.startswith(".env") or path.suffix in {".log", ".3mf", ".gcode"}:
        bad.append(relative)
    if any(re.search(pattern, path.read_bytes()) for pattern in patterns):
        bad.append(relative)
if bad:
    raise SystemExit("Review release files: " + ", ".join(map(str, bad)))
print("Public source scan passed.")
