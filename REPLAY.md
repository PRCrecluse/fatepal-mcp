# 晚子时的 93 条提示从哪里来？

[English](#english) · [中文工具说明](README.md) · [按秒查看例子](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-1)

只看 `甲辰 丙寅 癸亥 甲子`，按癸日起子时应得壬子。要决定是否更正最后一柱，还要知道排盘钟与起时依据。以 FPW-017 的第 1 行为例，记录时间刚好到 3 月 1 日零点，换算后的排盘钟仍在 2 月 29 日 23:59:59。选择零点换日、23 点按次日干起时，日柱是癸亥，时柱是甲子。

第一次核对先保留原结果，再核对所选约定。`clock.jsonl` 的请求 3 到 10 用同一组短例说明差别。

| 请求 | 改动 | `ok` | 依据 |
| --- | --- | --- | --- |
| 3 | 只有四柱 | false | 写下的日干癸推得壬子 |
| 4 | 补入 23:59:59、零点换日、23 点按次日干起时 | true | 次日干甲推得甲子 |
| 5 | 时干跟随当天日柱 | false | 本例应为壬子 |
| 6 | 日柱在 23 点更换，输入也改为甲子日 | true | 日时同为甲子 |
| 7 | 用当天日干，输入改为壬子时 | true | 癸亥日和壬子时一致 |
| 8 | 23 点换日却仍填癸亥日 | false | `clock_day` 要求甲子日 |
| 9 | 排盘钟跨到 3 月 1 日 00:00:59 | true | 甲子日甲子时，两种核对一致 |
| 10 | 月柱故意填戊寅 | false | 甲年寅月应为丙寅 |

[完整实验](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/experiments/late-zi/README.md)里，1,841 行观测有 93 行按写下的日干推时柱会得到不同答案。重叠时段去重以后，涉及 61 个 UTC 时刻和同一组四柱。按数据中给定的排盘钟、换日规则和 `next-at-23`，1,841 行都与约定一致。每行重放一次，`printed` 保存当次文字核对的结果。这个比例不能外推为日常录入的错误率。

[十二座城市](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#region)的 37 条请求另算。35 条有完整排盘钟，其中 10 条只看所写日干会出现差异。35 条按钟核对均通过。另有一条夏令时空缺和一条时辰未知，均未补造四柱。核对时区的 36 次请求包括 27 次唯一时刻、8 次回拨和 1 次空缺。重复读数按请求计。

## 下载与核对

下载一次后即可断网复跑。请在本项目解压目录执行。若文件变动，程序在启动服务前停止。v1.1.0 的四柱校验会调用 Python。v1.2.0 在 Node.js 内完成同一项校验，附带的 `python3 -IB scripts/compare-columns.py` 可对照两份实现。

```sh
curl --fail --location --output observations.csv https://raw.githubusercontent.com/PRCrecluse/fatepal/local-guide-v1.0.0/experiments/late-zi/observations.csv
curl --fail --location --output cities.json https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/cities.json
node verify.mjs observations.csv cities.json
```

`verify.mjs` 依次完成初始化、工具清单和 1,912 次工具调用，逐条比较结构化字段与文本 JSON。`observations.csv` 的每行包含给定的排盘钟。`cities.json` 使用 `/clocks/baziClock`，与 `/clocks/instant` 记录的 UTC 时刻用途不同。`midnight` 为真映射到 `00:00`，为假映射到 `23:00`。该组案例均选 `next-at-23`。程序只读上述两个已固定校验值的测试文件。

## English

**Why can a chart pass while the printed stem check fails?** In FPW-017, row 1, the record says midnight on 1 March. The supplied apparent solar clock reads 23:59:59 on 29 February. With a midnight day boundary, 癸亥 is still the displayed day. The chart starts the Zi hour from the next day’s stem at 23:00. It thus shows 甲子, while a check based on the written 癸 gives 壬子. Keep both readings until you know which rule was used.

Run the three commands above from the extracted v1.2.0 directory. Only the two downloads need a network connection. The [replay client](verify.mjs) checks both files before starting the server. It waits for the initialization reply, lists the tools, then makes 1,912 calls. Each reply must provide matching structured and text JSON. In v1.1.0 each pillar call ran the Python checker. Version 1.2.0 checks pillars in Node.js. Compare the retained implementations with `python3 -IB scripts/compare-columns.py`.

| Evidence | Expected observation |
| --- | --- |
| 1,841 clock readings | All agree under the supplied day boundary and `next-at-23`. The text check flags 93 rows spanning 61 UTC instants and one distinct pillar string. |
| 35 dated city charts | All 35 agree. Ten get a different result under the printed-day check. |
| 36 civil-time requests | 27 unique, eight repeated, one skipped by a clock change. Each chart’s instant and offset must be among its candidates. |
| One city example without an hour | No chart clock is inferred. No day or hour is tested. |

Use the `clock` column of the CSV or the `/clocks/baziClock` field in the city checks. These are the adopted chart readings. The UTC instant serves a different purpose. Map `midnight: true` to `00:00` and `midnight: false` to `23:00`. The script compares supplied chart clocks to daily and hourly cycles. It does not independently recompute solar corrections, solar-term crossings, or the original event time.

## Data and credit

FatePal contributors, [Late Zi study v1](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/experiments/late-zi/README.md) and [FatePal Local Tools 1.0.0](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md). The external synthetic data are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This comparison adds a check against the calendar date and hour branch to the original printed-day test. Cite the source version, row or city, adopted clock, boundary and hour basis. See [calendar references](SOURCES.md) and [software license](LICENSE).
