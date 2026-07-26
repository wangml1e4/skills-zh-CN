快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=to-spec
```

```bash
npx skills update to-spec
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-spec)

## 它的作用

`to-spec` 将当前对话和您对代码库的理解转化为规范（您可能知道此文档为 PRD），然后将其发布到您的问题跟踪器。

它**不会**再次采访您。当你伸手去拿它的时候，对齐工作就已经完成了——`to-spec`综合了已知的东西，而不是提出新一轮的问题。

## 何时伸手去拿它

您可以通过输入 `/to-spec` 来调用它 - 代理不会自行获取它。

一旦变更已经讨论完毕并且领域语言已经确定，您就希望在编写任何代码之前写下共同的理解。如果你*还没有*对齐，请先烧烤 - 为此，请使用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)。要将完成的规范拆分为门票，请使用 [to-tickets](https://aihero.dev/skills-to-tickets)。

## 先决条件

`to-spec` 发布到您的问题跟踪器中，因此 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills) 必须首先为此存储库配置跟踪器和分类标签。它本身应用 `ready-for-agent` 标签 - 不需要单独的分类过程。

## 规范包括什么

- **问题陈述** - 用项目自己的词汇来说明什么是损坏或缺失的，以及为什么值得解决。
- **解决方案** — 在任何实施细节之前的高级别修复的形式。
- **用户故事** — 变更必须支持的具体行为的广泛编号列表，每个行为都可以独立检查。
- **实施决策** - 在对话期间已经确定的选择，因此以后不会重新提出。
- **测试决策** — 将测试功能的接缝，以及“完成”的样子。
- **超出范围的项目** — 此更改故意*不*涵盖的内容，以保持票证的范围。
- **进一步说明** - 任何其他值得继续推进但不适合上述部分的内容。

## 深层模块

在编写规范之前，`to-spec` 勾勒出将测试该功能的**接缝**，并寻找**深层模块**机会 - 隐藏在小型、稳定的界面后面的大量功能。与新的接缝相比，它更喜欢现有的接缝，并且尽可能选择最高的接缝，理想情况下整个更改中只有一个接缝。

这对于代理开发很重要：良好的界面为测试提供了持久的目标，因此下面的代码可以在测试不移动的情况下进行更改。

## 它的工作如果

- 它开始编写规范，而不是问您新一轮的问题。
- 它会在写作前与您检查接缝，并提出尽可能少的建议。
- 规范返回到您项目的领域词汇中，而不是通用样板。

## 适合的地方

`to-spec` 是主构建链中的一个步骤：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review
```

在计划和领域语言确定之后、将工作拆分为实现票据之前使用它。它的关键相邻技能是 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，它打磨上下文，使规范更精确；以及 [to-tickets](https://aihero.dev/skills-to-tickets)，它将规范转换为一组供 [implement](https://aihero.dev/skills-implement) 构建的票据。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
