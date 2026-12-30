# When can an hour pillar narrow a Zi Wei chart?

**Only use the branch when both calculations use the same hour convention.** A compatible result still leaves the clock rule unverified. In the [grid](hours.csv), the opposite branch also fits Life and Body in 144 of 144 reference placements. It selects a *different* month and hour. One more visible mark, Wen Chang, removes this ambiguity under the specified model.

[Try an example](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A) · [简中例题](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A) · [繁中範例](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-009-A) · [Download the release](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) · [Cite](CITATION.cff)

## 命宫和身宫都对得上，时辰就对了吗？

还不能确定。在同一套安星规则下，命宫丑、身宫卯有两解。正月丑时的文昌在酉，七月未时的文昌在卯。两张盘若都用同一计时口径，且时柱为癸丑，可以排除第二解。若另一盘按真太阳时起盘，先保留两解。切勿从相符的结果倒推两张盘的计时口径。

在 `FPX-025-A` 里，01:04 的癸丑与本侧相符。把 B 侧的壬子拿来套用，强行按同一口径比较，零解。改用 `separate`，仍保留 A 侧两种可能。另一组 `FPX-009` 的时柱都写壬子，文昌都在戌。23:39 的换日规则却使安星月从七月变为八月。要辨别两张盘，还得看换日规则和原始宫位。

## Two tables and two different questions

| Rows | Unit | Downloads |
| ---: | --- | --- |
| 1,728 | One of 144 known placements × one of 12 proposed branches | [CSV](hours.csv) · [JSONL](hours.jsonl) · [Parquet](hours.parquet) |
| 336 | One side of 168 synthetic A/B pairs, tested with its own pillar and the other side’s pillar | [CSV](chart-pairs.csv) · [JSONL](chart-pairs.jsonl) · [Parquet](chart-pairs.parquet) |

[Column types](schema.json) · [Counts and input hashes](summary.json) · [File checksums](SHA256SUMS)

### Why does the opposite hour survive?

Number the branches from 子 = 0 to 亥 = 11. Put `s = 2 + month − 1` and let `h` be the hour index. In the [published natal model](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/fragment.mjs), Life is `s − h`, Body is `s + h` and Wen Chang is `10 − h`, all modulo 12. Moving both month and hour forward by six leaves Life and Body unchanged. Wen Chang moves six branches.

| Probe against Life and Body | Cases | Same test with the original Wen Chang |
| --- | ---: | ---: |
| Original placement | 144 | 144 |
| Alternate placement six branches away | 144 | 0 |
| No compatible placement | 1,440 | 0 |

The last column counts accepted placements. The grid is deliberately balanced. These counts are **not** rates for a population. Five legal stems occur with each branch. All 8,640 combinations give the same branch-level results as the 1,728 probes. The stem still has to agree with the chosen day rule, which is a separate test.

### Does comparing two chart outputs reveal a settings change?

In the paired data a conditional same-side comparison selects the recorded placement on all 336 sides. Swap in the partner’s pillar and **260 still fit**. The other 76 are rejected, 48 from the hour study and 28 from solar-time corrections. These are both directions of 38 pairs. One additional pair changes the placement month alone. The two directions are related observations.

For 325 sides the two calculated clocks agree to the second. In 11 cases the Zi Wei clock is one second later. All 11 stay inside the same hour branch in this sample. A shift close to a boundary deserves a fresh check. Test the chart clock, time zone and hour rule independently. In particular, a repeated civil hour can denote different instants even when the pillars agree.

The printed day stem and hour stem agree under the printed-day rule on 301 sides. Under the explicit `next-at-23` rule with each side’s recorded day boundary, all 336 clock checks pass. A disagreement with the printed-day rule need not indicate a transcription error.

## Row keys

- In both tables, `placement` is `ZW-MM-HH`. MM is the effective placement month 01…12 after the chosen leap-month convention. HH is the branch index 00…11. `month`, `hour`, `life`, `body` and `wenchang` describe this reference row. In CSV an empty selected ID means JSON/Parquet null.
- In `hours`, `id` appends the two-digit probe branch index. `probePillar` is one legal representative, `probeBranch` its branch, `offset` its forward distance from the reference hour modulo 12. `result` is `original`, `alternative` or `none`. `selected` uses Life and Body. `withWenchang` also requires the original star. Both comparisons assume shared hour boundaries.
- In `chart-pairs`, `id` is the source `pair` plus `side` A/B. `topic` and `solar` identify the experiment and clock selection. `baziClock` and `ziweiClock` are local readings without an offset. `deltaSeconds` is the second minus the first on the same nominal time axis. `dayBoundary` is 00:00 or 23:00. `ziweiDate` is the adopted date after the rollover decision.
- `pillars` is year, month, day and hour separated by spaces. `hourPillar` and `crossPillar` are this side’s and the partner’s hour pillars. `printedOK` uses the written day stem. `clockOK` checks the explicit clock under `next-at-23`. Neither verifies the solar terms defining the year or month.
- `aligned` and `crossed` are the resulting placement IDs in the same-side and swapped tests under a **hypothetical shared convention**. For the actual interface, `unknown` or `separate` retains both Life/Body possibilities. Never infer a shared convention from a successful comparison.

## Rebuild and verify

From the root of a v1.2.0 checkout, first download the three public fixtures into a new directory. The script checks all sizes and SHA-256 values before use.

```sh
mkdir -p build/inputs
curl -fLsS https://raw.githubusercontent.com/PRCrecluse/fatepal/a3a8813481aa850a183cd0ee90de4e51315fb521/data/pairs.jsonl -o build/inputs/pairs.jsonl
curl -fLsS https://raw.githubusercontent.com/PRCrecluse/fatepal-ziwei-palaces/v1.1.0/data/placements.jsonl -o build/inputs/placements.jsonl
curl -fLsS https://raw.githubusercontent.com/PRCrecluse/fatepal-ziwei-palaces/v1.1.0/data/reference.csv -o build/inputs/reference.csv
node scripts/compare-placements.mjs build/inputs/pairs.jsonl build/inputs/placements.jsonl build/inputs/reference.csv
node scripts/checksums.mjs
```

The commands compare the published JSONL, CSV and counts byte for byte. To generate new plain-text results, append a **nonexistent** output directory to the `compare-placements.mjs` command. The optional `python3 scripts/parquet.py` check uses PyArrow 27.0.0. Add `--write` to regenerate the two Parquet files from the current checkout. For a quick offline check run `node --test`.

Read one row using only Python’s standard library.

```python
import json
from pathlib import Path
rows = [json.loads(x) for x in Path("data/chart-pairs.jsonl").read_text(encoding="utf-8").splitlines()]
r = next(x for x in rows if x["id"] == "FPX-025-A")
assert (r["hourPillar"], r["aligned"], r["crossPillar"], r["crossed"]) == ("癸丑", "ZW-01-01", "壬子", None)
```

## Attribution and limits

FatePal contributors, *FatePal BaZi and Zi Wei Dou Shu Hour Comparisons*, v1.2.0, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit FatePal contributors, OpenFate Engineering and OpenFate. Link the source versions below and indicate changes. Code is MIT.

- [FatePal Chart Pairs 1.0.0](https://github.com/PRCrecluse/fatepal/blob/a3a8813481aa850a183cd0ee90de4e51315fb521/data/README.md) and [engine credits](https://github.com/PRCrecluse/fatepal/blob/a3a8813481aa850a183cd0ee90de4e51315fb521/NOTICE.md). Selected synthetic clock, pillar and palace fields were split by side and joined to the reference, with new conditional comparisons. No reading text is reproduced.
- [FatePal Zi Wei Dou Shu Palace and Star Placements 1.1.0](https://github.com/PRCrecluse/fatepal-ziwei-palaces/tree/v1.1.0/data) and [its MIT license](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/LICENSE). The original table and solver share a model. The reference and chart fixtures also share engine ancestry. The checks establish reproducibility and internal consistency. They cannot establish a birth record, verify a prediction or rank traditions.
