"""Optional mirrors for the two public tables in data/. Needs PyArrow."""
from argparse import ArgumentParser
from pathlib import Path
import csv
import json
import pyarrow as pa
import pyarrow.parquet as pq

parser = ArgumentParser()
parser.add_argument("--write", action="store_true")
args = parser.parse_args()
base = Path(__file__).resolve().parents[1] / "data"
nullable = {"selected", "withWenchang", "crossed"}
booleans = {"solar", "printedOK", "clockOK"}
integers = {"month", "offset", "deltaSeconds"}


def as_string(val):
    if val is None:
        return ""
    return json.dumps(val) if isinstance(val, bool) else str(val)


for name, length in [("hours", 1728), ("chart-pairs", 336)]:
    rows = [json.loads(s) for s in (base / (name+".jsonl")).read_text(encoding="utf-8").splitlines()]
    assert len(rows) == len({r["id"] for r in rows}) == length
    with (base / (name+".csv")).open(encoding="utf-8", newline="") as fp:
        reader = csv.DictReader(fp)
        assert reader.fieldnames == list(rows[0])
        assert list(reader) == [{k: as_string(v) for k, v in row.items()} for row in rows]
    fields = []
    for key in rows[0]:
        dtype = pa.int64() if key in integers else pa.bool_() if key in booleans else pa.string()
        fields.append(pa.field(key, dtype, nullable=key in nullable))
    schema = pa.schema(fields)
    target = base / (name+".parquet")
    if args.write:
        table = pa.Table.from_pylist(rows, schema=schema)
        pq.write_table(table, target, compression="snappy", row_group_size=length)
    stored = pq.read_table(target)
    assert stored.schema == schema and stored.to_pylist() == rows
    print(f"{name} · {len(rows)} rows · {len(schema)} columns · JSONL = CSV = Parquet")
