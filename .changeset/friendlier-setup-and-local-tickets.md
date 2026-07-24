---
“mattpocock-skills”：补丁
---

使 `/setup-matt-pocock-skills` 更友好，并使本地 Markdown 跟踪器与当前规范保持一致。

- **分类标签**现在仅在安装了 `triage` 技能时询问，然后作为单个推荐的“是”问题（“保留默认分类标签？”）而不是覆盖询问。如果未安装 `triage`，则会跳过该部分和 `docs/agents/triage-labels.md`。
- **外部 PR 作为请求面**不再是设置问题。 GitHub/GitLab 模板仍然带有该标志，默认关闭；用户可以稍后在 `docs/agents/issue-tracker.md` 中翻转它。
- **领域文档**默认为单上下文，无需询问；仅当存储库显示单一存储库信号时才提供多上下文。
- **本地降价票据**现在是 `.scratch/<feature>/issues/<NN>-<slug>.md` 下每张票据一个文件 — 不再是单个组合 `tickets.md`。 `/to-tickets` 和本地问题跟踪器模板现在一致，并且规范文件是 `spec.md` （不是 `PRD.md`）以匹配 `/to-spec`。

`setup-matt-pocock-skills` 和 `to-tickets` 的文档页面已重新同步。
