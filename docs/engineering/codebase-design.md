快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=codebase-design
```

```bash
npx skills update codebase-design
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/codebase-design)

## 它的作用

`codebase-design` 为您提供了用于设计**深层模块**的共享、精确的词汇——隐藏在小界面后面的大量行为，放置在干净的接缝处，可通过该界面进行测试。

它是一种**语言，而不是过程**。它不会重组您的代码或为您提供重构计划 - 它会修复单词（模块、接口、深度、接缝、适配器、杠杆、局部性），以便每次设计对话和涉及设计的其他技能都以相同的方式表达。一致的语言才是重点； “组件”、“服务”、“API”和“边界”被故意禁止，因为它们模糊了重要的区别。

## 何时伸手去拿它

输入 `/codebase-design`，或者当任务合适时，代理会自动伸手去拿它。

当您设计或改进模块的界面、寻找深化机会、决定接缝位置或使代码更易于测试和人工智能导航时，请使用它。其他技能在需要深层模块词汇时就会介入。如果您想强化项目的*域*术语而不是其模块设计，请使用 [domain-modeling](https://aihero.dev/skills-domain-modeling) 代替；要运行整个架构并传递现有代码库，请使用 [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture)。

## 深而不浅

当大量行为位于一个小接口后面时，模块是**深**；当接口几乎与实现一样复杂时，模块是**浅**。深度以**杠杆**来衡量——调用者（或测试）可以对他们必须学习的每个界面单元进行多少练习。至关重要的是，深度是*接口*的属性，而不是实现：深层模块可以在内部由小的、可交换的部分组成，而这些部分永远不会向调用者显现。

两项检查完成了大部分工作。 **删除测试**：想象一下删除模块——如果复杂性消失，那么它就是一个传递；如果它再次出现在 N 个调用者中，那么它就赚到了钱。 **一个适配器意味着一条假设的接缝；两个适配器意味着一个真正的适配器**——在实际发生变化之前不要剪掉接缝。

## 该界面为测试面
调用者和测试跨越相同的接缝，因此放置得当的界面为测试提供了持久的目标，同时下面的代码可以自由移动。这就是为什么词汇坚持在重载的“边界”上使用**接缝**（羽毛术语——无需编辑就可以改变行为的地方），以及为什么这里的“接口”意味着*调用者必须知道的每一个事实*：签名，是的，但也包括不变量、排序、错误模式和性能——而不仅仅是类型级别的表面。

## 故意拉出来

`codebase-design` 是深度模块词汇表的**单一事实来源**，它被拆分为它自己的模型调用技能，因此任何东西都可以到达它。其他技能指出它而不是重述这些词：[tdd](https://aihero.dev/skills-tdd) 在编写测试之前借用它来放置接缝，[improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) 在重组现有代码时依赖它，而 [to-spec](https://aihero.dev/skills-to-spec) 在编写规范之前勾画接缝并深化机会时会说它。

保持它独立的一点是，您也可以单独使用它——作为如何考虑模块设计的**参考**——而不会触发任何这些技能要求的更大流程。在一个地方修改一次单词，然后每次设计对话都会继承它们。

## 适合的地方

`codebase-design` 是一个**随时可用的独立** - 工程技能下的共享词汇层。它最接近的邻居是 [domain-modeling](https://aihero.dev/skills-domain-modeling)，问题域的并行词汇技能而不是模块结构。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
