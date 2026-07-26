快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=code-review
```

```bash
npx skills update code-review
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/code-review)

## 它的作用

`code-review` 沿着两个单独的轴回顾 `HEAD` 和您提供的固定点（提交、分支、标签或合并基础）之间的差异：**标准**（代码是否遵循此存储库的记录约定？）和**规范**（它是否实现了原始问题或规范的要求？）。它将每个轴作为其自己的并行子代理运行并并排报告它们。它永远不会合并或重新排列两组发现——将它们分开才是重点，因为更改可能会通过一个轴而使另一个轴失败，而单一的混合结论会让一个轴掩盖另一个轴。

## 何时伸手去拿它

输入 `/code-review`，或者当您要求审查分支、PR、正在进行的更改或“自 X”以来的任何内容时，代理会自动获取它。

当与已知的优点存在差异来判断时，并且您想要两个问题 - *它构建正确吗？*和*它是正确的吗？* - 独立回答时，请达到此目的。它在构建循环结束时运行；要实际编写代码测试优先，请使用 [tdd](https://aihero.dev/skills-tdd)，要将整个规范构建到代码中，请使用 [implement](https://aihero.dev/skills-implement)，它在提交之前运行自己的 `/code-review` 传递。

## 先决条件

**Spec** 轴需要在某个地方找到原始规范 - 提交消息中的问题引用、传入的路径或 `docs/`/`specs/` 下的规范。该问题跟踪器接线来自 [setup-matt-pocock-skills](https://aihero.dev/skills-setup-matt-pocock-skills);如果没有规格，规格轴就会简单地跳过并这样说。 **标准** 轴不需要任何设置 - 它始终带有内置的 Fowler 气味基线，即使在没有记录任何约定的存储库中也是如此。

## 两个轴，从未合并

定义思想是**两个轴**。 **标准**询问差异是否符合此存储库编写代码的方式 - 它的 `CODING_STANDARDS.md` 或 `CONTRIBUTING.md`，加上 ~12 Fowler 代码味道的固定基线（神秘的名称、重复的代码、功能嫉妒、数据块……）。有两条规则可以保证基线的安全：记录在案的回购标准始终会覆盖它，并且每种气味都是一种判断，而不是严重违规。 **规范**提出了正交问题——代码是否按照问题或规范实际要求的那样进行操作，而没有遗漏需求或在范围蔓延中走私？
它们作为并行子代理运行，因此不会污染对方的上下文，最终报告将它们呈现在单独的 `## Standards` 和 `## Spec` 标题下，并附有每轴摘要。跨轴故意不存在单一赢家。

## 它的工作如果

- 它首先固定并确认固定点（`git rev-parse`），在错误的参考或空差异上快速失败，而不是在子代理内部。
- 标准和规范调查结果分为两个不同的块，每个块都引用其来源——一个是回购标准或基线气味，另一个是引用的规范行。
- 当找不到规范时，规范轴报告“无可用规范”，而不是发明需求。

## 适合的地方

`code-review` 是主构建链尾部的审查步骤：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review
```

它最近的邻居是 [implement](https://aihero.dev/skills-implement)，它驱动构建并在提交之前将其称为自己的审核通过；上游，它检查的规范是由 [to-spec](https://aihero.dev/skills-to-spec) 和 [to-tickets](https://aihero.dev/skills-to-tickets) 生成的。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
