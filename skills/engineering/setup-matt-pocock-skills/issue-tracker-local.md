# 问题跟踪器：本地 Markdown

此存储库的问题和规范（您可能知道 PRD 规范）以 `.scratch/` 中的 Markdown 文件形式发布。

## 惯例

- 每个目录一个功能：`.scratch/<feature-slug>/`
- 规格为`.scratch/<feature-slug>/spec.md`
- 实施问题是 `.scratch/<feature-slug>/issues/<NN>-<slug>.md` 中每张票证有一个文件，从 `01` 开始编号 — 从来没有一个组合票证文件
- 分类状态记录为每个问题文件顶部附近的 `Status:` 行（有关角色字符串，请参阅 `triage-labels.md`）
- 评论和对话历史记录附加到文件底部的 `## Comments` 标题下

## 当技能说“发布到问题跟踪器”时

在 `.scratch/<feature-slug>/` 下创建一个新文件（如果需要，创建目录）。

## 当技能说“获取相关票证”时

读取引用路径中的文件。用户通常会直接传递路径或问题编号。

## 寻路操作

由 `/wayfinder` 使用。 **地图**是一个文件，每张票证都有一个**子**文件。

- **地图**：`.scratch/<effort>/map.md` — 迄今为止的注释/决策/雾体。
- **儿童票**：`.scratch/<effort>/issues/NN-<slug>.md`，从`01`开始编号，问题在正文中。 `Type:`行记录票证类型（`research`/`prototype`/`grilling`/`task`）； `Status:` 行记录 `claimed`/`resolved`。
- **阻挡**：靠近顶部的 `Blocked by: NN, NN` 线。当票证列出的每个文件都是 `resolved` 时，该票证将被解锁。
- **Frontier**：扫描 `.scratch/<effort>/issues/` 是否有打开、未阻止和无人认领的文件；以数量第一者获胜。
- **声明**：在任何工作之前设置 `Status: claimed` 并保存。
- **解决**：将答案附加到 `## Answer` 标题下，设置 `Status: resolved`，然后将上下文指针（要点 + 链接）附加到 `map.md` 中地图的到目前为止的决策。
