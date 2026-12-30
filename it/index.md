# Il pilastro dell’ora del BaZi può escludere una carta Zi Wei? · FatePal MCP

Vita in 丑 e Corpo in 卯 sono compatibili con il mese 1 all’ora 丑 e il mese 7 all’ora 未. Il ramo 丑 di 癸丑 esclude il secondo caso solo se le due carte dividono le ore allo stesso modo.

[Confronta le carte](https://prcrecluse.github.io/fatepal-mcp/it/#compare) · [Esempi](https://prcrecluse.github.io/fatepal-mcp/it/#study) · [Prova cinque strumenti MCP in locale](https://prcrecluse.github.io/fatepal-mcp/it/#packet) · [Guida alla configurazione](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Posizioni leggibili

| Vita | Corpo | Pilastro dell’ora BaZi | Divisione delle ore | Wen Chang | Corrispondenze |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Da verificare | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Stessa regola | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Stessa regola | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Stessa regola | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Se una carta usa l’ora civile e l’altra l’ora solare vera, verificale separatamente. Si applica una sola regola di disposizione natale. Non permette di stabilire la data di nascita, il minuto esatto o il destino di una persona.

## Cosa cambia scambiando i pilastri dell’ora?

Scegli una delle 168 coppie simulate. Tieni fissi Vita e Corpo di un lato. Prova prima il suo pilastro e poi quello dell’altro lato. Entrambe le prove presuppongono gli stessi confini orari.

### Perché anche 未 è compatibile?

Spostando sia il mese sia il ramo orario in avanti di sei posizioni, Vita e Corpo non cambiano. Provare 12 rami per ciascuna delle 144 disposizioni dà 144 risultati originali, 144 alternative e 1.440 casi senza corrispondenza. Aggiungendo la posizione iniziale di Wen Chang restano solo i 144 originali.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### L’ora solare può cambiare la risposta?

In FPX-025 la correzione dalle 01:04 alle 00:31:26 trasforma 癸丑 in 壬子. A parità di regola, 壬子 non è compatibile con Vita in 丑 e Corpo in 卯. Se si tengono distinti gli orari restano entrambe le possibilità.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/it/#FPX-025-A)

### Lo stesso pilastro implica lo stesso mese?

In FPX-009 entrambi i lati mostrano 23:39, 壬子 e Wen Chang in 戌. Se il giorno cambia a mezzanotte si ottiene il mese 7, alle 23:00 il mese 8. Vita e Corpo passano da 申 a 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/it/#FPX-009-A)

### Quante differenze rivela lo scambio?

Su 336 scambi, 76 risultano incompatibili in 38 coppie. Gli altri 260 confermano solo la compatibilità del ramo. In 11 singoli casi gli orari differiscono di un secondo. Controlla le impostazioni prima di pensare a un errore di trascrizione.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/it/#FPX-026-B)

## Prova cinque strumenti MCP in locale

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

Ripeti con Node.js 20 o successivo

```sh
node server.mjs < palaces.jsonl
```

L’estensione è priva di firma. Verifica SHA-256 dopo il download. Questa pagina non invia i dati inseriti. Un’app di chat potrebbe salvare o inviare le richieste.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Dati e fonti

- 1.728 prove sui rami · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 confronti nei due sensi · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Riproduci lo studio](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Citazione](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Codice](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Dati sintetici adattati da FatePal contributors, OpenFate Engineering e OpenFate. Codice MIT e dati CC BY 4.0.

## Altro su FatePal

[Esplora tutti i 28 indizi](https://prcrecluse.github.io/fatepal-ziwei-palaces/it/#pair) · [Confronto tra carte](https://prcrecluse.github.io/fatepal/it/case-rows/) · [Pilastro dell’ora BaZi](https://fatepal.ai/it/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/it/learn/palace-directions) · [Strumenti per sviluppatori](https://fatepal.ai/it/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/it/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
