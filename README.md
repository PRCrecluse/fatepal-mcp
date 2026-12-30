# FatePal MCP · 八字与紫微斗数的五项本地核对工具

[English usage guide](README.en.md) · [繁體中文](README.zh-TW.md) · [浏览器直接试用](https://prcrecluse.github.io/fatepal-mcp/zh-cn/) · [下载 v1.2.0](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)

FatePal Input Checks 是一个本地 MCP 服务器。它能根据紫微斗数盘面上看得清的宫位、星曜找出相符的月份和时支，再按你指定的计时规则与八字时柱比对。运行五项工具只需 Node.js 20 或更新版本。

**[下载 MCPB 扩展包](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb)** · [查看五个工具的输入定义](https://prcrecluse.github.io/fatepal-mcp/tools.json) · [在 FatePal 使用开发者工具](https://fatepal.ai/developers)

## 命宫在丑、身宫在卯，能反推时辰吗？

还剩两个选择。要是原盘上的文昌看得清，它比再找一个固定宫位更有用。试试[在同一张盘上补一条线索](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#compare)。

| 相符组合 | 安星月 | 时支 | 文昌 | 财帛宫 |
| --- | --- | --- | --- | --- |
| `ZW-01-01` | 正月 | 丑 | 酉 | 酉 |
| `ZW-07-07` | 七月 | 未 | 卯 | 酉 |

把这段参数交给 `check_ziwei_placements`。`count` 为 2，`fixed.wealth` 为酉，`checkNext` 建议核对文昌。若只能认出财帛宫，把 `readable` 改成 `["wealth"]`，就不会再建议去找看不清的星。

```json
{"clues":{"life":"丑","body":"卯"},"readable":["wealth","wenchang"],"language":"zh-CN"}
```

## 八字时柱能排除其中一个组合吗？

**先确认两套排盘的时辰分界相同。** 在 [FPX-025](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-025-A) 里，钟表时间 01:04 对应癸丑，真太阳时 00:31:26 对应壬子。把下面的参数交给 `compare_bazi_ziwei_hour`。

```json
{"clues":{"life":"丑","body":"卯"},"hourPillar":"癸丑","basis":"shared","language":"zh-CN"}
```

- `shared` 会用丑筛出 `ZW-01-01`。若换成壬子，没有组合相符。换成己未则会选中另一组合。单靠「能对上」不能证明计时规则相同。
- `unknown` 表示尚未确认，`separate` 表示分开核对。这两种情况都保留两个候选。请显式填写 `basis`。
- 此工具核对时柱是否属于六十甲子，再看时支。要判断时干是否符合当日，用下文的 `check_pillars`。不能由结果还原出生日期、准确分钟或预测个人际遇。

[1,728 次时支比对与 336 份双向核对](data/README.md)给出了反例。把 144 种安星组合各配 12 个时支，144 次选回原组合，另有 144 次会选到相隔六支的另一解，1,440 次不符。168 组合成样例双向交换时柱后，仍有 260 次符合，76 次不符。两边写着同一时柱，安星月份也可能不同。可从 [FPX-009](https://prcrecluse.github.io/fatepal-mcp/zh-cn/#FPX-009-A) 查看换日差异。

## 另外三项工具

把“这个钟点有几个可能的时刻”“哪一柱与起算规则不符”“两列闸门连成哪几条通道”交给可复算的程序。服务以标准输入输出通信，没有监听端口。无需访问令牌、付费接口或云端账号。

## 癸亥日的 23:59:59，时柱该填甲子还是壬子？

两种写法各有前提。以 `2024-02-29T23:59:59` 为排盘钟，选零点换日，日柱仍是癸亥。时干若已从 23 点起按次日的甲推算，时柱是甲子。如果时干始终随当下的日柱，则按癸推算，得到壬子。[在同一分钟对照](https://prcrecluse.github.io/fatepal/zh-cn/late-zi/#FPW-017-1)或[下载 v1.1.0](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.1.0.zip)自行复跑。

从 v1.1.0 起，`check_pillars` 支持可选的 `clock`。只给四柱，仍按原来写下的日干核对。给出排盘钟和两条规则，`ok` 回答这组记录是否符合所选约定。`printed.ok` 单列原始文字检查，两项可以不同。

```json
{
  "pillars": ["甲辰", "丙寅", "癸亥", "甲子"],
  "clock": {
    "baziClock": "2024-02-29T23:59:59",
    "dayBoundary": "00:00",
    "hourBasis": "next-at-23"
  }
}
```

上例的 `ok` 为 `true`，`printed.ok` 为 `false`。`printed.dayHour.expected` 显示壬子，`clock.hour` 显示甲子。它们都保留，程序不会改动输入。

| 需要判断的事 | 应该看哪里 |
| --- | --- |
| 钟表时间是否对应两个时刻 | 先用 `resolve_civil_time`，遇到回拨保留所有可能。遇到跳时空缺，回查原始记录。 |
| 选择真太阳时后按哪一天核对 | 填入换算后的 `baziClock`，精确到秒，1900 至 2099 年。它可能和出生证明相差一天。 |
| 到晚上 11 点，日柱换不换 | `dayBoundary` 选 `23:00` 或 `00:00`。 |
| 子时以哪个日干起算 | `next-at-23` 在 23 点起用次日干。`printed-day` 随所选日界对应的日干。两条规则都选 23 点时只推进一天。 |
| 月柱为什么仍不通过 | 年月保留干支与年上起月核对。没有定位立春和月令节界，不能据此确认某日的年月柱。 |

若时辰不详，别填零点代替。要逐分钟比较，请看[时辰不详的个人报告](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/#local_birth_time_report)。

## 先验证，再接入客户端

v1.2.0 只需 Node.js 20+，没有运行时依赖包。只有复查旧版算法时才用 Python 3.9+。以下命令适用于 macOS 和 Linux。

```sh
git clone --depth 1 --branch v1.2.0 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
node server.mjs < clock.jsonl
node server.mjs < palaces.jsonl
```

第三个命令执行测试。第四个命令读入[六条协议消息](examples.jsonl)，输出五条 JSON。初始化通知无需响应。应看到五个工具、纽约的两个时间候选、四柱的 `ok: false` 以及通道 1-8 和 2-14。进程随后因输入关闭而退出。直接运行 `node server.mjs` 将持续等待客户端消息。

第五个命令重放[八个时柱核对请求](clock.jsonl)，加上初始化和工具列表，共十条响应。请求 3 到 10 的 `ok` 依次是 `false, true, false, true, true, false, true, false`。请求 10 故意把丙寅写作戊寅，核对日时也能发现原来的年月错误。另有[1,841 条观测与 12 组城市案例的完整复查](REPLAY.md)。

最后一条命令发送[十二次紫微及双盘核对](palaces.jsonl)，收到十四条响应。请求 8 只留正月丑时，请求 9 没有结果，请求 10 分开核对，仍保留两个候选。查看[字段、可见线索与冲突处理](PLACEMENTS.md)。

支持 MCPB 的客户端可使用[未签名的本地扩展](extension/README.md)。下载时请核对发行页的 SHA-256。使用源码时，将下列配置中的路径换成解压目录下 server.mjs 的绝对路径。若客户端不继承终端的 PATH，请把 `command` 换成 Node 的绝对路径。客户端的配置格式可能不同。

```json
{
  "mcpServers": {
    "fatepal": {
      "command": "node",
      "args": ["/absolute/path/to/fatepal-mcp/server.mjs"]
    }
  }
}
```

连接后发送这段示例。

> 用 resolve_civil_time 检查 America/New_York 的 2021-11-07T01:30，按 UTC 排列全部候选及偏移。不要代选。如果还需要核对哪些记录，请指出。

## 字段与输出

| 工具 | 最小示例参数 | 读取结果 |
| --- | --- | --- |
| resolve_civil_time | `{"local":"2021-11-07T01:30","timeZone":"America/New_York"}` | status 为 gap、unique 或 fold。candidates 返回 UTC 和偏移。1800–2199 年，受本机时区库和 30 分钟采样间隔限制。 |
| check_pillars | `{"pillars":["甲子","戊寅","丙申","戊子"]}` | 按年月日时顺序提供四列，每列最多 8 个 UTF-16 代码单元。看 checks 中 year_month 的 expected，甲年寅月应为丙寅。 |
| check_ziwei_placements | `{"clues":{"life":"丑","body":"卯"}}` | 返回相符的安星月与时支、可区分的下一条线索，或一组互相冲突的字段。 |
| compare_bazi_ziwei_hour | `{"clues":{"life":"丑","body":"卯"},"hourPillar":"癸丑","basis":"unknown"}` | `ziweiCount` 是原候选数。`count` 是按口径保留的数量。`applied` 表示是否筛选。 |
| trace_channels | `{"personality":[20],"design":[34]}` | 各列限 64 个 1–64 的整数。completeChannels 为 20-34，motorPaths 显示骶骨与喉咙之间的连接。 |

通道分析使用现成闸门号。天体位置由[人类图排盘](https://fatepal.ai/tools/human-design)单独计算。钟表记录可在[星盘工具](https://fatepal.ai/tools/astro-chart)复查，四柱可对照[时柱起算表](https://fatepal.ai/learn/bazi-basics/hour-pillar)。本工具不预测事件，也不会调用网页的对话服务。

## 协议和隐私

使用 MCP stdio 的逐行 JSON-RPC，首选 [2025-11-25 生命周期](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)，支持 initialize、ping、tools/list 和 tools/call。成功调用同时返回文本 JSON 与 structuredContent。单行上限 64 KiB，字段有误返回 -32602，计算异常返回 isError。校验发现冲突会正常返回 ok=false。没有自动重试或远程兜底。请检查 Node.js 版本、输入和计时规则。

工具自身仅作本地计算。聊天客户端可能把问题和工具结果传给其模型服务。只提供必要字段，勿附姓名、住址或真实命盘截图。

## 第三方可复核的依赖

lib 目录随本次版本保留原来三个 MIT 项目的计算文件，补充紫微反查模块和四柱的 JavaScript 移植版，免去运行时拉取。来源及版本见 [SOURCES.md](SOURCES.md)。

## 获取源码与维护

[下载 v1.0.0 源码](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.0.0.zip) 并解压后，在根目录运行 `node --test`。源码使用 [MIT 许可](LICENSE)。[合成研究数据](data/)采用 CC BY 4.0。欢迎按[贡献说明](CONTRIBUTING.md)提交可复现的合成样例。

## 录入核对与命盘对照分别怎么调用？

当前服务提供时区、四柱、身体图通道、紫微反查和双盘时支五项核对。要复算 168 组排盘样例，按[排盘实验室 MCP 接入说明](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md)单独配置 `fatepal-chart-lab`。此服务有 12 个公开样例工具。处理自行输入的资料，请参照[18 个本机工具与各自开关](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/)，另行配置 `fatepal-local`。三个服务名不同。

核对完输入，可在 [FatePal 工具目录](https://fatepal.ai/tools)选择对应的排盘工具。

## 选择互动页面语言

[English](https://prcrecluse.github.io/fatepal-mcp/) · [简体中文](https://prcrecluse.github.io/fatepal-mcp/zh-cn/) · [繁體中文](https://prcrecluse.github.io/fatepal-mcp/zh-tw/) · [日本語](https://prcrecluse.github.io/fatepal-mcp/ja/) · [한국어](https://prcrecluse.github.io/fatepal-mcp/ko/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal-mcp/vi/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal-mcp/id/) · [Español](https://prcrecluse.github.io/fatepal-mcp/es/) · [Deutsch](https://prcrecluse.github.io/fatepal-mcp/de/) · [Italiano](https://prcrecluse.github.io/fatepal-mcp/it/) · [Français](https://prcrecluse.github.io/fatepal-mcp/fr/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal-mcp/pt-br/)

[AI 助手核对步骤](skills/fatepal-hour-check/SKILL.md) · [JSONL](palaces.jsonl) · [Parquet](data/chart-pairs.parquet)
