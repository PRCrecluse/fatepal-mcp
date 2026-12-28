# FatePal MCP · 三项本地核对工具

[English usage guide](README.en.md)

把“这个钟点有几个可能的时刻”“哪一柱与起算规则不符”“两列闸门连成哪几条通道”交给可复算的程序。服务以标准输入输出通信，没有监听端口。无需访问令牌、付费接口或云端账号。

## 先验证，再接入客户端

需要 Node.js 20+ 和 Python 3.9+（macOS、Linux 运行 python3，Windows 运行 python）。使用这两个运行时自带的功能。以下命令适用于 macOS 和 Linux。

```sh
git clone --depth 1 --branch v1.0.0 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
```

最后一条读入[六条协议消息](examples.jsonl)，输出五条 JSON。初始化通知无需响应。应看到三个工具、纽约的两个时间候选、四柱的 `ok: false` 以及通道 1-8 和 2-14。进程随后因输入关闭而退出。直接运行 `node server.mjs` 将持续等待客户端消息。

将下列配置中的路径换成解压目录下 server.mjs 的绝对路径。若客户端不继承终端的 PATH，请为它设置 Node 和 Python 的可执行路径。客户端的配置格式可能不同。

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
| trace_channels | `{"personality":[20],"design":[34]}` | 各列限 64 个 1–64 的整数。completeChannels 为 20-34，motorPaths 显示骶骨与喉咙之间的连接。 |

通道分析使用现成闸门号。天体位置由[人类图排盘](https://fatepal.ai/tools/human-design)单独计算。钟表记录可在[星盘工具](https://fatepal.ai/tools/astro-chart)复查，四柱可对照[时柱起算表](https://fatepal.ai/learn/bazi-basics/hour-pillar)。本工具不预测事件，也不会调用网页的对话服务。

## 协议和隐私

使用 MCP stdio 的逐行 JSON-RPC，首选 [2025-11-25 生命周期](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)，支持 initialize、ping、tools/list 和 tools/call。成功调用同时返回文本 JSON 与 structuredContent。单行上限 64 KiB，字段有误返回 -32602，计算异常返回 isError。校验发现冲突会正常返回 ok=false。没有自动重试或远程兜底。请先查 Python 环境或修正输入。

工具自身仅作本地计算。聊天客户端可能把问题和工具结果传给其模型服务。只提供必要字段，勿附姓名、住址或真实命盘截图。

## 第三方可复核的依赖

lib 目录随本次版本固定收录三个 MIT 项目的计算文件，免去运行时拉取。来源及版本见 [SOURCES.md](SOURCES.md)。

## 获取源码与维护

[下载 v1.0.0 源码](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.0.0.zip) 并解压后，在根目录运行 `node --test`。源码使用 [MIT 许可](LICENSE)。欢迎按[贡献说明](CONTRIBUTING.md)提交可复现的合成样例。

## 录入核对与命盘对照分别怎么调用？

当前服务提供时区、四柱录入和身体图通道三项核对。要复算 168 组排盘样例，按[排盘实验室 MCP 接入说明](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md)单独配置 `fatepal-chart-lab`。两个服务名不同，可同时使用。

核对完输入，可在 [FatePal 工具目录](https://fatepal.ai/tools)选择对应的排盘工具。
