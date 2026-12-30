# 時柱から紫微斗数の候補を絞れる？ · FatePal MCP

命宮が丑、身宮が卯なら、正月の丑の刻と七月の未の刻が候補です。両方の命盤で時辰の区切りが同じと確認できた場合に限り、癸丑の「丑」で後者を除けます。

[二つの命盤を照合](https://prcrecluse.github.io/fatepal-mcp/ja/#compare) · [例](https://prcrecluse.github.io/fatepal-mcp/ja/#study) · [端末上で五つの MCP ツールを試す](https://prcrecluse.github.io/fatepal-mcp/ja/#packet) · [設定ガイド](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## 読み取れる位置

| 命宮 | 身宮 | 四柱推命の時柱 | 時辰の区切り方 | 文昌 | 一致する候補 |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | 未確認 | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | 同じ規則 | — | ZW-01-01 |
| 丑 | 卯 | 己未 | 同じ規則 | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | 同じ規則 | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

片方は時計の時刻、もう片方は真太陽時を使う場合、別々に見てください。 一つの本命盤の配置法で照合します。生年月日、正確な分、個人の運勢は特定できません。

## 相手の時柱に入れ替えると？

168 組の架空の例から選びます。片方の命宮と身宮を固定し、自分の時柱、相手の時柱の順に照合します。どちらも時辰の区切りが同じと仮定します。

### なぜ未の刻も当てはまる？

配置に使う月と時支を同時に六つ進めても、命宮と身宮は動きません。144 通りの配置に 12 の地支を試すと、元の配置が 144 回、別の配置が 144 回、一致なしが 1,440 回。元の文昌も条件にすると、元の 144 回だけが残ります。

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### 真太陽時で結果は変わる？

FPX-025 は 01:04 を 00:31:26 に補正すると癸丑から壬子に変わります。元の命宮丑・身宮卯に壬子を使うと、同じ規則では候補がありません。別々なら両方を残します。

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-025-A)

### 同じ時柱なら月も同じ？

FPX-009 はどちらも 23:39、壬子で、文昌は戌です。日付を午前零時に変えると七月、23 時に変えると八月になり、命宮も身宮も申から酉へ移ります。

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-009-A)

### 時柱の交換でどれだけ差が出る？

336 回のうち 38 組で計 76 回が不一致。残りの 260 回で分かるのは時支が合うことだけです。個々の例のうち 11 件では計算時刻に 1 秒の差がありました。転記ミスを疑う前に設定を確かめましょう。

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/ja/#FPX-026-B)

## 端末上で五つの MCP ツールを試す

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

Node.js 20 以降で再現

```sh
node server.mjs < palaces.jsonl
```

拡張機能は未署名です。ダウンロード後に SHA-256 を照合してください。このページは入力内容を送信しません。チャットアプリは内容を保存、送信する場合があります。

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## データと出典

- 時支の照合 1,728 件 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 両方向の照合 336 件 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[再現手順](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [引用](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [ソースコード](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

架空のデータは FatePal contributors、OpenFate Engineering、OpenFate の資料を加工しています。コードは MIT、データは CC BY 4.0 です。

## FatePal でさらに調べる

[28 項目すべてを見る](https://prcrecluse.github.io/fatepal-ziwei-palaces/ja/#pair) · [命盤の比較](https://prcrecluse.github.io/fatepal/ja/case-rows/) · [四柱推命の時柱](https://fatepal.ai/ja/learn/bazi-basics/hour-pillar) · [紫微斗数](https://fatepal.ai/ja/learn/palace-directions) · [開発者向けツール](https://fatepal.ai/ja/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/ja/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
