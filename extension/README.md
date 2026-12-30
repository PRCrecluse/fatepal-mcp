# FatePal Input Checks MCPB

[Download the v1.2.0 extension](https://github.com/PRCrecluse/fatepal-mcp/releases/download/v1.2.0/fatepal-mcp-1.2.0.mcpb) · [Release and checksums](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0) · [Manifest](manifest.json) · [Notice](NOTICE.md) · [Playground](https://prcrecluse.github.io/fatepal-mcp/#packet)

## What runs on my device?

This unsigned extension starts `node server/server.mjs` over stdio in a compatible MCPB host. It uses Node.js 20+ and standard library modules. Inspect the [allowlist](../scripts/extension.py) and the [five tools](../tools.mjs) before installation. No configuration secrets are requested. A chat client may keep logs or forward the arguments and results. Test only with synthetic data.

1. Download `fatepal-mcp-1.2.0.mcpb` and check the archive digest against the release SHA256SUMS. A matching checksum confirms the bytes of this build. It does not authenticate a publisher.
2. Open the file in a compatible client, review the tool names and confirm the local runtime. If the client cannot run unsigned extensions, use the [source configuration](../README.md) if allowed by your administrator.
3. Call `check_ziwei_placements` with `{"clues":{"life":"丑","body":"卯"}}`. Expect two placements. Adding `"wenchang":"酉"` inside `clues` selects `ZW-01-01`. The tool has no need for an identity, date or screenshot.

The SHA-256 for the deterministic archive is `efc11c8c76d0d848adf8fccc72a317557f34bb212a63ce971d6bfd24959f5a09`.

## 在本机复核安装包

扩展包未签名。先检查[发行附件](https://github.com/PRCrecluse/fatepal-mcp/releases/tag/v1.2.0)中的 SHA256SUMS，再由支持 MCPB 的客户端打开。主机需提供 Node.js 20 或更新版本。若客户端只接受签名包，请按所在组织的要求使用[源码接入](../README.md)。不要降低客户端的安全设置。

```sh
python3 -IB scripts/extension.py
unzip -l dist/fatepal-mcp-1.2.0.mcpb
mkdir -p build
unzip dist/fatepal-mcp-1.2.0.mcpb -d build/inspect
node build/inspect/server/server.mjs < palaces.jsonl
```

Run once from a fresh source checkout. Python is only used to rebuild the ZIP container. There are twelve files, including nine JavaScript modules and no downloaded code or fixture data. The example stream produces fourteen replies. If you have the [MCPB CLI](https://github.com/modelcontextprotocol/mcpb) available, you can run `mcpb validate extension/manifest.json` and `mcpb unpack dist/fatepal-mcp-1.2.0.mcpb build/inspect-cli` as a second check.

The build was checked with MCPB CLI 2.1.2 and MCP TypeScript SDK 1.32.3 over stdio. These checks do not guarantee installation in every desktop client.
