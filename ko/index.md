# 사주의 시주로 자미두수 후보를 좁힐 수 있을까요? · FatePal MCP

명궁이 丑이고 신궁이 卯이면 정월 丑시와 7월 未시가 모두 가능합니다. 두 명반이 시각을 나누는 기준이 같을 때에만 癸丑의 丑으로 두 번째 후보를 제외할 수 있습니다.

[두 명반 대조](https://prcrecluse.github.io/fatepal-mcp/ko/#compare) · [예시](https://prcrecluse.github.io/fatepal-mcp/ko/#study) · [기기에서 MCP 도구 다섯 개 실행하기](https://prcrecluse.github.io/fatepal-mcp/ko/#packet) · [연결 안내](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## 확인 가능한 위치

| 명궁 | 신궁 | 사주의 시주 | 시각을 나누는 기준 | 문창 | 맞는 조합 |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | 미확인 | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | 같은 기준 | — | ZW-01-01 |
| 丑 | 卯 | 己未 | 같은 기준 | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | 같은 기준 | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

한쪽이 시계 시각을 쓰고 다른 쪽이 진태양시를 쓴다면 따로 확인하세요. 한 가지 본명반 배치법만 사용합니다. 생년월일이나 정확한 출생 시각, 개인의 운세를 알아낼 수는 없습니다.

## 상대편 시주로 바꾸면 어떻게 될까요?

가상 예시 168쌍 중 하나를 고릅니다. 한쪽의 명궁과 신궁을 고정하고 원래 시주와 상대편 시주를 차례로 대입합니다. 두 번 모두 시각 구분 기준이 같다고 가정합니다.

### 왜 未시도 맞을까요?

배치에 쓰는 월과 시지를 함께 여섯 칸 옮기면 명궁과 신궁은 그대로입니다. 144개 배치에 지지 12개를 각각 대입했더니 원래 배치 144회, 다른 배치 144회, 불일치 1,440회였습니다. 원래 문창 위치까지 적용하면 원래의 144회만 남습니다.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### 진태양시를 쓰면 답이 달라질까요?

FPX-025에서는 01:04를 00:31:26으로 보정하면 癸丑이 壬子로 바뀝니다. 원래의 명궁 丑과 신궁 卯에 壬子를 적용하면 같은 기준에서는 일치하는 조합이 없습니다. 시간 기준을 나누면 두 후보를 모두 남깁니다.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-025-A)

### 시주가 같으면 월도 같을까요?

FPX-009는 양쪽 모두 23:39에 壬子이고 문창은 戌에 있습니다. 날짜가 자정에 바뀌면 7월, 23시에 바뀌면 8월입니다. 명궁과 신궁은 모두 申에서 酉로 이동합니다.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-009-A)

### 시주를 바꾸면 차이가 얼마나 드러날까요?

336회 중 38쌍에서 76회가 맞지 않았습니다. 나머지 260회는 시지가 맞는다는 것만 보여 줍니다. 두 계산 시각이 1초 차이 나는 사례도 11건이었습니다. 옮겨 적는 과정에서 생긴 오류로 판단하기 전에 설정부터 확인하세요.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/ko/#FPX-026-B)

## 기기에서 MCP 도구 다섯 개 실행하기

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

Node.js 20 이상에서 재현하기

```sh
node server.mjs < palaces.jsonl
```

확장 파일에 서명이 없습니다. 다운로드 후 SHA-256을 확인하세요. 이 페이지는 입력값을 전송하지 않습니다. 채팅 앱은 요청을 저장하거나 전송할 수 있습니다.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## 데이터와 출처

- 시지 대조 1,728건 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 양방향 대조 336건 · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[재현 방법](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [인용](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [소스 코드](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

FatePal contributors, OpenFate Engineering, OpenFate 자료를 가공한 가상 데이터입니다. 코드에는 MIT, 데이터에는 CC BY 4.0이 적용됩니다.

## FatePal에서 더 살펴보기

[단서 28개 모두 보기](https://prcrecluse.github.io/fatepal-ziwei-palaces/ko/#pair) · [명반 비교](https://prcrecluse.github.io/fatepal/ko/case-rows/) · [사주의 시주](https://fatepal.ai/ko/learn/bazi-basics/hour-pillar) · [자미두수](https://fatepal.ai/ko/learn/palace-directions) · [개발자 도구](https://fatepal.ai/ko/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/ko/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
