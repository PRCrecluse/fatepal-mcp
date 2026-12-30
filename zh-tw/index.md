# 八字時柱能排除哪一種紫微命盤？ · FatePal MCP

命宮在丑、身宮在卯，可能是正月丑時，也可能是七月未時。先確認兩張盤用相同的方式劃分時辰，才能用癸丑的「丑」排除後者。

[核對兩張盤](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#compare) · [範例](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#study) · [在裝置上試用五項 MCP 工具](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#packet) · [串接說明](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.zh-TW.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## 看得清楚的線索

| 命宮 | 身宮 | 八字時柱 | 兩張盤怎麼計時？ | 文昌 | 符合的組合 |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | 尚未確認 | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | 相同規則 | — | ZW-01-01 |
| 丑 | 卯 | 己未 | 相同規則 | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | 相同規則 | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

若一張採鐘錶時間，另一張採真太陽時，請分開核對。 這裡只採用一套本命安星規則，無法判定生日、分鐘或個人際遇。

## 換成另一邊的時柱試試看

共有 168 組模擬範例。取一邊的命宮和身宮，先配上原來的時柱，再換成另一邊的時柱。兩次都假設時辰的劃分方式相同。

### 為什麼未時也符合？

將安星月份和時支一起往後移六格，命宮和身宮都不會動。144 種原始組合各試 12 個時支，144 次選回原組合，144 次選到另一種組合，1,440 次不符。加入原盤的文昌後，只剩原來的 144 次。

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### 真太陽時會改變結果嗎？

FPX-025 的 01:04 校正成 00:31:26，時柱從癸丑變成壬子。把後者配上原來的命宮丑、身宮卯，同一規則下沒有符合的組合。計時方式不同就保留兩種可能。

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A)

### 時柱一樣，月份也一樣嗎？

FPX-009 兩邊都是 23:39、壬子，文昌都在戌。午夜換日採七月，晚上 11 點換日採八月。命宮與身宮都從申移到酉。

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-009-A)

### 換掉時柱能發現多少差異？

336 次交換中有 76 次不符，來自 38 組。其餘 260 次符合，只能說明時支對得上。另有 11 筆資料的兩套排盤時間相差一秒。請先確認設定，再判斷是否抄錯。

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-026-B)

## 在裝置上試用五項 MCP 工具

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
      "language": "zh-TW"
    }
  }
}
```

用 Node.js 20 以上版本重現結果

```sh
node server.mjs < palaces.jsonl
```

擴充套件未簽署，下載後請核對 SHA-256。此頁面不會上傳輸入內容。聊天用戶端可能保留或傳送你的請求。

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## 資料與出處

- 1,728 次時支測試 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 筆雙向比對 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[重算方式](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [引用](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [原始碼](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

模擬資料改編自 FatePal contributors、OpenFate Engineering 與 OpenFate。程式碼採用 MIT，資料採用 CC BY 4.0。

## 繼續使用 FatePal

[查看全部 28 項線索](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#pair) · [排盤比對](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/) · [八字時柱](https://fatepal.ai/zh-tw/learn/bazi-basics/hour-pillar) · [紫微斗數](https://fatepal.ai/zh-tw/learn/palace-directions) · [開發工具](https://fatepal.ai/zh-tw/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
