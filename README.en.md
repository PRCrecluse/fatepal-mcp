# FatePal Input Checks MCP Server

[中文說明](README.md) · [FatePal reference](https://fatepal.ai/en/developers) · [Download v1.0.0](https://github.com/PRCrecluse/fatepal-mcp/archive/refs/tags/v1.0.0.zip)

Run three local tools over MCP stdio. Resolve civil times, validate Four Pillars strings and trace BodyGraph channels. The server needs Node.js 20+ and Python 3.9+ with no API key or network endpoint.

## Reproduce the example

Run the following in a fresh directory. After cloning, these commands work offline.

```sh
git clone --branch v1.0.0 --depth 1 https://github.com/PRCrecluse/fatepal-mcp.git
cd fatepal-mcp
node --test
node server.mjs < examples.jsonl
```

The [six protocol messages](examples.jsonl) produce five responses including a three-tool list. The initialization notification has no reply. Look for two New York UTC candidates, a failed month consistency check and the two complete channels 1–8 and 2–14.

## Client configuration

Set the command to `node` and the argument to the absolute path to `server.mjs`. Methods are `resolve_civil_time`, `check_pillars` and `trace_channels`. See [the source versions](SOURCES.md). The separate [FatePal Chart Lab server](https://github.com/PRCrecluse/fatepal/blob/main/docs/agents.md) exposes four tools limited to controlled synthetic chart pairs. Configure both under different names when needed.

## Reuse

The [MIT license](LICENSE) applies to this tool. Cite the [software version](CITATION.cff) and the exact input used for a comparison. Keep real birth records and personal exports out of public issues.
