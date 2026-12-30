# 源文件与固定版本

- [lib/fatepal_bazi_check.py](https://github.com/PRCrecluse/fatepal-bazi-check/blob/ec09705b30b07631afa85cd3b09374bd58a71ba8/fatepal_bazi_check.py) · MIT · FatePal contributors · v1.0.0
- [lib/graph.mjs](https://github.com/PRCrecluse/fatepal-bodygraph/blob/c86390b4b3bb5c1255f4963569bb704ef901caca/index.js) · MIT · FatePal contributors · v1.0.0
- [lib/time.mjs](https://github.com/PRCrecluse/fatepal-civil-time/blob/7ff507ba32012f0e1435f2e2278cf1589c5df5ad/index.js) · MIT · FatePal contributors · v1.0.0

## 日柱复核与时柱约定

[香港天文台《年曆 2024》三月](https://www.hko.gov.hk/tc/gts/astron2024/files/HKO_almanac_2024.pdf#page=8)列 3 月 1 日为甲子日。[中央氣象署《中華民國 113 年天文年鑑》](https://www.cwa.gov.tw/Data/service/notice/download/Publish_20231127145652.pdf)的「求日名干支法」以 10 月 10 日丁未日为例。`clock.mjs` 计算到锚点的公历日差，`clock.test.mjs` 用独立的儒略日序算法核对整个 1900–2099 年区间。

The [Hong Kong Observatory almanac](https://www.hko.gov.hk/tc/gts/astron2024/files/HKO_almanac_2024.pdf#page=8) supplies the Jiazi date of 1 March 2024. The [Central Weather Administration almanac](https://www.cwa.gov.tw/Data/service/notice/download/Publish_20231127145652.pdf) gives the sexagenary index from a Julian day number and a Dingwei example on 10 October 2024. These references establish the date count. The choice of day boundary and hour stem belongs to the chart convention.

起时按[五鼠遁表](https://fatepal.ai/learn/bazi-basics/hour-pillar)核对。晚子时的差异示例、复算口径及数据来源见[双语核对说明](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/REPLAY.md)。验证脚本按固定 SHA-256 读取另外下载的合成数据。此仓的 MIT 许可覆盖代码，引用其他项目时请遵照原始许可。

## v1.2.0 · Zi Wei Dou Shu and the hour branch

- [lib/fragment.mjs](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/fragment.mjs) and [lib/palaces.mjs](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/palaces.mjs) are byte-for-byte copies from FatePal Zi Wei Dou Shu Palaces v1.1.0 (MIT). Its [notes](https://github.com/PRCrecluse/fatepal-ziwei-palaces/blob/v1.1.0/NOTICE.md) identify the natal convention. The localized interface reuses and adapts its labels.
- FatePal contributors ported the Four Pillars input checker to JavaScript in `lib/columns.mjs`. The Python file above is retained for comparison. The civil-time resolver now returns a null tzdb version where the runtime does not expose one. No time-zone database is bundled.
- The [two comparison tables](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/data/README.md) combine the placement model with selected fields from [FatePal Chart Pairs 1.0.0](https://github.com/PRCrecluse/fatepal/blob/a3a8813481aa850a183cd0ee90de4e51315fb521/NOTICE.md). Synthetic data © 2026 FatePal contributors, OpenFate Engineering and OpenFate, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include per-side comparisons, setting differences, swapped pillars and a full branch grid. Retain the credits and identify changes. Software and examples in the MCPB are MIT. The extension contains no chart dataset.
- `tools.mjs` is shared between the browser and the local MCP server. The browser plays messages in memory. It does not start a process, open a port, or make requests to an MCP server.
