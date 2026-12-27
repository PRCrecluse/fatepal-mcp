"""Offline consistency checks for four Ganzhi pillars, in year-to-hour order."""

import argparse
import csv
import json
import re
import sys
from collections.abc import Sequence
from contextlib import contextmanager
from io import TextIOWrapper
from typing import Iterator

__version__ = "1.0.0"
STEMS = "甲乙丙丁戊己庚辛壬癸"
BRANCHES = "子丑寅卯辰巳午未申酉戌亥"
FIELDS = ("year", "month", "day", "hour")
LABELS = ("年柱", "月柱", "日柱", "时柱")


def _result(pillars: list, checks: list) -> dict:
    return {
        "ok": all(item["status"] == "pass" for item in checks),
        "pillars": pillars,
        "checks": checks,
    }


def _entry(rule: str, status: str, reason: str) -> dict:
    return {"rule": rule, "status": status, "reason": reason}


def _single(pillar: str, index: int) -> dict:
    name, rule = LABELS[index], FIELDS[index]
    if len(pillar) != 2:
        return _entry(rule, "fail", f"{name}应有两个字，实际为 {len(pillar)} 个。")
    s, b = pillar
    defects = []
    if s not in STEMS:
        defects.append(f"首字“{s}”不在十天干中")
    if b not in BRANCHES:
        defects.append(f"次字“{b}”不在十二地支中")
    if defects:
        return _entry(rule, "fail", name + "的" + "，".join(defects) + "。")
    if STEMS.index(s) % 2 != BRANCHES.index(b) % 2:
        return _entry(rule, "fail", f"{name}{pillar}的干支序号奇偶不同，六十甲子中没有这一对。")
    return _entry(rule, "pass", f"{name}{pillar}的干支序号奇偶一致，属于六十甲子。")


def _link(columns: list, valid: list, start: int) -> dict:
    monthly = start == 0
    rule = "year_month" if monthly else "day_hour"
    title = "年上起月" if monthly else "日上起时"
    missing = [LABELS[i] for i in (start, start + 1) if not valid[i]]
    if missing:
        return _entry(rule, "skip", f"{'、'.join(missing)}未通过单柱检查，跳过{title}。")

    source = columns[start][0]
    target = columns[start + 1]
    # 寅 starts the month sequence. 子 starts the hour sequence.
    anchor = 2 if monthly else 0
    first = (2 * STEMS.index(source) + anchor) % 10
    steps = (BRANCHES.index(target[1]) - anchor) % 12
    expected = STEMS[(first + steps) % 10] + target[1]
    passed = expected == target
    unit = "年" if monthly else "日"
    period = "月" if monthly else "时"
    reason = (
        f"{title}按{source}{unit}从{STEMS[first]}{BRANCHES[anchor]}{period}起，"
        f"向后数 {steps} 步到{target[1]}{period}，应为{expected}，"
        f"录入{target}，{'相符' if passed else '请核对原始记录'}。"
    )
    return dict(_entry(rule, "pass" if passed else "fail", reason), expected=expected)


def check_columns(columns: Sequence[str]) -> dict:
    """Validate four separate string fields without shifting a missing column."""
    if (not isinstance(columns, Sequence) or isinstance(columns, (str, bytes, bytearray))
            or not all(isinstance(s, str) for s in columns)):
        raise TypeError("请传入字符串序列。单个字符串请使用 check()。")
    cleaned = [s.strip() for s in columns]
    if len(cleaned) != 4:
        return _result(cleaned, [_entry("format", "fail",
            f"请按年、月、日、时输入四柱，实际有 {len(cleaned)} 项。")])
    checks = [_single(s, i) for i, s in enumerate(cleaned)]
    valid = [item["status"] == "pass" for item in checks]
    checks.extend(_link(cleaned, valid, start) for start in (0, 2))
    return _result(cleaned, checks)


def check(text: str) -> dict:
    """Accept eight consecutive characters or four delimited pillars."""
    if not isinstance(text, str):
        raise TypeError("check() 仅接受字符串。")
    text = text.strip()
    if re.search(r"[,，、]", text):
        return check_columns(re.split(r"[,，、]", text))
    if len(text) == 8 and not re.search(r"\s", text):
        return check_columns([text[i:i + 2] for i in range(0, 8, 2)])
    return check_columns(text.split())


def check_csv(stream) -> Iterator[dict]:
    """Read a CSV text stream. Records are numbered from 1 after the header."""
    reader = csv.reader(stream, strict=True)
    header = next(reader, [])
    if header:
        header[0] = header[0].removeprefix("\ufeff")
    if tuple(header) != FIELDS:
        raise ValueError("CSV 第一行必须是 year,month,day,hour。")
    for number, row in enumerate(reader, 1):
        yield dict(check_columns(row), record=number)


def _display(result: dict, as_json: bool) -> None:
    if as_json:
        print(json.dumps(result, ensure_ascii=False))
        return
    index = "记录 {}  ".format(result["record"]) if "record" in result else ""
    conclusion = "规则相符" if result["ok"] else "需要复核"
    print(index + " ｜ ".join(result["pillars"]) + "  " + conclusion)
    for item in result["checks"]:
        label = {"pass": "通过", "fail": "复核", "skip": "跳过"}[item["status"]]
        print(f"  [{label}] {item['reason']}")


@contextmanager
def _stdin_csv():
    """Decode bytes strictly even when the host's stdin uses surrogateescape."""
    buffer = getattr(sys.stdin, "buffer", None)
    if buffer is None:  # Text-only streams such as StringIO are already decoded.
        yield sys.stdin
        return
    stream = TextIOWrapper(buffer, encoding="utf-8-sig", errors="strict", newline="")
    try:
        yield stream
    finally:
        stream.detach()  # The caller owns stdin.


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="四柱录入校验。输入顺序固定为年、月、日、时。")
    parser.add_argument("pillars", nargs="*", help="一串八字或四个独立字段")
    parser.add_argument("--csv", metavar="PATH", help="带表头的 UTF-8 CSV，- 表示标准输入")
    parser.add_argument("--json", action="store_true", help="每条记录输出一行 JSON")
    parser.add_argument("--version", action="version", version=__version__)
    args = parser.parse_args(argv)
    if args.csv is None:
        if not args.pillars:
            parser.error("请输入四柱或提供 --csv 路径。")
        result = check(args.pillars[0]) if len(args.pillars) == 1 else check_columns(args.pillars)
        _display(result, args.json)
        return int(not result["ok"])
    if args.pillars:
        parser.error("--csv 不能与单条输入同时使用。")
    failed = False
    count = 0
    try:
        source = _stdin_csv() if args.csv == "-" else open(
            args.csv, encoding="utf-8-sig", newline="")
        with source as stream:
            for result in check_csv(stream):
                count += 1
                failed |= not result["ok"]
                _display(result, args.json)
        if not count:
            raise ValueError("CSV 只有表头，没有记录。")
    except (OSError, csv.Error, ValueError) as exc:
        print(f"已输出 {count} 条。批次未完成，{exc}", file=sys.stderr)
        return 2
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
