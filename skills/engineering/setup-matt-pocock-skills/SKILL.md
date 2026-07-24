---
name: setup-matt-pocock-skills
description: 配置此存储库以获取工程技能 - 设置其问题跟踪器、分类标签词汇和域文档布局。在首次使用其他工程技能之前运行一次。
disable-model-invocation: true
---
# 设置 Matt Pocock 的技能

搭建工程技能假设的每个存储库的配置：

- **问题跟踪器** — 问题所在（默认为 GitHub；也支持开箱即用的本地 Markdown）
- **分类标签** — 用于五个规范分类角色的字符串
- **域文档** — `CONTEXT.md` 和 ADR 所在的位置，以及阅读它们的消费者规则

这是一种提示驱动的技能，而不是确定性的脚本。探索，展示您发现的内容，与用户确认，然后编写。

## 流程

### 1. 探索

查看当前的存储库以了解其起始状态。阅读存在的一切；不要假设：

- `git remote -v` 和 `.git/config` — 这是 GitHub 存储库吗？哪一个？
- 存储库根目录中的 `AGENTS.md` 和 `CLAUDE.md` — 是否存在？其中是否已经有 `## Agent skills` 部分？
- `CONTEXT.md` 和 `CONTEXT-MAP.md` 位于存储库根目录
- `docs/adr/` 和任何 `src/*/docs/adr/` 目录
- `docs/agents/` — 该技能之前的输出是否已经存在？
- `.scratch/` — 表明本地 Markdown 问题跟踪器约定已在使用中
- 是否安装了`triage`技能？ （一个 `triage` 技能文件夹与此文件夹一起，或者您的可用技能中的 `triage`。）这决定了 B 部分是否运行。
- Monorepo 信号 — `pnpm-workspace.yaml`、`package.json` 中的 `workspaces` 字段或具有自己的 `src/` 的已填充 `packages/*`。仅存在于真正大型的多包存储库中；它们的缺席意味着单一上下文，这几乎是每个存储库。

### 2. 展示调查结果并提问

总结一下现有的和缺失的。然后按顺序阅读各个部分——一个部分，一个答案，然后是下一个。

每个部分都以推荐答案开头，以便用户可以简单地接受它。仅当选择确实有分支时才给出一行解释；当探索已经解决时，完全跳过该部分（未安装 `triage` 时，部分 B；当没有 monorepo 时，部分 C）。

**A 部分 — 问题跟踪器。**

> 解释器：“问题跟踪器”是此存储库的问题所在。 `to-tickets`、`triage`、`to-spec` 和 `qa` 等技能对其进行读取和写入 - 他们需要知道是否调用 `gh issue create`、在 `.scratch/` 下写入 markdown 文件，或者遵循您描述的其他一些工作流程。选择您实际跟踪此存储库工作的位置。

默认姿势：这些技能是为 GitHub 设计的。如果 `git remote` 指向 GitHub，建议这样做。如果 `git remote` 指向 GitLab（`gitlab.com` 或自托管主机），建议使用 GitLab。否则（或者如果用户愿意），提供：

- **GitHub** — 问题存在于存储库的 GitHub 问题中（使用 `gh` CLI）
- **GitLab** — 问题位于存储库的 GitLab 问题中（使用 [`glab`](https://gitlab.com/gitlab-org/cli) CLI）
- **本地降价** - 在此存储库中 `.scratch/<feature>/` 下以文件形式发布问题（适用于单独项目或没有远程的存储库）
- **其他**（Jira、Linear 等）— 要求用户在一个段落中描述工作流程；该技能会将其记录为自由散文

将选择记录在 `docs/agents/issue-tracker.md` 中。 GitHub 和 GitLab 模板带有“PR 作为请求面”标志，默认**关闭** - 将其关闭并且不要提升它；想要将外部 PR 添加到分类队列中的用户可以稍后翻转文件中的标志。

**B 部分 — 分类标签词汇。** 如果未安装 `triage` 技能，请完全跳过本部分（探索告诉您） — 已安装的技能不需要标签。

如果已安装，请准确询问一个问题：

> 您想保留默认分类标签吗？ （推荐：**是**）

默认值是五个规范角色，每个标签字符串等于其名称：`needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`、`wontfix`。在**是**上，按原样编写。仅当用户拒绝时（通常是因为他们的跟踪器已经使用其他名称（例如，`bug:triage` 表示 `needs-triage`）），才会收集覆盖，以便 `triage` 应用现有标签而不是创建重复项。

**C 部分 — 域文档。** 默认为 **单上下文** — 存储库根目录下的一个 `CONTEXT.md` + `docs/adr/`。这几乎适合每个仓库；不问就写。

仅当探索发现 monorepo 信号时才提供 **多上下文** — 根 `CONTEXT-MAP.md` 指向每个上下文 `CONTEXT.md` 文件。然后确认他们想要哪种布局。

### 3.确认并编辑

向用户显示草稿：

- 添加到正在编辑的 `CLAUDE.md` / `AGENTS.md` 中的 `## Agent skills` 块（有关选择规则，请参阅步骤 4）
- `docs/agents/issue-tracker.md`、`docs/agents/domain.md` 和 `docs/agents/triage-labels.md` 的内容（最后仅当安装 `triage` 时）

让他们在写作之前进行编辑。

### 4. 写

**选择要编辑的文件：**

- 如果 `CLAUDE.md` 存在，则编辑它。
- 否则如果 `AGENTS.md` 存在，则编辑它。
- 如果两者都不存在，请询问用户要创建哪一个 — 不要替他们选择。

当 `CLAUDE.md` 已经存在时，切勿创建 `AGENTS.md`（反之亦然）——始终编辑已经存在的那个文件。

如果所选文件中已存在 `## Agent skills` 块，请就地更新其内容，而不是附加重复项。不要覆盖用户对周围部分的编辑。

区块：

```markdown
## 智能体技能

### 问题跟踪器

[问题记录位置的一行说明]。参见 `docs/agents/issue-tracker.md`。

### 分类标签

[标签词汇的一行说明]。参见 `docs/agents/triage-labels.md`。

### 领域文档

[布局的一行说明：`single-context` 或 `multi-context`]。参见 `docs/agents/domain.md`。
```

仅当安装了 `triage` 且运行了 B 部分时，才包含 `### Triage labels` 子块并写入 `docs/agents/triage-labels.md`。如果不是，则两者都被省略。
然后使用此技能文件夹中的种子模板作为起点编写文档文件：

- [issue-tracker-github.md](./issue-tracker-github.md) — GitHub 问题跟踪器
- [issue-tracker-gitlab.md](./issue-tracker-gitlab.md) — GitLab 问题跟踪器
- [issue-tracker-local.md](./issue-tracker-local.md) — 本地 markdown 问题跟踪器
- [triage-labels.md](./triage-labels.md) — 标签映射（仅当安装了 `triage` 时）
- [domain.md](./domain.md) — 域文档消费者规则 + 布局

对于“其他”问题跟踪器，请使用用户的描述从头开始编写 `docs/agents/issue-tracker.md`。

### 5.完成

告诉用户设置已完成，并且现在将从这些文件中读取哪些工程技能。提及他们可以稍后直接编辑 `docs/agents/*.md` - 仅当他们想要切换问题跟踪器或从头开始时才需要重新运行此技能。
