# O pilar da hora do BaZi pode descartar um mapa de Zi Wei? · FatePal MCP

Vida em 丑 e Corpo em 卯 combinam tanto com o mês 1 na hora 丑 quanto com o mês 7 na hora 未. O ramo 丑 de 癸丑 só descarta a segunda opção se os dois mapas dividirem as horas da mesma forma.

[Comparar mapas](https://prcrecluse.github.io/fatepal-mcp/pt-br/#compare) · [Exemplos](https://prcrecluse.github.io/fatepal-mcp/pt-br/#study) · [Teste cinco ferramentas MCP no seu dispositivo](https://prcrecluse.github.io/fatepal-mcp/pt-br/#packet) · [Guia de configuração](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Posições legíveis

| Vida | Corpo | Pilar da hora do BaZi | Divisão das horas | Wen Chang | Combinações |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Não confirmada | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Mesma regra | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Mesma regra | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Mesma regra | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Se um mapa usa a hora civil e o outro a hora solar aparente, verifique cada um em separado. Usamos uma única regra de disposição natal. Ela não determina a data de nascimento, o minuto exato nem o destino de uma pessoa.

## O que muda ao trocar os pilares da hora?

Escolha um dos 168 pares simulados. Mantenha Vida e Corpo de um lado. Teste o próprio pilar e depois o do outro lado. Os dois testes supõem os mesmos limites de hora.

### Por que 未 também serve?

Avançar seis posições no mês e no ramo da hora ao mesmo tempo mantém Vida e Corpo no lugar. Testar 12 ramos para cada uma das 144 disposições resulta em 144 soluções originais, 144 alternativas e 1.440 casos sem correspondência. Exigir também a posição original de Wen Chang deixa apenas as 144 originais.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### A hora solar pode mudar o resultado?

Em FPX-025, a correção de 01:04 para 00:31:26 troca 癸丑 por 壬子. Com a mesma regra, 壬子 não combina com Vida em 丑 e Corpo em 卯. Com relógios separados, as duas opções continuam possíveis.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-025-A)

### O mesmo pilar implica o mesmo mês?

Em FPX-009 os dois lados mostram 23:39, 壬子 e Wen Chang em 戌. A virada do dia à meia-noite dá o mês 7. Às 23:00, dá o mês 8. Vida e Corpo passam de 申 para 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-009-A)

### Quantas diferenças a troca revela?

Das 336 trocas, 76 falham em 38 pares. As outras 260 só confirmam a compatibilidade do ramo. Em 11 observações individuais há um segundo de diferença entre os relógios. Confira os ajustes antes de supor um erro de transcrição.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/pt-br/#FPX-026-B)

## Teste cinco ferramentas MCP no seu dispositivo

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

Repita com Node.js 20 ou superior

```sh
node server.mjs < palaces.jsonl
```

A extensão não tem assinatura. Verifique a soma SHA-256 após baixar. Esta página não envia os dados inseridos. Um aplicativo de conversa pode salvar ou enviar as solicitações.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Dados e fontes

- 1.728 testes de ramos · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 comparações nos dois sentidos · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Reproduzir o estudo](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Citar](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Código](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Dados sintéticos adaptados de FatePal contributors, OpenFate Engineering e OpenFate. Código MIT e dados CC BY 4.0.

## Continue no FatePal

[Ver as 28 pistas](https://prcrecluse.github.io/fatepal-ziwei-palaces/pt-br/#pair) · [Comparação de mapas](https://prcrecluse.github.io/fatepal/pt-br/case-rows/) · [Pilar da hora do BaZi](https://fatepal.ai/pt-br/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/pt-br/learn/palace-directions) · [Ferramentas para desenvolvedores](https://fatepal.ai/pt-br/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/pt-br/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
