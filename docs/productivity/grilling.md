快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=grilling
```

```bash
npx skills update grilling
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling)

## 它的作用

`grilling` 是一种无情的面试，在构建计划或设计之前对其进行压力测试。它沿着决策树一个分支一个分支地走下去，一次解决一个决策之间的依赖关系，直到您和代理达成相同的理解。

它**一次问一个问题**，然后在下一个问题之前等待你的答案——从来没有一个批量列表，这令人困惑。每个问题都有代理自己推荐的答案，代码库可以解决的任何问题都会由它探索而不是问你。在您确认已达成共识之前，它不会开始实施该计划。

## 何时伸手去拿它

输入 `/grilling`，或者当任务适合时代理会自动获取它 - 这是底层原语，而不是仅限用户的入口点。

当计划或设计仍然有弱点并且您希望它们在编写代码之前浮出水面时，就可以使用它。在实践中，您通常通过其两个包装器之一而不是通过名称来调用它：对于普通的烧烤会话，请使用 [grill-me](https://aihero.dev/skills-grill-me);要让会话同时编写 ADR 和术语表，请使用 [grill-with-docs](https://aihero.dev/skills-grill-with-docs)。

## 决策树

心智模型是一个**决策树**：每个计划都分支为决策，并且决策相互依赖。 `grilling` 一次沿着该树下降一个节点，因此早期答案可以重塑接下来出现的问题。这就是为什么这些问题单独出现并且按照依赖顺序出现的原因——大量平行的问题失去了使采访集中在共同理解上的结构。

## 故意拉出来

`grilling` 是面试技术的**单一事实来源**，被分解为模型调用的**原始**，因此每一项需要面试的技能都可以达到它，而不是重新发明一项。 [grill-me](https://aihero.dev/skills-grill-me) 和 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 是其两个用户调用的前门，但 [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 和 [triage](https://aihero.dev/skills-triage) 也依靠它来对自己的决定进行压力测试。

将这项技术保留在一个地方意味着当您只想接受采访时也可以直接使用它，而无需在其包装之上添加 ADR 编写或票据塑造。

## 适合的地方
`grilling` 是主构建链下的采访 **原始**： [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 在 [to-spec](https://aihero.dev/skills-to-spec) 编写规范之前运行它以锐化上下文。当您不确定哪个入口点合适时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您导航。
