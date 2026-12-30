# ¿Permite el pilar de la hora de BaZi descartar una carta de Zi Wei? · FatePal MCP

Vida en 丑 y Cuerpo en 卯 encajan tanto con el mes 1 a la hora 丑 como con el mes 7 a la hora 未. La rama 丑 de 癸丑 solo descarta la segunda opción si ambas cartas dividen las horas de la misma manera.

[Comparar cartas](https://prcrecluse.github.io/fatepal-mcp/es/#compare) · [Ejemplos](https://prcrecluse.github.io/fatepal-mcp/es/#study) · [Prueba cinco herramientas MCP en tu equipo](https://prcrecluse.github.io/fatepal-mcp/es/#packet) · [Guía de conexión](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Posiciones visibles

| Vida | Cuerpo | Pilar de la hora de BaZi | División de las horas | Wen Chang | Coincidencias |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Sin confirmar | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Misma regla | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Misma regla | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Misma regla | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Si una carta usa la hora civil y la otra la hora solar aparente, compruébalas por separado. Se aplica una convención natal. No se deducen la fecha de nacimiento, el minuto exacto ni el futuro de una persona.

## ¿Qué cambia al intercambiar los pilares de la hora?

Elige uno de los 168 pares simulados. Mantén fijos Vida y Cuerpo de un lado. Prueba primero su pilar y luego el del otro lado. Ambas pruebas presuponen los mismos límites horarios.

### ¿Por qué también encaja 未?

Al avanzar seis posiciones tanto el mes como la rama de la hora, Vida y Cuerpo no se mueven. Probar 12 ramas en cada una de las 144 posiciones da 144 resultados originales, 144 alternativas y 1.440 casos sin coincidencia. Al exigir también el Wen Chang original solo quedan los 144 originales.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### ¿Cambia la respuesta con la hora solar?

En FPX-025, corregir las 01:04 a las 00:31:26 cambia 癸丑 por 壬子. Con la misma regla, 壬子 no encaja con Vida en 丑 y Cuerpo en 卯. Al separar los relojes se mantienen las dos opciones.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-025-A)

### ¿Un mismo pilar implica un mismo mes?

En FPX-009 ambos lados muestran 23:39, 壬子 y Wen Chang en 戌. El cambio de día a medianoche da el mes 7. A las 23:00 da el mes 8. Vida y Cuerpo pasan de 申 a 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-009-A)

### ¿Cuántas diferencias revela el intercambio?

De 336 intercambios, 76 fallan en 38 pares. Los otros 260 solo confirman que las ramas son compatibles. En 11 lados hay un segundo de diferencia entre ambos relojes. Revisa los ajustes antes de suponer un error de transcripción.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/es/#FPX-026-B)

## Prueba cinco herramientas MCP en tu equipo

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

Repetir con Node.js 20 o posterior

```sh
node server.mjs < palaces.jsonl
```

La extensión está sin firmar. Verifica el SHA-256 tras la descarga. Esta página no envía tus datos. Un cliente de chat puede guardar o enviar las solicitudes.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Datos y fuentes

- 1.728 pruebas de ramas · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 comparaciones en ambos sentidos · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Cómo reproducirlo](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Citar](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Código](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Datos sintéticos adaptados de FatePal contributors, OpenFate Engineering y OpenFate. Código MIT y datos CC BY 4.0.

## Más en FatePal

[Ver las 28 pistas](https://prcrecluse.github.io/fatepal-ziwei-palaces/es/#pair) · [Comparar cartas](https://prcrecluse.github.io/fatepal/es/case-rows/) · [Pilar de la hora de BaZi](https://fatepal.ai/es/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/es/learn/palace-directions) · [Para desarrolladores](https://fatepal.ai/es/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/es/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
