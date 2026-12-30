# 如何提交可复现的问题

请用虚构示例复现，提供运行时版本、最小输入、预期结果和实际结果。时区问题还需说明系统时区数据库版本。请勿上传真实命盘、出生记录、访问令牌或聊天截图。

在项目根目录运行 `node --test`。修复计算差异时，补一条能单独复现的测试，并说明采用的规则、日期范围和边界。新增数据需交代许可与来源。代码贡献按本项目 MIT 许可发布。研究数据采用 CC BY 4.0，请注明来源、修改内容和许可。

## Reproducing changes

Use a synthetic case and record the Node.js version, operating system and time-zone database. Include a failing input, the expected fields and the rule you used. Keep private records out of public issues. For partial charts name the natal convention and describe which marks are readable.

- Run `node --test` and `node scripts/checksums.mjs` offline. For the historical checker also run `python3 -IB scripts/compare-columns.py` using Python 3.9 or newer.
- Reproduce the [data tables](data/README.md) and the [late Zi hour checks](REPLAY.md) from their pinned files. The optional Parquet script uses PyArrow 27.0.0.
- The [MCPB build](extension/README.md) is independent of the site builder. The installable package includes only the runtime modules, manifest, license and notice.
- For the optional website run `npm ci --prefix scripts/toolchain --ignore-scripts` and then `node scripts/site.mjs`. The build writes 12 interactive pages and Markdown mirrors to `public/`. Check the six presets, paired examples, language switch and local downloads in a wide and narrow window. The root project requires no package installation to serve tools.
