# FatePal Input Checks MCP Server

[中文說明](README.md) · [FatePal reference](https://fatepal.ai/en/developers) · [Download v1.0.0](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.0.0.zip)

Run three local tools over MCP stdio. Resolve civil times, validate Four Pillars strings and trace BodyGraph channels. The server needs Node.js 20+ and Python 3.9+ with no API key or network endpoint.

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
git clone --branch v1.1.0 --depth 1 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
node server.mjs < clock.jsonl
```

The [six protocol messages](examples.jsonl) produce five responses including a three-tool list. The initialization notification has no reply. Look for two New York UTC candidates, a failed month consistency check and the two complete channels 1–8 and 2–14.

The final command sends [eight pillar checks](clock.jsonl). Expect ten responses including initialization and the tool list. For request IDs 3 to 10 the `ok` values are `false, true, false, true, true, false, true, false`. The final request deliberately changes the month from 丙寅 to 戊寅. Checking a clock still catches this month conflict. [Replay 1,841 observations and 12 city examples](REPLAY.md#english).

## Client configuration

Set the command to `node` and the argument to the absolute path to `server.mjs`. Methods are `resolve_civil_time`, `check_pillars` and `trace_channels`. See [the source versions](SOURCES.md). The separate [FatePal Chart Lab server](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md) offers 12 tools for published examples. For your own inputs, configure the [18 opt-in Local Tools](https://prcrecluse.github.io/fatepal/local-tools/) separately. The server names are `fatepal-mcp`, `fatepal-chart-lab` and `fatepal-local`.

## Reuse

The [MIT license](LICENSE) applies to this tool. Cite the [software version](CITATION.cff) and the exact input used for a comparison. Keep real birth records and personal exports out of public issues.
