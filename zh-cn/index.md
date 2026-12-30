# 八字时柱能排除哪一种紫微命盘？ · FatePal MCP

命宫在丑、身宫在卯，有正月丑时和七月未时两种可能。只有确认两盘按同一套规则划分时辰，才能用癸丑的「丑」排除第二种。

[核对两张盘](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#compare) · [示例](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#study) · [在本机试用五个 MCP 工具](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#packet) · [接入说明](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## 看得清的线索

| 命宫 | 身宫 | 八字时柱 | 两盘如何计时？ | 文昌 | 相符组合 |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | 未确认 | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | 同一规则 | — | ZW-01-01 |
| 丑 | 卯 | 己未 | 同一规则 | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | 同一规则 | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

若一张用钟表时间、另一张用真太阳时，请分开核对。 这里只按一套本命安星规则核对，无法确定生日、分钟或个人际遇。

## 把另一侧的时柱换过来

168 组合成样例。取一侧的命宫和身宫，分别配上本侧和另一侧的时柱。两次都假设划分时辰的规则相同。

### 为什么未时也能对上？

把安星月和时支同时向后移六格，命宫和身宫都不动。144 种原始组合各试 12 个时支，144 次选回原组合，144 次选到另一组合，1,440 次不符。加上原盘的文昌后，只剩原来的 144 次。

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### 真太阳时会改变答案吗？

FPX-025 的 01:04 校正为 00:31:26，时柱从癸丑变为壬子。把后者配到原来的命宫丑、身宫卯，同一规则下零解。计时不同就保留两解。

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A)

### 时柱相同，月份也相同吗？

FPX-009 两侧都是 23:39、壬子，文昌都在戌。零点换日时按七月排，23 点换日时按八月排。命宫和身宫从申移到了酉。

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-009-A)

### 交换时柱能发现多少差异？

336 次交换中有 76 次不符，来自 38 组。其余 260 次相符，只能说明时支能对上。另有 11 侧的两套排盘钟相差一秒。请先核实设置，再判断是否抄错。

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-026-B)

## 在本机试用五个 MCP 工具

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
      "language": "zh-CN"
    }
  }
}
```

用 Node.js 20 或更新版本复跑

```sh
node server.mjs < palaces.jsonl
```

扩展包未签名，下载后请核对 SHA-256。此页面不上传输入。聊天客户端可能会保留或传送你的请求。

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## 数据与出处

- 1,728 次时支试验 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 份左右对照 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[复算方法](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [引用](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [源码](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

合成数据改编自 FatePal contributors、OpenFate Engineering 与 OpenFate。代码采用 MIT，数据采用 CC BY 4.0。

## 继续使用 FatePal

[查全部 28 项线索](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-cn/#pair) · [排盘对照](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/) · [八字时柱](https://fatepal.ai/learn/bazi-basics/hour-pillar) · [紫微斗数](https://fatepal.ai/learn/palace-directions) · [开发工具](https://fatepal.ai/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
