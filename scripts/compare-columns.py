"""Optional Node/Python parity test. Uses only standard libraries and synthetic text."""
from itertools import product
import json
from pathlib import Path
import runpy
import subprocess as sp
import sys

if not __debug__:
    raise SystemExit("Run without -O")
HERE = Path(__file__).resolve().parents[1]
python = runpy.run_path(str(HERE / "lib" / "fatepal_bazi_check.py"))
columns = python["check_columns"]
valid = [python["STEMS"][i % 10] + python["BRANCHES"][i % 12] for i in range(60)]
all_pairs = list(map("".join, product(python["STEMS"], python["BRANCHES"])))
program = """
import { checkColumns } from './lib/columns.mjs'
import { readFileSync } from 'node:fs'
const samples = JSON.parse(readFileSync(0, 'utf8'))
for(const row of samples)process.stdout.write(JSON.stringify(checkColumns(row))+'\\n')
"""

def examples():
    # Every combination of valid pairs for both rule links.
    for a, b in product(valid, repeat=2):
        yield [a, b, '甲子', '甲子']
        yield ['甲子', '丙寅', a, b]
    # Include incompatible parity, unknowns, empty columns and non-BMP symbols.
    values = all_pairs + ['', '甲', '甲子春', '?子', '甲?', '＊？', ' 甲子 ', '😄子', '甲😄', '㐂𠮷', '\ufeff甲子']
    for position in range(4):
        for item in values:
            row = ['甲子', '丙寅', '甲子', '甲子']
            row[position] = item
            yield row
    for n in range(0x110000):
        mark = chr(n)
        if mark.isspace():
            yield [mark+'甲子', '丙寅'+mark, mark+'甲子'+mark, '甲'+mark+'子']
    for a,b in product(['', ' ', '甲丑', '𠮷', '甲子','𠮷卯', '甲辰', '庚午'], repeat=2):
        yield [a,b,a,b]


def main():
    records = list(examples())
    assert len(records) == 7817
    checked = 0
    for i in range(0, len(records), 1000):
        rows = records[i:i+1000]
        run = sp.run(['node','--input-type=module','-e',program], cwd=HERE, check=True,
                     input=json.dumps(rows).encode('utf-8'),stdout=sp.PIPE,timeout=60)
        outputs = [json.loads(line) for line in run.stdout.splitlines()]
        assert len(outputs) == len(rows)
        for row, result in zip(rows, outputs):
            expected = columns(row)
            assert result == expected, (row, result, expected)
            checked += 1
    print(json.dumps(dict(compared=checked,validLinks=7200,whitespace=29,python=sys.version.split()[0])))


if __name__ == '__main__':
    main()
