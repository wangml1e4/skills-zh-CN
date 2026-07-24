# 模型调用与用户调用

本仓库中的每个 `SKILL.md` 都是一项技能。将它们分开的一个轴是**调用**——谁可以到达它：

- **用户调用** — **仅可通过人类输入其名称**访问。在 frontmatter (Claude Code) 中设置 `disable-model-invocation: true`，在 `agents/openai.yaml` (Codex) 中设置 `policy.allow_implicit_invocation: false`。 `description` 是**面向人类的**：由浏览斜杠命令的人阅读的一行摘要。剥离触发器列表（“当用户说……时使用”）。
- **模型调用** —可由**模型或用户**访问。默认值：省略 `disable-model-invocation` 和 `agents/openai.yaml` 中的 `policy` 块。 `description` **面向模型**并保留丰富的触发短语（“当用户想要……、提及……、要求……时使用”），因此自动调用会触发。测试技能是否应保持模型调用：_模型能否有效地自主达到此目的？_（重用是提取技能的原因，而不是测试。）

每个安全带都以自己的方式将用户调用的技能排除在模型的影响范围之外，因此只有人类才能发射它——其他技能都不能。用户调用的技能可以调用模型调用的技能，但它永远无法到达另一个用户调用的技能。

每个技能除了 `SKILL.md` 之外还带有 `agents/openai.yaml`。它保存 Codex UI 元数据——用于技能选择器的 `interface.display_name` 和 `interface.short_description`——以及用于用户调用技能的与 `disable-model-invocation` 配对的 `policy.allow_implicit_invocation: false`。保持两者同步：用户在两个安全带中都调用了一项技能，或者都不调用。

将 `README.md` 和顶级 `README.md` 条目分组到 **用户调用** 和 **模型调用**。

## 它们之间的依赖关系

依赖关系表示为 **`/skill` 风格的散文调用**（“运行 `/grilling` 技能”），而不是深度 `../other-skill/FILE.md` 交叉引用。共享参考文档存在于拥有它们的技能中；其他技能通过调用该技能而不是跨文件夹链接来获取该材料。

## 被动域工作与主动域工作

仅仅_阅读_`CONTEXT.md`词汇是一行散文指针，而不是`domain-modeling`技能。只有主动构建/锐化规则（挑战术语、边缘情况场景、编写 ADR、内联更新 `CONTEXT.md`）才是 `domain-modeling`。
