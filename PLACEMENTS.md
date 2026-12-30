# Partial Zi Wei Dou Shu charts and BaZi hour checks

[Interactive example](https://prcrecluse.github.io/fatepal-mcp/#compare) · [五项工具](README.md) · [繁中範例](README.zh-TW.md) · [12 replay requests](palaces.jsonl) · [Tool schemas](https://prcrecluse.github.io/fatepal-mcp/tools.json)

Use `check_ziwei_placements` to retain every placement consistent with a single natal layer. Use `compare_bazi_ziwei_hour` to ask how many survive a stated hour convention. These are input checks. Neither tool derives a birth record or makes a prediction.

## 只录入能看清的线索

命宫、身宫和文昌请填地支。若只认得文昌在哪一宫，用 `wenchangIn` 填宫名键。把不确定的字段整个省略，至少保留一项。`month` 为按所选闰月规则处理后的安星月。不要把公历月份、流年与大限叠加在同一次查询里。

1. 先看 `count`。若为 0，先看 `conflict`，再回原盘核对。`examples` 仅举出最少修改项数的几种可能，不指定哪一项抄错。
2. 多解时先看 `fixed`。这些字段在所有候选中都一样。把还能辨认的字段列入 `readable`，`checkNext` 从中挑一个最能缩小范围的字段。这个数组可能为空。
3. 和八字对照时，`basis` 必填。只有已确认两者时辰划分相同才选 `shared`。有时钟回拨、时区不明或真太阳时差异时，先核对相应设置。`sameBranchIDs` 列出假设相同分界时会保留的编号。实际输出看 `matches`。
4. 可选 `language` 为 `zh-CN`、`zh-TW` 或 `en`。它只影响这两个工具的摘要和边界说明。默认是英文。错误消息和原有三个工具使用各自原来的语言。

## The 28 clue keys

The branch alphabet is `子 丑 寅 卯 辰 巳 午 未 申 酉 戌 亥`, with 子 at index zero. Use a single character for a branch.

| Input | Values |
| --- | --- |
| `month` | Effective placement month, integer 1 to 12 after resolving any leap month. |
| `hour` | Hour branch used by the Zi Wei chart. |
| `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents` | Branch of a natal palace. These are also the allowed palace keys below. |
| `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie` | Branch of the Body marker or the named star. |
| `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn` | Key of the containing palace. For example, `wenchangIn: "wealth"` means 文昌在財帛宮. |

Keep the input object sparse. Do not send names, geographic coordinates, screenshots or calendar dates. The server rejects unknown fields, empty clues, nonsensical branch pairs in an hour pillar, and duplicate or unknown keys in `readable`. A *valid* combination of field values may still describe an impossible chart. That returns a normal diagnostic instead of a protocol error.

## Worked request

In an initialized session, send this as one line over stdio. To replay a full handshake with notifications and listing, run `node server.mjs < palaces.jsonl`.

```json
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"check_ziwei_placements","arguments":{"clues":{"life":"丑","body":"卯"},"readable":["wealth","wenchang"]}}}
```

Read `result.structuredContent`. The same object is available as JSON in `result.content[0].text`. The two matches have IDs `ZW-01-01` and `ZW-07-07`. These IDs name an effective month and a zero-based hour index. Their shared Wealth branch, 酉, cannot distinguish them. If Wen Chang is readable, its position can. Each option leaves just one candidate.

| Field | How to use it |
| --- | --- |
| `matches` | Every compatible row, ordered by month and then hour. A row contains the ID, month, hour, Life, Body, Wealth and Wen Chang. |
| `fixed` | Unprovided fields that have exactly one value across a nonempty answer. |
| `without` | How many rows would fit if the specified clue alone were omitted. |
| `checkNext` | Zero or one question. Minimize the largest remaining group, then favor more distinct options. A fixed field order breaks further ties. Omit `readable` to consider all fields, or supply an empty list to ask no questions. |
| `conflict` | An inclusion-minimal incompatible subset. Removing any one field from that subset makes it possible. Another subset can also conflict. |
| `distance`, `repairGroups`, `examples` | Minimum number of edits across all 144 reference rows, number of distinct minimum sets of keys, and up to three such sets with one example each. `ways` counts alternatives in that set. |

For example, add `"wenchang":"午"` to the two clues above. No row fits. Any one of the three marks could be wrong. The example correction for Wen Chang is 酉. There is another solution with 卯. Check the original layer before adopting either.

## Explicit clock policy

```json
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"compare_bazi_ziwei_hour","arguments":{"clues":{"life":"丑","body":"卯"},"hourPillar":"壬子","basis":"separate"}}}
```

| `status` | Meaning |
| --- | --- |
| `inconsistent-ziwei` | The natal clues conflict even before the hour test. Resolve them first. |
| `keep-separate` | With `unknown` or `separate` all candidates remain. The overlap count is informational. |
| `incompatible-hour` | Under `shared` no possible placement has the proposed branch. |
| `compatible-hour` | Under `shared` at least one placement also has this branch. |

Here `ziweiCount` and `count` are both 2, `applied` is false, `ziweiHours` contains 丑 and 未 and `sameBranchCount` is 0. Changing only `basis` to `shared` gives no remaining matches. An effective chart month does not establish a civil date. A matching branch does not establish the day stem. Use [check_pillars](REPLAY.md) for a separate clock test.

## Reproduce a finding

Cite the software release, `model`, visible fields, clock basis and exact output IDs. For a synthetic comparison also include the pair ID, side and whether the pillar was exchanged. The [data notes](data/README.md) give formulas, sample counts, independent inputs and reuse terms. For comparisons across time zones follow the [civil-time and clock guide](README.en.md) before combining evidence.

## Call from a local JavaScript process

The [FatePal Hour Check skill](skills/fatepal-hour-check/SKILL.md) explains how an agent can keep a conditional comparison separate from a conclusion. Without an MCP host, run this example at the repository root.

```sh
node --input-type=module -e '
import {callTool} from "./tools.mjs"
const clues = {life:"丑",body:"卯"}
const r = callTool("compare_bazi_ziwei_hour",{clues,hourPillar:"癸丑",basis:"unknown"})
console.log(r.count,r.sameBranchIDs,r.applied)'
```

The output gives 2 remaining placements, one overlapping ID (`ZW-01-01`), and `false` for filtering. This call uses the same handler as the stdio tool. No personal record is needed.
