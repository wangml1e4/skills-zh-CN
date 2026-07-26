快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=ask-matt
```

```bash
npx skills update ask-matt
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/ask-matt)

## 它的作用

`ask-matt` 是此存储库中技能的路由器。您描述了您所处的情况；它告诉您适合哪种技能或流程以及运行它们的顺序。

它**本身不工作**。它不会烧烤、编写规范或修复任何东西——它只是确定方向。它的存在首先是为了**用户调用的**技能：没有任何东西会为你触发这些技能，所以*你*必须记住它们的存在，并且 `ask-matt` 是你将其卸载到的内存。它还指出了您需要通过名称获取的模型调用技能 — `/tdd`、`/diagnosing-bugs`、`/prototype`、`/code-review` 以及两个词汇参考 `/domain-modeling` 和 `/codebase-design`。它回答“哪一个、何时”，然后将您交给实际完成工作的技能。

## 何时伸手去拿它

您可以通过输入 `/ask-matt` 来调用它 - 代理不会自行获取它。

每当您不确定某个情况需要哪种技能或流程时，就可以使用它：您有一个想法但不知道从哪里开始，一堆错误报告但不知道它们是否适用于 `/triage`，或者两种看起来可以互换的技能但您无法区分它们。如果您已经知道所需的技能，请跳过路由器并直接调用它。

## 流动，而不仅仅是技能

`ask-matt` 让你思考的想法是**流程**——一条“通过”技能的路径，而不是单一的路径。大多数工作沿着一个**主流**运行（想法→交付：烧烤→规范→票据→实施→审查），两个**入口**合并到它上面（用于传入错误和请求的分类通道；产生想法的代码库健康通道），其他一切都是你自己达到的**独立**。提出问题，您就会进入正确的流程、正确的步骤，而不仅仅是获得一个工具。

## 适合的地方

`ask-matt` 是**路由器** — 位于整个集合之上的独立地图。它是每个其他文档页面链接回的节点，如 [ask-matt](https://aihero.dev/skills-ask-matt)，因此它永远不会位于链中；它指向*每个链。从这里开始，您通常会到达 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)（主流流程的头部），或 [triage](https://aihero.dev/skills-triage)（您未创建的工作的入口）。即使路由器自己的图片已经过时，其 [Source](https://github.com/mattpocock/skills/tree/main/skills/engineering/ask-matt) 就是记录的地图。
