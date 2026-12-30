---
name: fatepal-hour-check
description: Compare a written BaZi hour pillar with visible marks on a Zi Wei Dou Shu natal chart using FatePal Input Checks MCP. Use for conflicting time conventions, partial charts, 八字时柱与紫微斗数交叉核对 or 紫微斗數命盤時辰比對.
---

# Check a chart hour without guessing the clock

Use the two local placement tools in FatePal Input Checks v1.2.0 or later. When the tools are unavailable, show the exact arguments to try or use the checked-out module locally. Distinguish a proposed check from one you ran. Keep names, dates and full chart images out of these tools.

- Read marks from one natal layer. Pass visible branches such as `life`, `body` and `wenchang` under `clues`. A star’s palace name belongs in a field such as `wenchangIn`. Omit unreadable marks. A leap month needs an explicit placement rule before it can be a clue.
- Call `check_ziwei_placements`. If the marks conflict, report `conflict` and at most one useful recheck. A suggested edit is one possibility. Where multiple rows fit, distinguish facts in `fixed` from a discriminating question in `checkNext`. If the user limits what they can see, pass those field keys as `readable`.
- With a written hour pillar, call `compare_bazi_ziwei_hour`. Set `basis` to `unknown` unless the hour convention is known. Choose `separate` for different settings. Use `shared` only after confirming common hour boundaries or for a clearly labeled hypothetical. State how many candidates remain. When `applied` is false, `sameBranchIDs` is an overlap, never an elimination.
- If the stem itself is in doubt, `check_pillars` needs the four written columns. At 23:00 distinguish the day boundary from the stem used to begin the Zi hour. Keep the printed result and the clock result separate. A civil time fold can leave multiple instants.
- Give the matching IDs, effective months and hour branches. Explain the rule used and one observation that could change the conclusion. A placement does not establish an exact birth time, identity, date or prediction. When reporting a public case, cite its side and software version.

Example with unconfirmed clocks, as arguments to `compare_bazi_ziwei_hour`.

```json
{"clues":{"life":"丑","body":"卯"},"hourPillar":"癸丑","basis":"unknown"}
```

Both `ZW-01-01` and `ZW-07-07` remain possible. The first overlaps the written 丑. Check whether Wen Chang is at 酉 or 卯 before narrowing the chart. The [input reference](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/PLACEMENTS.md) lists all keys and the [synthetic clock example](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) shows why swapping conventions matters.
