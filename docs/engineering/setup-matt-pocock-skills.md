快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=setup-matt-pocock-skills
```

```bash
npx skills update setup-matt-pocock-skills
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/setup-matt-pocock-skills)

## 它的作用

`setup-matt-pocock-skills` 教一个存储库工程技能应如何在其中表现 - 问题存在于何处、分类标签的名称以及域文档所在的位置 - 并将这些答案记录为其他技能读取的 **config**。

它编写配置，但不会硬编码行为。工程链假设 `docs/agents/` 下存在三个文件；这项技能是生成它们的一次性引导程序，从您的实际存储库（`git remote`、现有标签、现有`CONTEXT.md`）中发现并与您确认而不是猜测。它是提示驱动的——探索、展示发现的内容、确认、然后写作——而不是一个确定性的支架。

## 何时伸手去拿它

您可以通过输入 `/setup-matt-pocock-skills` 来调用它 - 代理不会自行获取它。

在第一次使用任何其他工程技能之前，**每个存储库使用一次**。如果 [triage](https://aihero.dev/skills-triage)、[to-spec](https://aihero.dev/skills-to-spec) 或 [to-tickets](https://aihero.dev/skills-to-tickets) 开始猜测您的问题所在或应用不存在的标签，则它们尚未在此处设置。重新运行它只是为了切换问题跟踪器或重新开始 - 日常调整只是对 `docs/agents/*.md` 的编辑。

## 三个决定

它会引导每个人给出一个你可以用一句话接受的推荐答案，并跳过它已经可以推断出的任何内容——所以大多数运行都是几次快速确认：

- **问题跟踪器** — 跟踪工作的地方，因此 `triage`/`to-spec`/`to-tickets` 知道是否调用 `gh`、`glab`、在 `.scratch/` 下编写 markdown，或遵循您描述的工作流程。 GitHub、GitLab、本地 Markdown 或其他。 （它会推荐与您的 `git remote` 相匹配的选项。）
- **分类标签** — 仅询问是否安装了 `triage` 技能，然后：保留默认标签（`needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`、`wontfix`）？仅当您的跟踪器已使用其他名称时才说“不”，因此 `triage` 应用真实名称而不是创建重复名称。
- **域文档** — 假设单上下文（根部有一个 `CONTEXT.md` + `docs/adr/`），几乎适合每个存储库；当它发现 monorepo 信号时，它只会引发多上下文映射。

当安装了 `triage` 时，输出是 `docs/agents/` 下的一组文件 — `issue-tracker.md`、`domain.md` 和 `triage-labels.md` — 加上一个 `## Agent skills` 块，指向存储库已使用的 `CLAUDE.md` / `AGENTS.md` 中的它们。这些文件是工具包其余部分所依赖的共享基础。

## 它的工作如果
- `issue-tracker.md` 和 `domain.md` 位于 `docs/agents/` 下（安装 `triage` 时加上 `triage-labels.md`），并且 `## Agent skills` 部分出现在 `CLAUDE.md` 或 `AGENTS.md` 中。
- 它建议的跟踪器与您真实的 `git remote` 匹配，并且标签与您的存储库中已存在的字符串匹配。
- 之后，`triage` 和 `to-tickets` 在正确的地方使用正确的标签采取行动，而不是询问或猜测。

## 适合的地方

`setup-matt-pocock-skills` 是**运行一次的设置** - 整个工程集的基础，而不是重复的步骤。它的邻居是读取其所写内容的技能：[triage](https://aihero.dev/skills-triage)，因为它应用此处配置的标签词汇，以及 [to-spec](https://aihero.dev/skills-to-spec) / [to-tickets](https://aihero.dev/skills-to-tickets)，因为它们发布到此处配置的问题跟踪器。先运行它；下游的一切都假设它有。当您不确定哪种技能或流程适合时，[ask-matt](https://aihero.dev/skills-ask-matt) 会为您提供路线。
