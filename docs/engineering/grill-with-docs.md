快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=grill-with-docs
```

```bash
npx skills update grill-with-docs
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/grill-with-docs)

## 它的作用

`grill-with-docs` 不断地采访您有关计划或设计的问题，一次一个问题，直到您和代理达成共识 - 并且它会在您采访时记下词汇和决定。

烧烤**留下纸迹**。一次简单的面试会让你的思维更加敏锐，但在面试结束时就会消失；这个术语在每个术语解析为 `CONTEXT.md` 术语表时就捕获它，并将艰难的单向决策记录为 ADR。这种一致性会在对话中持续存在，而不是只存在于你的脑海中。

## 何时伸手去拿它

您可以通过输入 `/grill-with-docs` 来调用它 - 代理不会自行获取它。

在变更一开始，当计划仍然模糊且领域语言尚未确定，并且您希望在任何代码存在之前对两者进行压力测试时，就应采取这种措施。如果您只想采访而不需要工件，请使用 [grilling](https://aihero.dev/skills-grilling);如果计划已经明确并且您只需要确定或记录术语，请使用[领域建模](https://aihero.dev/skills-domain-modeling)。如果变更太大而无法在一次会议中进行，并且其路线仍然模糊（一个绿地项目、一个巨大的功能构建），请从 [wayfinder](https://aihero.dev/skills-wayfinder) 开始向上游：它将工作绘制为决策图，然后在道路清晰后返回到此主要流程。

## 先决条件

这项技能是有状态的——它会在烧烤时写入您的存储库中。已解决的术语位于根部的 `CONTEXT.md` 词汇表中（如果 `CONTEXT-MAP.md` 标记多上下文存储库，则位于相关上下文的 `CONTEXT.md` 中），而真正难以逆转的决策则作为 ADR 位于 `docs/adr/` 下。两者都是惰性创建的——直到第一个术语或决策具体化之前什么都不存在——所以你不需要预先搭建任何东西，但你确实需要在安全的地方编写这些文件。

## 烧烤架

该引擎是一个**烧烤**：不间断地、一次一个问题地沿着决策树走下去，在继续之前解决决策之间的依赖关系，并为每个问题提供推荐答案。代码库可以回答的问题可以通过阅读代码库来回答，而不是通过询问您来回答。
是什么让这个变体成为自己的技能，答案就在哪里。随着烧烤的运行，模糊的语言会被锐化为规范术语并写入内联术语表中，而不是在最后进行批处理。术语表仍然是术语表：纯粹的词汇表，没有实现细节，没有规范。只有当决定难以逆转、在没有背景的情况下令人惊讶以及真正权衡的结果时，才会谨慎地提供 ADR。大多数会议都会产生更清晰的术语表，并且很少或没有 ADR，这就是预期的形状。

## 它的工作如果

- 它一次提出一个问题并等待，而不是丢弃一份调查问卷。
- 条款在解决后立即写入 `CONTEXT.md`，用您项目自己的话说。
- 它会尽可能地进入代码库来回答自己的问题。
- ADR 仍然很少见——你不会被要求对可逆的选择进行橡皮图章。

## 适合的地方

`grill-with-docs` 是主构建链的开始步骤：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review
```

在任何东西被写成规范之前，它是第一位的：它产生了共同的理解和固定的词汇，然后 [to-spec](https://aihero.dev/skills-to-spec) 将其合成为规范，而无需重新采访您。它的近邻是 [grilling](https://aihero.dev/skills-grilling)，即没有文档的相同采访，以及 [domain-modeling](https://aihero.dev/skills-domain-modeling)，它所推动的术语表和 ADR 规则。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
