# FatePal MCP · 八字與紫微斗數的五項本機核對工具

[简体中文](README.md) · [English](README.en.md) · [開啟繁中互動範例](https://prcrecluse.github.io/fatepal-mcp/zh-tw/) · [下載 v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) · [開發工具](https://fatepal.ai/zh-tw/developers)

FatePal Input Checks 可用來核對八字、紫微斗數、出生地的鐘錶時間與人類圖通道。五項 MCP 工具都在本機執行，以標準輸入與輸出傳遞訊息。只需 Node.js 20 以上版本，無須另外申請帳號或 API 金鑰。

## 看得見命宮和身宮，能找出時辰嗎？

若命宮在丑、身宮在卯，會留下兩種組合。兩張盤的財帛宮都在酉，再核對財帛宮仍無法分辨。這時看文昌比較有用。

| 安星組合 | 安星月份 | 時支 | 文昌 |
| --- | --- | --- | --- |
| `ZW-01-01` | 正月 | 丑 | 酉 |
| `ZW-07-07` | 七月 | 未 | 卯 |

[在命盤上核對](https://prcrecluse.github.io/fatepal-ziwei-palaces/zh-tw/#pair)，或將這組參數傳給 `check_ziwei_placements`。`count` 應為 2，`checkNext` 會提示你核對文昌。若文昌看不清楚，就把 `readable` 換成 `["wealth"]`。這時 `checkNext` 會是空陣列。

```json
{"clues":{"life":"丑","body":"卯"},"readable":["wenchang","wealth"],"language":"zh-TW"}
```

## 可以直接套用八字的時柱嗎？

先確認兩張盤採用相同的計時方式，時辰的分界也一致。`compare_bazi_ziwei_hour` 要求你明確填寫 `basis`。還不確定就填 `unknown`，已知計時方式不同則填 `separate`。這兩種情況都會保留兩組候選。

```json
{"clues":{"life":"丑","body":"卯"},"hourPillar":"癸丑","basis":"shared","language":"zh-TW"}
```

這組範例假設時辰的劃分方式相同，會選出 `ZW-01-01`。改為己未則選出 `ZW-07-07`。就算時支對得上，也無法證明採用的計時方式相同。時干是否符合當天的日干，請用 `check_pillars` 另外核對。

- [FPX-025](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-025-A) 的鐘錶時間是 01:04，校正後的真太陽時是 00:31:26。癸丑變成壬子。若拿壬子去比對原來的命宮丑、身宮卯，硬套同一套規則就找不到符合的組合。
- [FPX-009](https://prcrecluse.github.io/fatepal-mcp/zh-tw/#FPX-009-A) 兩邊都寫 23:39、壬子，文昌也都在戌。午夜換日採七月，23 點換日卻採八月。這次差別在命宮與身宮。
- [雙向比對資料](data/README.md)包含 168 組模擬範例。互換時柱 336 次，仍有 260 次符合，76 次不符。另有 144 種安星組合各試 12 個時支的完整紀錄。依據一套本命安星規則，無法推定真實生辰或個人際遇。

## 晚上 11 點後，日柱與時柱怎麼核對？

以 [FPW-017](https://prcrecluse.github.io/fatepal/zh-tw/late-zi/#FPW-017-1) 為例，排盤採用 2024 年 2 月 29 日 23:59:59。若午夜才換日，日柱仍是癸亥。時干若從 23 點就按次日的甲起算，時柱是甲子。若跟著原來的癸起算，則是壬子。

將下列參數傳給 `check_pillars`，`ok` 為 `true`，按原日干核對的 `printed.ok` 為 `false`。兩個結果都會保留。若省略整個 `clock`，只核對抄下來的四柱。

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

1. 先用 `resolve_civil_time` 核對當地時間，例如 `2021-11-07T01:30` 搭配 `America/New_York`。遇到時鐘回撥時保留兩個可能的時刻。遇到不存在的時間，請回查原始紀錄。
2. `baziClock` 填寫已校正的排盤時間，支援 1900 到 2099 年，精確到秒。`dayBoundary` 可選午夜或 23 點。`hourBasis` 可選 `next-at-23` 或 `printed-day`。同時採用兩項 23 點規則時只推進一天。
3. 年柱、月柱只核對干支與起月關係。要確認日期落在哪個月份，還要核對節氣交接時間。時辰不詳時，可先看[時段比較](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/#local_birth_time_report)。
4. 人類圖的 `trace_channels` 接受兩組現有閘門。例如 `{"personality":[20],"design":[34]}` 會連成 20-34 通道。工具不負責計算出生星曆。

## 在本機執行

支援 MCPB 的用戶端可使用[未簽署的擴充套件](extension/README.md)。下載後先核對發行頁的 SHA-256。若使用原始碼，可從全新的目錄開始。

```sh
git clone --depth 1 --branch v1.2.0 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
node server.mjs < clock.jsonl
node server.mjs < palaces.jsonl
```

三個範例檔分別回傳 5、10、14 筆 JSON。初始化通知不會收到回覆。最後一組的第 8、9、10 號請求分別保留 1、0、2 個組合。要接上 MCP 用戶端，將以下路徑換成本機 `server.mjs` 的絕對路徑。

```json
{
  "mcpServers": {
    "fatepal": {
      "command": "node",
      "args": ["/absolute/path/to/fatepal-mcp/server.mjs"]
    }
  }
}
```

用戶端可能記錄請求或把資料傳給模型服務。請用模擬資料測試，避免提供姓名、真實出生紀錄或命盤截圖。[欄位說明](PLACEMENTS.md)與[固定版本來源](SOURCES.md)可供查核。程式碼採用 [MIT](LICENSE)，[合成資料](data/)採用 CC BY 4.0。

## 選擇互動範例的語言

[English](https://prcrecluse.github.io/fatepal-mcp/) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/)

[AI 助理核對步驟](skills/fatepal-hour-check/SKILL.md) · [JSONL](palaces.jsonl) · [Parquet](data/chart-pairs.parquet)
