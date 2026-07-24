# 问题跟踪器：GitLab

此存储库的问题和 PRD 作为 GitLab 问题存在。使用 [`glab`](https://gitlab.com/gitlab-org/cli) CLI 执行所有操作。

## 惯例

- **创建问题**：`glab issue create --title "..." --description "..."`。使用heredoc进行多行描述。通过 `--description -` 打开编辑器。
- **阅读一期**：`glab issue view <number> --comments`。使用 `-F json` 进行机器可读输出。
- **列出问题**：`glab issue list -F json` 以及适当的 `--label` 过滤器。
- **对问题发表评论**：`glab issue note <number> --message "..."`。 GitLab 将注释称为“注释”。
- **应用/删除标签**：`glab issue update <number> --label "..."` / `--unlabel "..."`。多个标签可以用逗号分隔或通过重复标志来分隔。
- **关闭**：`glab issue close <number>`。 `glab issue close`不接受结束评论，所以先用`glab issue note <number> --message "..."`发布解释，然后关闭。
- **合并请求**：GitLab 将 PR 称为“合并请求”。使用 `glab mr create`、`glab mr view`、`glab mr note` 等 — 与 `gh pr ...` 形状相同，用 `mr` 代替 `pr`，用 `note`/`--message` 代替 `comment`/`--body`。

从 `git remote -v` 推断存储库 - `glab` 在克隆内运行时会自动执行此操作。

## 合并请求作为分类表面

**MR 作为请求表面：否。** _（如果此存储库将外部合并请求视为功能请求，则设置为 `yes`；`/triage` 读取此标志。）_

当设置为 `yes` 时，MR 使用 `glab mr` 等效项运行与问题相同的标签和状态：

- **阅读 MR**：`glab mr view <number> --comments` 和 `glab mr diff <number>` 的差异。
- **列出外部 MR 进行分类**：`glab mr list -F json`，然后仅保留作者不是项目成员/所有者的 MR（贡献者的 MR，而不是维护者的正在进行的工作）。
- **评论/标签/关闭**：`glab mr note`、`glab mr update --label`/`--unlabel`、`glab mr close`。

与 GitHub 不同，GitLab 分别对问题和 MR 进行编号，因此一旦您知道维护者指的是哪个表面，`#42` 就很明确。

## 当技能说“发布到问题跟踪器”时

创建一个 GitLab 问题。

## 当技能说“获取相关票证”时

运行`glab issue view <number> --comments`。

## 寻路操作

`/wayfinder` 使用。 **地图**是单个问题，其中**子**问题作为票证。

- **地图**：标记为 `wayfinder:map` 的单个问题，包含注释/到目前为止的决定/雾体。 `glab issue create --label wayfinder:map`。 （在具有原生史诗的 GitLab 层上，史诗可能会占据地图；标记的问题在任何地方都有效。）
- **儿童票**：在其描述顶部带有 `Part of #<map>` 并标记 `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`) 的问题。一旦领取，罚单将分配给驾驶开发人员。
- **阻止**：GitLab 的 **本机阻止链接** — 规范的、UI 可见的表示形式。使用 `/blocked_by #<n>` 快速操作添加它，以注释形式发布 (`glab issue note <child> --message "/blocked_by #<blocker>"`)。本机阻止链接是一项高级/终极功能；在免费层（或不可用的情况下）会退回到描述顶部的 `Blocked by: #<n>, #<n>` 行。当每个阻塞器都关闭时，票证就会被解除阻塞。
- **前沿查询**：`glab issue list -F json` 范围为地图的子级，删除任何带有开放阻止程序的内容 — 指向未决问题 (`glab api projects/:id/issues/:iid/links`) 的本机 `blocked_by` 链接，或 `Blocked by` 行中的未决问题 — 或受让人；地图顺序第一者获胜。
- **声明**：`glab issue update <n> --assignee @me` — 会话的第一次写入。
- **解决**：`glab issue note <n> --message "<answer>"`，然后 `glab issue close <n>`，然后将上下文指针（要点 + 链接）附加到地图的到目前为止的决策。
