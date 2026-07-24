---
“mattpocock-技能”：次要
---

将 Codex 元数据添加到每个技能的 Claude Code frontmatter 旁边，以便该集合可以在两个工具中使用，而无需生成副本。

- 在每个 `SKILL.md` 旁边添加一个 `agents/openai.yaml`，其中包含 Codex UI 元数据（`interface.display_name`、`interface.short_description`）。
- 用 `policy.allow_implicit_invocation: false` 标记每个用户调用的技能，Codex 类似于 `disable-model-invocation: true`，因此 Codex 将其从隐式调用中排除，而显式 `$skill` 调用仍然有效。
- 在 `.agents/invocation.md`、`CLAUDE.md` 和提升的存储桶自述文件中记录双线调用模型。
- 将 `AGENTS.md` 添加为 `CLAUDE.md` 的符号链接，以便 Codex 读取相同的存储库指令。
