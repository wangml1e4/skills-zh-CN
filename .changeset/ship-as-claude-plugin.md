---
“mattpocock-技能”：次要
---

将技能集作为原生 **Claude Code 插件** 提供。该存储库现在是自己的单插件市场，因此您可以将升级的技能作为托管只读捆绑包订阅，而不是复制可编辑文件：

```
/plugin marketplace add mattpocock/skills
/plugin install mattpocock-skills@mattpocock
```

`.claude-plugin/plugin.json` 获得完整的市场元数据（版本、描述、作者、许可证、关键字），同级 `.claude-plugin/marketplace.json` 列出了插件。 `skills.sh` 仍然是通用安装程序（也是当今 Codex 和其他工具的路径）；本机 Codex 插件被延迟 — 请参阅 `.agents/adr/0002-ship-as-a-claude-code-plugin.md` 了解原因。
