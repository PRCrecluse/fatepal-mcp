# Le pilier de l’heure en BaZi permet-il d’écarter un thème Zi Wei ? · FatePal MCP

Vie en 丑 et Corps en 卯 correspondent au mois 1 à l’heure 丑 ou au mois 7 à l’heure 未. La branche 丑 de 癸丑 n’écarte la seconde option que si les deux thèmes découpent les heures de la même façon.

[Comparer les thèmes](https://prcrecluse.github.io/fatepal-mcp/fr/#compare) · [Exemples](https://prcrecluse.github.io/fatepal-mcp/fr/#study) · [Essayer cinq outils MCP en local](https://prcrecluse.github.io/fatepal-mcp/fr/#packet) · [Guide de configuration](https://github.com/PRCrecluse/fatepal-mcp/blob/v1.2.0/README.en.md) · [GitHub](https://github.com/PRCrecluse/fatepal-mcp) · [v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

## Positions lisibles

| Vie | Corps | Pilier de l’heure en BaZi | Découpage des heures | Wen Chang | Correspondances |
| --- | --- | --- | --- | --- | --- |
| 丑 | 卯 | 癸丑 | Non confirmé | — | ZW-01-01 / ZW-07-07 |
| 丑 | 卯 | 癸丑 | Même règle | — | ZW-01-01 |
| 丑 | 卯 | 己未 | Même règle | — | ZW-07-07 |
| 丑 | 卯 | 壬子 | Même règle | — | ∅ |
| 丑 | 卯 | — | — | 酉 | ZW-01-01 |
| 丑 | 卯 | — | — | 午 | ∅ |

Si un thème utilise l’heure civile et l’autre l’heure solaire vraie, examinez-les séparément. Une seule convention natale est utilisée. Elle ne permet de déterminer ni la date de naissance, ni la minute exacte, ni le destin d’une personne.

## Que change l’échange des piliers de l’heure ?

Choisissez une des 168 paires simulées. Gardez les positions Vie et Corps d’un côté. Testez son pilier puis celui de l’autre côté. Les deux essais supposent les mêmes limites horaires.

### Pourquoi 未 convient-il aussi ?

Avancer de six positions à la fois le mois et la branche horaire laisse Vie et Corps en place. Tester 12 branches pour chacune des 144 dispositions donne 144 solutions initiales, 144 autres solutions et 1 440 cas sans réponse. En ajoutant la position initiale de Wen Chang, seules les 144 solutions de départ subsistent.

[ZW-01-01 ↔ ZW-07-07](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv)

### L’heure solaire change-t-elle la réponse ?

Dans FPX-025, le passage de 01:04 à 00:31:26 remplace 癸丑 par 壬子. Avec la même règle, 壬子 ne convient pas aux positions initiales Vie en 丑 et Corps en 卯. En séparant les horloges, les deux possibilités subsistent.

[FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-025-A)

### Même pilier, même mois ?

Dans FPX-009, les deux côtés indiquent 23:39, 壬子 et Wen Chang en 戌. Un changement de jour à minuit donne le mois 7, à 23:00 le mois 8. Vie et Corps passent de 申 à 酉.

[FPX-009-A](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-009-A)

### Combien d’écarts l’échange révèle-t-il ?

Sur 336 échanges, 76 échouent dans 38 paires. Les 260 autres établissent uniquement la compatibilité de la branche. Dans 11 cas individuels, les horloges diffèrent d’une seconde. Vérifiez les réglages avant de conclure à une erreur de copie.

[FPX-026-B](https://prcrecluse.github.io/fatepal-mcp/fr/#FPX-026-B)

## Essayer cinq outils MCP en local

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

Rejouer avec Node.js 20 ou plus récent

```sh
node server.mjs < palaces.jsonl
```

L’extension est sans signature. Vérifiez la somme SHA-256 après téléchargement. Cette page ne transmet pas vos saisies. Une application de discussion peut enregistrer ou transmettre les requêtes.

[MCPB](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [manifest.json](https://prcrecluse.github.io/fatepal-mcp/manifest.json) · [tools.json](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [palaces.jsonl](https://prcrecluse.github.io/fatepal-mcp/palaces.jsonl) · [clock.jsonl](https://prcrecluse.github.io/fatepal-mcp/clock.jsonl) · [examples.jsonl](https://prcrecluse.github.io/fatepal-mcp/examples.jsonl)

## Données et sources

- 1 728 essais de branches · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/hours.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/hours.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/hours.parquet)
- 336 comparaisons dans les deux sens · [CSV](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.csv) · [JSONL](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.jsonl) · [PARQUET](https://prcrecluse.github.io/fatepal-mcp/data/chart-pairs.parquet)

[Reproduire l’étude](https://prcrecluse.github.io/fatepal-mcp/data/README.md) · [JSON Schema](https://prcrecluse.github.io/fatepal-mcp/data/schema.json) · [SHA-256](https://prcrecluse.github.io/fatepal-mcp/data/SHA256SUMS) · [Citer](https://prcrecluse.github.io/fatepal-mcp/data/CITATION.cff) · [MIT](https://prcrecluse.github.io/fatepal-mcp/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Code source](https://prcrecluse.github.io/fatepal-mcp/SOURCES.md)

Données synthétiques adaptées de FatePal contributors, OpenFate Engineering et OpenFate. Code sous MIT, données sous CC BY 4.0.

## Poursuivre sur FatePal

[Voir les 28 indices](https://prcrecluse.github.io/fatepal-ziwei-palaces/fr/#pair) · [Comparaison des thèmes](https://prcrecluse.github.io/fatepal/fr/case-rows/) · [Pilier de l’heure en BaZi](https://fatepal.ai/fr/learn/bazi-basics/hour-pillar) · [Zi Wei Dou Shu](https://fatepal.ai/fr/learn/palace-directions) · [Outils de développement](https://fatepal.ai/fr/developers) · [FatePal Local](https://prcrecluse.github.io/fatepal/fr/local-tools/)

[English](https://prcrecluse.github.io/fatepal-mcp/index.md) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/index.md) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/index.md) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/index.md) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/index.md) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/index.md) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/index.md)
