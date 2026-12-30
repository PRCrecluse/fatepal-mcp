# FatePal Input Checks · BaZi and Zi Wei Dou Shu MCP Server

[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [Try the browser examples](https://prcrecluse.github.io/fatepal-mcp/) · [FatePal reference](https://fatepal.ai/en/developers) · [Download v1.0.0](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.0.0.zip)

Five local MCP tools check civil time, written Four Pillars, BodyGraph channels, partial Zi Wei placements and the hour branch shared by two charts. They run over stdio with Node.js 20+ and no API key, network endpoint or runtime packages. Python is optional for historical parity tests.

[Get the v1.2.0 MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [Release and hashes](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) · [Tool schemas](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [Inspect the unsigned extension](extension/README.md)

## Can a BaZi hour pillar identify a Zi Wei chart?

**It can narrow the placements if the hour boundaries agree.** Life at 丑 and Body at 卯 leave two possibilities. In the [interactive example](https://prcrecluse.github.io/fatepal-mcp/#compare), the Wealth palace stays at 酉 in both. The position of Wen Chang tells them apart.

| Placement | Effective month | Hour branch | Wen Chang |
| --- | ---: | --- | --- |
| `ZW-01-01` | 1 | 丑 | 酉 |
| `ZW-07-07` | 7 | 未 | 卯 |

Pass these arguments to `check_ziwei_placements`. The result includes both rows and a suggested observation in `checkNext`. With only `["wealth"]` readable, the suggestion list is empty.

```json
{"clues":{"life":"丑","body":"卯"},"readable":["wealth","wenchang"],"language":"en"}
```

For `compare_bazi_ziwei_hour` choose the clock basis explicitly. Start with `unknown`. If the records use separate clocks, choose `separate`. Both settings preserve all placements. Set `shared` only after confirming the same hour boundaries. Then 癸丑 selects the first row, 己未 the second, and 壬子 fits neither. This check tests the cycle pair and branch. The day and hour stems require `check_pillars`.

```json
{"clues":{"life":"丑","body":"卯"},"hourPillar":"癸丑","basis":"unknown","language":"en"}
```

In [FPX-025](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A), 01:04 and 00:31:26 lie on opposite sides of the hour boundary after a solar correction. In [FPX-009](https://prcrecluse.github.io/fatepal-mcp/#FPX-009-A) both pillars read 壬子, yet a different day boundary moves the placement month. In the full grid of 144 placements, the opposite branch always selects an alternative that fits Life and Body. Swapping pillars across 168 synthetic pairs still gives a compatible branch in 260 of 336 comparisons. See the [1,728 probes and 336 individual records](data/README.md) or the [input and conflict reference](PLACEMENTS.md).

## Can 癸亥 and 甲子 occur together at 23:59:59?

Yes, under the convention used by the [FPW-017 comparison](https://prcrecluse.github.io/fatepal/late-zi/#FPW-017-1). The chart clock reads 23:59:59 on 29 February 2024. The day changes at midnight, so the displayed day is still 癸亥. Starting the Zi hour from tomorrow’s stem 甲 gives 甲子. Using the displayed stem 癸 gives 壬子.

[Download v1.1.0](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.1.0.zip) and try the following arguments for `check_pillars`.

```json
{
  "pillars": ["甲辰", "丙寅", "癸亥", "甲子"],
  "clock": {
    "baziClock": "2024-02-29T23:59:59",
    "dayBoundary": "00:00",
    "hourBasis": "next-at-23"
  }
}
```

Expect `ok: true` and `clock.hour: "甲子"`. The original stem check is still visible as `printed.ok: false` and `printed.dayHour.expected: "壬子"`. Omit the entire `clock` object to get the original text-only result.

| Decision | Field or tool |
| --- | --- |
| Which local instant? | Use `resolve_civil_time` first. Keep both candidates if the hour repeats. Revisit the original record if the time falls in a gap. |
| Which clock? | Pass the adopted chart reading in `baziClock` with seconds and no UTC suffix, from 1900 through 2099. Apparent solar time can fall on a different date from civil time. |
| When does the day change? | Set `dayBoundary` to `00:00` or `23:00`. |
| Which day supplies the hour stem? | `next-at-23` uses tomorrow’s stem at 23:00. `printed-day` follows the selected day boundary. Both rules start from the same calendar date, so the day never advances twice. |
| Are year and month correct? | The checks cover the written pairs and their stem relationship. A solar-term calculation is still needed to determine which year and month contain the date. |

When the hour is unknown, leave it unresolved. See the [birth-time comparison](https://prcrecluse.github.io/fatepal/local-tools/#local_birth_time_report) for a minute-by-minute study.

## Reproduce the example

Run the following in a fresh directory. After cloning, these commands work offline.

```sh
git clone --branch v1.2.0 --depth 1 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
node server.mjs < clock.jsonl
node server.mjs < palaces.jsonl
```

The [six protocol messages](examples.jsonl) produce five responses including a five-tool list. The initialization notification has no reply. Look for two New York UTC candidates, a failed month consistency check and the two complete channels 1–8 and 2–14.

The clock file sends [eight pillar checks](clock.jsonl). Expect ten responses including initialization and the tool list. For request IDs 3 to 10 the `ok` values are `false, true, false, true, true, false, true, false`. The final request deliberately changes the month from 丙寅 to 戊寅. Checking a clock still catches this month conflict. [Replay 1,841 observations and 12 city examples](REPLAY.md#english).

The last command replays [12 placement and comparison requests](palaces.jsonl). Expect 14 responses. Request 8 returns one placement, request 9 returns none and request 10 keeps both by separating the clocks.

## Client configuration

Set the command to `node` and the argument to the absolute path to `server.mjs`. Methods are `resolve_civil_time`, `check_pillars`, `trace_channels`, `check_ziwei_placements` and `compare_bazi_ziwei_hour`. See [the source versions](SOURCES.md). The separate [FatePal Chart Lab server](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md) offers 12 tools for published examples. For your own inputs, configure the [18 opt-in Local Tools](https://prcrecluse.github.io/fatepal/local-tools/) separately. The server names are `fatepal-mcp`, `fatepal-chart-lab` and `fatepal-local`.

## Reuse

The [MIT license](LICENSE) applies to the software. [Synthetic tables](data/) are CC BY 4.0. A chat client can log or send the input even when the tools themselves are offline. Cite the [software version](CITATION.cff) and the exact input used for a comparison. Keep real birth records and personal exports out of public issues.

## Interactive examples by language

[English](https://prcrecluse.github.io/fatepal-mcp/) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/)

[Agent skill for checking the hour](skills/fatepal-hour-check/SKILL.md) · [JSONL](palaces.jsonl) · [Parquet](data/chart-pairs.parquet)
