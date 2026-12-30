# Trụ giờ Bát Tự có thể loại trừ lá số Tử Vi nào? · FatePal MCP

Mệnh tại Sửu (丑), Thân tại Mão (卯) có thể ứng với tháng Giêng giờ Sửu hoặc tháng Bảy giờ Mùi. Chỉ dùng chữ Sửu trong Quý Sửu (癸丑) để loại khả năng thứ hai khi hai lá số có cùng cách chia giờ.

[Đối chiếu lá số](https://prcrecluse.github.io/fatepal-mcp/vi/#compare) · [Ví dụ](https://prcrecluse.github.io/fatepal-mcp/vi/#study) · [Thử năm công cụ MCP trên máy](https://prcrecluse.github.io/fatepal-mcp/vi/#packet) · [Hướng dẫn kết nối](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Vị trí đọc được

| Mệnh | Thân | Trụ giờ Bát Tự | Cách chia giờ | Văn Xương | Kết quả khớp |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Chưa rõ | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Cùng quy tắc | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Cùng quy tắc | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Cùng quy tắc | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Nếu một lá số dùng giờ đồng hồ và lá số kia dùng giờ Mặt Trời thực, hãy xét riêng. Chỉ dùng một cách an sao trên lá số gốc. Không thể suy ra ngày sinh, phút sinh hay vận hạn cá nhân.

## Đổi trụ giờ cho nhau thì sao?

Chọn một trong 168 cặp giả lập. Giữ nguyên Mệnh và Thân của một bên, thử trụ giờ bên đó rồi thử trụ giờ bên kia. Cả hai lần đều giả định cùng cách chia giờ.

### Vì sao giờ Mùi cũng khớp?

Dịch cả tháng an sao và chi giờ tiến sáu vị trí thì Mệnh và Thân vẫn ở chỗ cũ. Thử 12 chi cho từng cách trong 144 cách an sao, có 144 lần ra đúng cách ban đầu, 144 lần ra cách khác và 1.440 lần không khớp. Thêm vị trí Văn Xương gốc thì chỉ còn 144 lần ban đầu.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### Giờ Mặt Trời thực có làm đổi kết quả?

Trong FPX-025, hiệu chỉnh từ 01:04 thành 00:31:26 đổi 癸丑 thành 壬子. Ghép 壬子 với Mệnh ở Sửu, Thân ở Mão ban đầu thì không khớp nếu dùng chung quy tắc. Xét riêng thì giữ cả hai khả năng.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/vi/#FPX-025-A)

### Cùng trụ giờ có chắc cùng tháng?

Trong FPX-009, hai bên đều là 23:39, 壬子 và Văn Xương tại Tuất. Đổi ngày lúc nửa đêm cho tháng Bảy. Đổi lúc 23:00 cho tháng Tám. Mệnh và Thân đều chuyển từ Thân (申) sang Dậu (酉).

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/vi/#FPX-009-A)

### Đổi trụ giờ phát hiện được bao nhiêu khác biệt?

Trong 336 lần đổi có 76 lần không khớp ở 38 cặp. 260 lần còn lại chỉ cho thấy chi giờ tương thích. Có 11 trường hợp hai cách tính lệch một giây. Hãy xem lại thiết lập trước khi kết luận có lỗi chép.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/vi/#FPX-026-B)

## Thử năm công cụ MCP trên máy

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

Chạy lại với Node.js 20 trở lên

```sh
node server.mjs < palaces.jsonl
```

Tiện ích chưa được ký. Hãy kiểm tra SHA-256 sau khi tải. Trang này không gửi dữ liệu bạn nhập đi đâu. Ứng dụng trò chuyện có thể lưu hoặc gửi yêu cầu.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Dữ liệu và nguồn

- 1.728 phép thử chi giờ · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 lượt đối chiếu hai chiều · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Cách tái lập](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Trích dẫn](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Mã nguồn](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Dữ liệu giả lập được điều chỉnh từ FatePal contributors, OpenFate Engineering và OpenFate. Mã nguồn dùng MIT, dữ liệu dùng CC BY 4.0.

## Khám phá thêm trên FatePal

[Xem cả 28 dấu hiệu](https://prcrecluse.github.io/fatepal-ziwei-palaces/vi/#pair) · [Đối chiếu lá số](https://prcrecluse.github.io/fatepal/vi/case-rows/) · [Trụ giờ Bát Tự](https://fatepal.ai/vi/learn/bazi-basics/hour-pillar) · [Tử Vi Đẩu Số](https://fatepal.ai/vi/learn/palace-directions) · [Công cụ lập trình](https://fatepal.ai/vi/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/vi/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
