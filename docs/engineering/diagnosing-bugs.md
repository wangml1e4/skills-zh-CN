快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=diagnosing-bugs
```

```bash
npx skills update diagnosing-bugs
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs)

## 它的作用

`diagnosing-bugs` 针对硬错误和性能回归运行严格的诊断循环 — 构建重现、最小化重现、对假设进行排名、进行检测，然后通过回归测试进行修复。

在你有一个**紧密的反馈循环**之前，它拒绝做出假设——一个可运行的命令已经在*这个*错误上变成红色。在该命令存在之前阅读代码来构建理论正是该技能可以防止的失败。没有红色能力的循环，没有诊断。

## 何时伸手去拿它

输入 `/diagnosing-bugs`，或者当任务合适时，代理会自动获取它 - 它会在“诊断”/“调试此”时触发，或者当您报告某些东西损坏、抛出、失败或缓慢时触发。

在困难的地方抓住它：第一眼看到的错误、间歇性的薄片、在两个已知良好状态之间悄悄出现的回归。为了快速检查设计问题而不是追踪缺陷，请使用 [prototype](https://aihero.dev/skills-prototype) 代替。

## 紧密循环是技巧

一旦获得信号，其他一切——二分、假设检验、仪器仪表——都是机械的。因此，该技能在第一阶段花费了不成比例的精力：构建一个通过/失败命令来驱动实际的错误代码路径并断言用户的确切症状，然后**收紧**它直到它快速、确定且可代理运行。 30 秒的片状循环也好不了多少。 2 秒的确定性是一种调试超能力。

它为您提供了构建该循环的一系列方法 - 失败测试、curl 脚本、CLI diff、无头浏览器、重放跟踪、一次性 bash 工具、模糊循环、`git bisect run`、差异运行 - 以及仅作为最后手段的人机循环 bash 脚本。对于非确定性错误，目标不是干净的重现，而是**更高的重现率**：循环触发器、并行化、增加压力，直到薄片可调试。

## 它的工作如果

- 它*在*理论化之前构建并运行重现命令 - 并粘贴调用及其红色输出。
- 循环断言您实际报告的症状，而不是附近的故障。
- 在测试任何假设之前，假设会以可证伪的排名列表的形式呈现给您。
- 调试检测被标记为 (`[DEBUG-...]`) 并在声明完成之前被 grep 掉。

## 适合的地方
`diagnosing-bugs` 是一个随时可用的独立软件——一旦有东西坏了你就投入其中，一旦修复及其回归测试就退出。当真正的发现是没有好的接缝来锁定 bug 时，它的事后分析将交给 [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture) ——代码，而不是 bug，才是问题所在。当您不确定哪种技能适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会引导您。
