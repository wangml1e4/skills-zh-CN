快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=resolving-merge-conflicts
```

```bash
npx skills update resolving-merge-conflicts
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/resolving-merge-conflicts)

## 它的作用

`resolving-merge-conflicts` 逐一处理正在进行的 git merge 或 rebase 冲突，并完成操作 — 解决、检查和提交。

它通过**意图**来解决，而不是通过文本。在接触一个大块之前，它会追溯到其**主要来源**——提交消息、PR、原始问题——以了解为什么要进行更改，然后保留两个意图兼容的地方。它从不发明新的行为来掩盖冲突，也从不达到 `--abort`：合并总是完成。

## 何时伸手去拿它

输入 `/resolving-merge-conflicts`，或者当任务合适时代理会自动伸手去拿它。

当您处于合并或变基中期并且 git 因无法自行解决的冲突而停止时，请达到此目的。这是为了解决您面前的冲突，而不是为了计划合并或调试随后发生的冲突行为。如果合并已完成，但由于您看不到的原因而出现某些问题，请改用 [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)。

## 按意图解决

冲突中的陷阱是将其视为文本问题 - 选择“我们的”或“他们的”以使标记消失。该技能将其视为**意图**问题。帅哥的每一面之所以存在，是因为有人想要某样东西；决议必须尽可能满足双方的需求，如果它们确实不兼容，则选择与合并既定目标相匹配的方案，并大声记下权衡取舍。

这就是为什么主要来源很重要。您无法保留未读过的意图，因此工作从历史记录（提交、PR、票证）开始，而不是从差异开始。

## 它的工作如果

- 每个下定决心的大块头都会保留双方的行为，或者在无法做到的地方列出权衡。
- 没有出现任何一个分支上都没有的新行为。
- 在提交之前找到项目自己的检查（类型检查、测试、格式）并以绿色运行。
- 合并或变基一直进行到完成的提交，永远不会中止。

## 适合的地方

一个随时可用的独立系统：您在合并或变基停止时调用它，它会返回给您一个干净的、已提交的树。它的自然邻居是 [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs)，因为干净地解决但随后行为不当的合并是一个诊断问题，而不是冲突问题。当您不确定哪种技能适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会引导您。
