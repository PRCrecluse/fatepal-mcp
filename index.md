# Can a BaZi hour pillar rule out a Zi Wei chart? · FatePal MCP

Life at 丑 and Body at 卯 fit both month 1 at 丑 and month 7 at 未. The 丑 in 癸丑 rules out the latter only if the charts use the same hour convention.

[Compare two charts](https://prcrecluse.github.io/fatepal-mcp/#compare) · [Examples](https://prcrecluse.github.io/fatepal-mcp/#study) · [Try five local MCP tools](https://prcrecluse.github.io/fatepal-mcp/#packet) · [Setup guide](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Visible marks

| Life | Body | BaZi hour pillar | How are hours defined? | Wen Chang | Matches |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Unknown | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Same rule | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Same rule | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Same rule | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

If one chart uses civil time and the other uses apparent solar time, keep them separate. One natal placement convention. These checks cannot determine a birth date, exact minute or personal outcome.

## What if we swap the hour pillars?

Choose one of 168 synthetic pairs. Hold one side’s Life and Body fixed. Test its own hour pillar, then the other side’s. Both trials assume shared hour boundaries.

### Why does 未 work too?

Shift both the placement month and hour forward six positions. Life and Body stay put. Testing 12 branches on each of 144 placements returns the original 144 times, an alternative 144 times and no match 1,440 times. Requiring the original Wen Chang leaves only the 144 originals.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### Can solar time change the answer?

In FPX-025, the correction from 01:04 to 00:31:26 changes 癸丑 to 壬子. Combining 壬子 with the original Life 丑 and Body 卯 fails under a shared rule. With separate clocks both possibilities remain.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/#FPX-025-A)

### Does the same pillar imply the same month?

In FPX-009 both sides show 23:39, 壬子 and Wen Chang at 戌. A midnight rollover gives month 7. Changing the day at 23:00 gives month 8. Life and Body both move from 申 to 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/#FPX-009-A)

### How often does the swap expose a difference?

Of 336 swaps, 76 fail across 38 pairs. The other 260 establish branch compatibility alone. On 11 individual sides the two clocks differ by one second. Verify settings before treating a discrepancy as a copying error.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/#FPX-026-B)

## Try five local MCP tools

- `check_ziwei_placements`
- `compare_bazi_ziwei_hour`
- `resolve_civil_time`
- `check_pillars`
- `trace_channels`

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "compare_bazi_ziwei_hour",
    "arguments": {
      "clues": {
        "life": "丑",
        "body": "卯"
      },
      "hourPillar": "癸丑",
      "basis": "unknown",
      "language": "en"
    }
  }
}
```

Replay with Node.js 20 or later

```sh
node server.mjs < palaces.jsonl
```

The extension is unsigned. Verify SHA-256 after downloading. This page never uploads inputs. A chat client may store or send requests.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Data and sources

- 1,728 branch probes · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 paired observations · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Reproduce the study](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Cite](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Source](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Synthetic data adapted from FatePal contributors, OpenFate Engineering and OpenFate. MIT code and CC BY 4.0 data.

## Continue with FatePal

[Explore all 28 clues](https://prcrecluse.github.io/fatepal-ziwei-palaces/#pair) · [Chart comparisons](https://prcrecluse.github.io/fatepal/case-rows/) · [BaZi hour pillar](https://fatepal.ai/en/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/en/learn/palace-directions) · [Developer tools](https://fatepal.ai/en/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
