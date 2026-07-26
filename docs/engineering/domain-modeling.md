快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=domain-modeling
```

```bash
npx skills update domain-modeling
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/domain-modeling)

## 它的作用

`domain-modeling` 在设计时构建和强化项目的**通用语言** — 挑战模糊术语，对具体场景的关系进行压力测试，并在术语表和决策具体化时将其写下来。

这是**主动**纪律，而不是被动纪律。仅仅阅读 `CONTEXT.md` 来借用其词汇是任何技能都可以做到的单行习惯；这项技能适用于当你“改变”模型时——创造一个规范术语，发现代码和你刚才所说的之间的矛盾，记录一个难以逆转的决定。它使术语表保持干净：`CONTEXT.md` 是一个术语表，没有其他任何东西——没有实现细节，没有规范，没有便笺本。

## 何时伸手去拿它

输入 `/domain-modeling`，或者当任务合适时（当您确定术语、解决超载单词或记录架构决策时），代理会自动获取它。

当“词语”出现问题时，就可以采取行动：两个人通过“取消”来表达不同的意思，“帐户”正在做三项工作，或者设计对话一直困扰着一个从未被准确命名的概念。如果模块的*形状*是问题——接缝在哪里，接口有多深——请使用[codebase-design](https://aihero.dev/skills-codebase-design)。如果您希望在构建之前询问计划本身，请使用[烧烤](https://aihero.dev/skills-grilling)。

## 先决条件

该技能写入两个位置，都是惰性创建的——只有在有东西要记录的时候。已解析的术语进入根部的 `CONTEXT.md`（或者，在由 `CONTEXT-MAP.md` 标记的多上下文存储库中，进入每个上下文的 `CONTEXT.md`）。决策进入`docs/adr/`。没有什么需要预先存在；第一个解决的术语创建了术语表，第一个真正的权衡创建了 ADR。

## 术语表与 ADR

两个工件，两个不同的栏：

- **词汇表** (`CONTEXT.md`) 捕获语言。每当一个模糊的术语成为规范时，它都会被内联写下来——而不是批量——所以共享词汇与对话保持同步。它完全不涉及实现细节。
- **ADR** 捕捉到一个决定，并且门槛很高：仅当选择**难以逆转**、**在没有上下文的情况下令人惊讶**以及**真正权衡的结果**时才提供。错过三者中的任何一项，都没有ADR。这就是 `docs/adr/` 记录后续分叉而不是日记的原因。
让它点击的举动：当你陈述某件事如何工作时，该技能会交叉引用代码并浮出矛盾——“你的代码取消了整个订单，但你刚刚说部分取消是可能的——这是对的吗？”语言和代码被迫一致。

## 故意拉出来

`domain-modeling` 是用于构建项目通用语言的**单一事实来源**，将其拆分为其自己的模型调用技能，以便任何其他技能都可以使用它。 [grill-with-docs](https://aihero.dev/skills-grill-with-docs) 在烧烤会议运行时依靠它来记录条款和决定，[triage](https://aihero.dev/skills-triage) 使用它以项目自己的语言保存票据，而 [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 在它工作时伸手去拿它。

保持它的独立性意味着您还可以直接获取它 - 作为如何锐化模型的**参考** - 而无需承诺执行任何这些技能要求的步骤。语言存在于一个地方，所有需要它的东西都指向那里。

## 适合的地方

`domain-modeling` 是一个**随时可用的独立**，它以固定的步骤*在*其他技能下运行。它最近的邻居是 [codebase-design](https://aihero.dev/skills-codebase-design)，因为共享语言可以让你精确命名深层模块及其接缝；在下游，一个固定的术语表正是 [to-spec](https://aihero.dev/skills-to-spec) 综合成用项目自己的话编写的规范。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
