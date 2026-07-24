# 问题跟踪器：GitHub

此存储库的问题和 PRD 作为 GitHub 问题存在。使用 `gh` CLI 进行所有操作。

## 惯例

- **创建问题**：`gh issue create --title "..." --body "..."`。对多行体使用定界符。
- **阅读一期**：`gh issue view <number> --comments`，过滤 `jq` 的评论并获取标签。
- **列出问题**：`gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` 以及适当的 `--label` 和 `--state` 过滤器。
- **对问题发表评论**：`gh issue comment <number> --body "..."`
- **应用/删除标签**：`gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **关闭**：`gh issue close <number> --comment "..."`

从 `git remote -v` 推断存储库 - `gh` 在克隆内运行时会自动执行此操作。

## 将请求作为分类表面

**PR 作为请求表面：否。** _（如果此存储库将外部 PR 视为功能请求，则设置为 `yes`；`/triage` 读取此标志。）_

当设置为 `yes` 时，PR 会使用与问题相同的标签和状态，并使用 `gh pr` 等效项：

- **阅读 PR**：`gh pr view <number> --comments` 和 `gh pr diff <number>` 的差异。
- **列出外部 PR 以进行分类**：`gh pr list --state open --json number,title,body,labels,author,authorAssociation,comments`，然后仅保留 `CONTRIBUTOR`、`FIRST_TIME_CONTRIBUTOR` 或 `NONE` 中的 `authorAssociation`（删除 `OWNER`/`MEMBER`/`COLLABORATOR`）。
- **评论/标签/关闭**：`gh pr comment`、`gh pr edit --add-label`/`--remove-label`、`gh pr close`。

GitHub 在问题和 PR 之间共享一个数字空间，因此裸露的 `#42` 可能是其中之一 - 使用 `gh pr view 42` 解析并回退到 `gh issue view 42`。

## 当技能说“发布到问题跟踪器”时

创建 GitHub 问题。

## 当技能说“获取相关票证”时

运行`gh issue view <number> --comments`。

## 寻路操作

`/wayfinder` 使用。 **地图**是单个问题，其中**子**问题作为票证。

- **地图**：标记为 `wayfinder:map` 的单个问题，包含注释/到目前为止的决定/雾正文。 `gh issue create --label wayfinder:map`。
- **子票证**：作为 GitHub 子问题链接到地图的问题（子问题端点上的 `gh api`）。如果未启用子问题，请将子问题添加到地图主体中的任务列表中，并将 `Part of #<map>` 放在子主体的顶部。标签：`wayfinder:<type>`（`research`/`prototype`/`grilling`/`task`）。一旦领取，罚单将分配给驾驶开发人员。
- **阻止**：GitHub 的 **本机问题依赖项** — 规范的、UI 可见的表示。添加带有 `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>` 的边，其中 `<blocker-db-id>` 是阻止者的数字**数据库 ID**（`gh api repos/<owner>/<repo>/issues/<n> --jq .id`，而不是 `#number` 或 `node_id`）。 GitHub 报告 `issue_dependencies_summary.blocked_by`（仅打开拦截器 - 实时门）。如果依赖项不可用，请退回到子正文顶部的 `Blocked by: #<n>, #<n>` 行。当每个阻塞器都关闭时，票证就会被解除阻塞。
- **前沿查询**：列出地图的开放子项（`gh issue list --state open`，范围为地图的子问题/任务列表），删除任何具有开放阻止者（`issue_dependencies_summary.blocked_by > 0`，或 `Blocked by` 行中的开放问题）或受让人的内容；地图顺序第一者获胜。
- **声明**：`gh issue edit <n> --add-assignee @me` — 会话的第一次写入。
- **解决**：`gh issue comment <n> --body "<answer>"`，然后 `gh issue close <n>`，然后将上下文指针（要点 + 链接）附加到地图的到目前为止的决策。
