# 生产力

通用工作流程工具，不是特定于代码的。

## 用户调用

仅当您键入它们时才可访问（Claude 代码：`disable-model-invocation: true`；Codex：`agents/openai.yaml` 中的 `policy.allow_implicit_invocation: false`）。

- **[grill-me](./grill-me/SKILL.md)** — 不断接受有关计划或设计的采访，直到决策树的每个分支都得到解决。
- **[handoff](./handoff/SKILL.md)** — 将当前对话压缩为移交文档，供其他智能体继续工作。
- **[teach](./teach/SKILL.md)** — 使用当前目录作为有状态的教学工作区，通过多个会话教授用户新技能或概念。
- **[writing-great-skills](./writing-great-skills/SKILL.md)** — 编写与编辑优秀 Skill 的参考模板，让技能行为更可预测。

## 模型调用

模型或用户可触及（丰富的触发短语，以便模型可以触及它们）。

- **[grilling](./grilling/SKILL.md)** — 通过连续质询澄清计划、决策或想法，直到决策树的每个分支都得到解决。
