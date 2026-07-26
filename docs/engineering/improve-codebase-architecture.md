快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=improve-codebase-architecture
```

```bash
npx skills update improve-codebase-architecture
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture)

## 它的作用

`improve-codebase-architecture` 扫描代码库以寻找**深化的机会**——浅层模块（几乎与它隐藏的东西一样复杂的界面）可以变成深层模块的地方——将它们呈现为一个独立的可视化 HTML 报告，然后浏览您选择的任何一个。

它**不会**为您提供一份简单的重构列表。每个候选人都必须通过**删除测试**——删除这个模块是否会“集中”较小界面背后的复杂性，或者只是移动它？只有“集中”案例才能获得一张卡片。该过滤器阻止报告成为通用的清理建议。

除非您将其指向特定区域，否则它还会将自身范围限定为开发实际落地的地方 - 阅读最近的提交会偏向于您仍在更改的代码。深化模块的好处是使未来的更改变得更容易，因此它对最近更改的存储库部分给予了额外的重视。

## 何时伸手去拿它

您可以通过输入 `/improve-codebase-architecture` 来调用它 - 代理不会自行获取它。

将其作为定期健康检查：每隔几天，或者每当代码库开始感觉需要在小模块之间进行太多切换才能理解一个概念时。它读取现有架构并提出在何处深化它的建议。如果您已经知道要重新设计的模块，并且只需要词汇来思考它，请使用 [codebase-design](https://aihero.dev/skills-codebase-design) 代替 - 这项技能是寻找候选人的调查；那一个是设计台。

## 深化机会

整个技能取决于一个想法：**深度**。深层模块在小而稳定的界面后面隐藏了很多功能；浅层的泄漏其实现的接口几乎与其下面的代码一样宽。该报告寻找浅薄之处——仅为了可测试性而提取的纯函数，而真正的错误隐藏在它们的调用方式中（没有**局部性**），在**接缝**中泄漏的模块，不打开五个文件就无法理解的概念——并提出了修复它的深化。

它使用共享设计词汇（**模块**、**接口**、**深度**、**接缝**、**适配器**、**杠杆**、**局部性**）以及来自`CONTEXT.md`的项目自己的领域语言进行表述，因此候选者读作“加深订单接收模块”，而不是“重构 FooBarHandler”。

## 报告，然后是烧烤
输出是一个写入操作系统临时目录的浏览器就绪 HTML 文件 - 存储库中没有任何内容。每个候选者都是一张卡片，其中包含所涉及的文件、摩擦、简单的英语解决方案、位置和杠杆方面的好处、前后图以及 `Strong` / `Worth exploring` / `Speculative` 徽章。它以它首先要解决的问题结束。

然后它停下来询问你想探索哪一个。选择一个，它就会对该设计运行[烧烤](https://aihero.dev/skills-grilling)循环——约束、接缝后面的内容、哪些测试能够生存——随着决策的具体化，更新内联的领域模型。

## 适合的地方

`improve-codebase-architecture` 是**定期维护** - 每隔几天运行一次，而不是作为链条中的一个步骤。它的邻居是 [codebase-design](https://aihero.dev/skills-codebase-design)，它拥有每个候选人编写的深度和接缝词汇表；[grilling](https://aihero.dev/skills-grilling)，一旦你选择了候选人，它就会遍历决策树；以及 [domain-modeling](https://aihero.dev/skills-domain-modeling)，它在重新设计完成后保持 `CONTEXT.md` 和 ADR 最新。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
