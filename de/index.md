# Kann die BaZi-Stundensäule ein Zi-Wei-Horoskop ausschließen? · FatePal MCP

Leben in 丑 und Körper in 卯 passen zu Monat 1 mit Stunde 丑 und zu Monat 7 mit Stunde 未. Der Zweig 丑 in 癸丑 schließt die zweite Lösung nur aus, wenn beide Berechnungen dieselben Stundengrenzen verwenden.

[Horoskope vergleichen](https://prcrecluse.github.io/fatepal-mcp/de/#compare) · [Beispiele](https://prcrecluse.github.io/fatepal-mcp/de/#study) · [Fünf MCP-Werkzeuge lokal testen](https://prcrecluse.github.io/fatepal-mcp/de/#packet) · [Einrichtung](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Erkennbare Positionen

| Leben | Körper | BaZi-Stundensäule | Einteilung der Stunden | Wen Chang | Treffer |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Ungeklärt | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Gleiche Regel | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Gleiche Regel | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Gleiche Regel | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Wurde einmal die bürgerliche Zeit und einmal die wahre Sonnenzeit verwendet, prüfe beide getrennt. Die Prüfung folgt einer einzigen Anordnung der Sterne. Geburtsdatum, genaue Minute und persönliches Schicksal lassen sich so nicht ermitteln.

## Was ändert sich beim Tausch der Stundensäulen?

Wähle eines von 168 simulierten Paaren. Halte Leben und Körper einer Seite fest. Prüfe zuerst die eigene Säule, dann die der Gegenseite. Beide Versuche setzen gleiche Stundengrenzen voraus.

### Warum passt auch 未?

Rücken Monat und Stundenzweig jeweils sechs Stellen vor, bleiben Leben und Körper unverändert. Je zwölf Zweige für 144 Anordnungen ergeben 144 ursprüngliche Lösungen, 144 Alternativen und 1.440 Fälle ohne Treffer. Mit der ursprünglichen Position von Wen Chang bleiben nur die 144 Ausgangslösungen.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### Kann die Sonnenzeit das Ergebnis ändern?

Bei FPX-025 verschiebt sich die Uhr von 01:04 auf 00:31:26 und 癸丑 wird zu 壬子. Bei gleicher Regel passt 壬子 nicht zu Leben in 丑 und Körper in 卯. Getrennt geprüft bleiben beide Lösungen erhalten.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-025-A)

### Bedeutet dieselbe Säule denselben Monat?

Bei FPX-009 stehen auf beiden Seiten 23:39, 壬子 und Wen Chang in 戌. Ein Tageswechsel um Mitternacht ergibt Monat 7, ein Wechsel um 23:00 dagegen Monat 8. Leben und Körper wechseln von 申 nach 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-009-A)

### Wie oft macht der Tausch einen Unterschied sichtbar?

Von 336 Tauschversuchen scheitern 76 in 38 Paaren. Die übrigen 260 zeigen nur, dass der Zweig passt. Auf elf einzelnen Seiten weichen die Uhren um eine Sekunde ab. Prüfe die Einstellungen, bevor du einen Abschreibfehler vermutest.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/de/#FPX-026-B)

## Fünf MCP-Werkzeuge lokal testen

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

Mit Node.js 20 oder höher wiederholen

```sh
node server.mjs < palaces.jsonl
```

Die Erweiterung ist unsigniert. Prüfe nach dem Download die SHA-256-Summe. Diese Seite lädt keine Eingaben hoch. Ein Chatprogramm kann Anfragen speichern oder senden.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Daten und Quellen

- 1.728 Zweigprüfungen · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 Vergleiche in beide Richtungen · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Versuch wiederholen](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Zitieren](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Quellcode](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Synthetische Daten nach FatePal contributors, OpenFate Engineering und OpenFate. Code unter MIT, Daten unter CC BY 4.0.

## Mehr bei FatePal

[Alle 28 Angaben prüfen](https://prcrecluse.github.io/fatepal-ziwei-palaces/de/#pair) · [Horoskope im Vergleich](https://prcrecluse.github.io/fatepal/de/case-rows/) · [BaZi-Stundensäule](https://fatepal.ai/de/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/de/learn/palace-directions) · [Entwicklerwerkzeuge](https://fatepal.ai/de/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/de/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
