快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=grill-me
```

```bash
npx skills update grill-me
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me)

## 它的作用

`grill-me` 对计划或设计进行不间断的采访，遍历决策树的每个分支，直到您和代理达成**共同的理解**。

它**一次提出一个问题**并等待。它永远不会向你抛出一堆问题——这令人困惑——而且如果可以通过阅读代码库来回答问题，它就会去阅读而不是询问。每个问题都带有代理自己推荐的答案，因此您是对建议做出反应，而不是盯着空白提示。

## 何时伸手去拿它

您可以通过输入 `/grill-me` 来调用它 - 代理不会自行获取它。

在开始构建之前，当一个计划感觉大致正确，但你可以感觉到隐藏在其中的未解决的决定时，就需要找到它——此时你希望找到弱点并迫使其公开。如果您希望同样的询问也留下 ADR 的书面记录和术语表，请改用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)。如果工作量太大而无法在一次会议中完成，并且实现目标的路线仍然模糊（一个未开发的项目，一个巨大的功能构建），请使用 [wayfinder](https://aihero.dev/skills-wayfinder) 进一步上游，它首先将其绘制为决策图，然后合并回此流程。

## 决策树

会议将计划视为决策树，逐一解决它们之间的依赖关系——父级决策在悬挂它的选择之前解决。关键不是要迅速达成协议；而是要达成一致。它是为了使每个隐式调用都显式化，因此没有什么重要的事情会被默默地假设。你从另一边出来，带着一个计划，其所有分支都已被访问过。

`grill-me` 是**无状态**：它不写入任何内容，也不会留下任何工作空间。它可以在任何地方运行，唯一的工件是对话本身的加深理解。这是与 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 的故意对比，后者捕捉了与持久 ADR 和术语表相同的采访内容。

## 适合的地方
`grill-me` 是一个随时可用的独立工具——每当计划需要强化时就运行预构建压力测试。它是 [grilling](https://aihero.dev/skills-grilling) 原语的无状态、用户调用的前门；它最近的邻居是 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)，它是有状态的兄弟，运行相同的采访，但另外将决策记录为 ADR 和术语表。如果结果是您想要写下来的规范，请交给 [to-spec](https://aihero.dev/skills-to-spec)，它会将既定的理解综合到规范中，而无需重新采访您。当您不确定哪个流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
