快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=implement
```

```bash
npx skills update implement
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement)

## 它的作用

`implement` 构建规范或一组票据中描述的工作 - 通过测试驱动开发、类型检查和完整的测试套件来驱动它，然后移交审查并提交到当前分支。

它**不**决定构建什么。规格已经确定，接缝也已经商定； `implement` 执行该计划而不是重新启动它。是双手，而不是头脑——思维发生在上游。

## 何时伸手去拿它

您可以通过输入 `/implement` 来调用它 - 代理不会自行获取它。

一旦工作被写成规范或分成票据，您就可以将其转换为代码。如果规范尚不存在，请先编写它 - 为此，请使用 [to-spec](https://aihero.dev/skills-to-spec) 或 [to-tickets](https://aihero.dev/skills-to-tickets) 将规范分解为票据。如果您只想在没有完整规范的情况下构建测试优先的东西，请直接转到 [tdd](https://aihero.dev/skills-tdd)。

## 预先约定的接缝

`implement` 依赖的理念是 **seam**：在编写任何代码之前选定、功能在其上接受测试的稳定接口。它不会在构建过程中临时发明接缝；而是使用已经选定的接缝（在 [to-spec](https://aihero.dev/skills-to-spec) 期间），并通过 [tdd](https://aihero.dev/skills-tdd) 对它们编写测试。在预先约定的接缝处工作能保持实现的可靠性：测试面向持久的目标，所以下层代码可以变化而无需改动测试。

围绕该核心，它保持循环紧密——经常进行类型检查，运行单个测试文件，最后运行整个套件一次——然后以审查通过和提交到当前分支结束。

## 适合的地方

`implement` 是主链末端附近的构建步骤，就在审查之前：

```txt
grill-with-docs → to-spec → to-tickets → implement → code-review
```

在工作被指定和排序之后再去获取它，而不是之前。它的关键邻居是 [to-tickets](https://aihero.dev/skills-to-tickets) 和 [tdd](https://aihero.dev/skills-tdd)，它生成票证（每个票证都声明了它的阻塞边缘），它在运行自己的 [code-review](https://aihero.dev/skills-code-review) 通过和提交之前在内部驱动在每个接缝处编写测试。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
