"""Build a deterministic, unsigned MCPB using only the Python standard library."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
config = root / "extension/manifest.json"
manifest = json.loads(config.read_bytes())
version = json.loads((root / "package.json").read_bytes())["version"]
assert version == manifest["version"]
files = {"manifest.json": config, "LICENSE": root / "LICENSE", "NOTICE.md": root / "extension/NOTICE.md"}
for name in (
    "server.mjs", "tools.mjs", "clock.mjs",
    "lib/columns.mjs", "lib/graph.mjs", "lib/time.mjs",
    "lib/crosscheck.mjs", "lib/fragment.mjs", "lib/palaces.mjs",
):
    files["server/" + name] = root / name
assert manifest["server"]["entry_point"] in files
target = root / "dist" / f"fatepal-mcp-{version}.mcpb"
target.parent.mkdir(exist_ok=True)
# Store bytes without deflate to make the SHA-256 independent of the zlib version.
with ZipFile(target, "w") as dest:
    for name, path in sorted(files.items()):
        info = ZipInfo(name, (2026, 12, 30, 0, 0, 0))
        info.create_system = 3
        info.external_attr = (0o100755 if name == "server/server.mjs" else 0o100644) << 16
        dest.writestr(info, path.read_bytes())
with ZipFile(target) as archive:
    assert archive.namelist() == sorted(files)
    for name, path in files.items():
        assert archive.read(name) == path.read_bytes()
print(hashlib.sha256(target.read_bytes()).hexdigest(), target.name)
