# Bisakah pilar jam BaZi menyisihkan satu bagan Zi Wei? · FatePal MCP

Istana Kehidupan di 丑 dan Tubuh di 卯 cocok dengan bulan 1 pada jam 丑 maupun bulan 7 pada jam 未. Cabang 丑 dalam 癸丑 hanya bisa menyisihkan pilihan kedua bila kedua bagan memakai batas jam yang sama.

[Bandingkan bagan](https://prcrecluse.github.io/fatepal-mcp/id/#compare) · [Contoh](https://prcrecluse.github.io/fatepal-mcp/id/#study) · [Coba lima alat MCP di perangkat ini](https://prcrecluse.github.io/fatepal-mcp/id/#packet) · [Panduan penyiapan](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Posisi yang terbaca

| Kehidupan | Tubuh | Pilar jam BaZi | Bagaimana jam dibagi? | Wen Chang | Hasil yang cocok |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Belum tahu | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Aturan sama | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Aturan sama | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Aturan sama | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Jika satu bagan memakai waktu sipil dan yang lain waktu matahari sejati, periksa secara terpisah. Hanya satu aturan penempatan yang digunakan. Tanggal lahir, menit yang tepat, dan nasib seseorang tidak dapat ditentukan.

## Apa yang terjadi jika pilar jam ditukar?

Pilih satu dari 168 pasangan simulasi. Pertahankan posisi Kehidupan dan Tubuh di satu sisi. Uji pilar jamnya sendiri, lalu pilar sisi lain. Kedua uji mengasumsikan batas jam yang sama.

### Mengapa 未 juga cocok?

Geser bulan dan cabang jam enam posisi sekaligus. Kehidupan dan Tubuh tetap di tempatnya. Menguji 12 cabang pada masing-masing dari 144 susunan menghasilkan 144 kecocokan awal, 144 alternatif dan 1.440 tanpa kecocokan. Menambahkan posisi awal Wen Chang hanya menyisakan 144 kecocokan awal.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### Bisakah waktu matahari mengubah hasil?

Pada FPX-025, koreksi dari 01:04 ke 00:31:26 mengubah 癸丑 menjadi 壬子. Dengan aturan sama, 壬子 tidak cocok dengan posisi awal Kehidupan 丑 dan Tubuh 卯. Jika diperiksa terpisah, kedua kemungkinan tetap ada.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-A)

### Apakah pilar yang sama berarti bulan yang sama?

Pada FPX-009, kedua sisi menunjukkan 23:39, 壬子 dan Wen Chang di 戌. Jika hari berganti tengah malam hasilnya bulan 7, tetapi jika berganti pukul 23:00 hasilnya bulan 8. Kehidupan dan Tubuh bergeser dari 申 ke 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-009-A)

### Seberapa sering pertukaran menunjukkan perbedaan?

Dari 336 pertukaran, 76 tidak cocok pada 38 pasangan. Sebanyak 260 sisanya hanya membuktikan kecocokan cabang. Pada 11 sisi kedua jam berbeda satu detik. Periksa pengaturan sebelum menduga ada kesalahan salin.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-026-B)

## Coba lima alat MCP di perangkat ini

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

Ulangi dengan Node.js 20 atau lebih baru

```sh
node server.mjs < palaces.jsonl
```

Ekstensi belum ditandatangani. Periksa SHA-256 setelah mengunduh. Halaman ini tidak mengunggah masukan. Aplikasi percakapan mungkin menyimpan atau mengirim permintaan.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Data dan sumber

- 1.728 uji cabang jam · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 perbandingan dua arah · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Cara mengulang](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Kutip](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Kode sumber](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Data sintetis diadaptasi dari FatePal contributors, OpenFate Engineering, dan OpenFate. Kode berlisensi MIT dan data berlisensi CC BY 4.0.

## Selengkapnya di FatePal

[Lihat 28 petunjuk](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#pair) · [Perbandingan bagan](https://prcrecluse.github.io/fatepal/id/case-rows/) · [Pilar jam BaZi](https://fatepal.ai/id/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/id/learn/palace-directions) · [Alat pengembang](https://fatepal.ai/id/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/id/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
