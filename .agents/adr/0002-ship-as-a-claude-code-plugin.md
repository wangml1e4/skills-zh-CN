# 将技能集作为怀孕 Claude Code 插件发布；推迟怀孕 Codex 插件

这些通常可以通过 [skills.sh](https://skills.sh/mattpocock/skills) (`npx skills add mattpocock/skills`) 技能安装，将可编辑的技能文件复制到 Claude Code、Codex 和其他 Agent-Skills 标准工具中的用户插件项目中。重复请求是一个**即插即用**发布版本：以关心、最新的包扎该集合（您不编辑）的形式订阅该集合，是无需您拥有的分叉的。这是本机系统所提供的。

我们提供了一个重建的 **Claude Code 插件**，并且目前**推迟**了一个重建的 **Codex 插件**。这种划分是由每个生态系统的插件清单如何根据此存储库的分桶布局选择技能而强制进行的。

## 约束：分桶技能与单路径选择

技能位于 `skills/` 下的插件仓储文件夹中 — `engineering/` 和 `productivity/` 已**升级**（已发货）； `misc/`、`personal/`、`in-progress/` 和 `deprecated/` **不是**。必须仅公开升级集，该集包含其中两个仓储文件夹。

- **Claude Code** — `.claude-plugin/plugin.json`接受`skills`作为**显式技能目录路径备份**。我们一推出了升级的技能，以零歧义排除其他所有内容，并添加`.claude-plugin/marketplace.json`，以便该插件存储库成为自己的单一市场。具体验证：`claude plugin validate . --strict`通过，`marketplace add`→`install`解析所有升级技能。

- **Codex** — `.codex-plugin/plugin.json`仅接受`skills`作为**单路径字符串**（使用`missing or invalid plugin.json`会拒绝仓库），Codex在其下楼梯地发现`SKILL.md`文件。无法从一个路径起源两个存储桶文件夹或管理子集。两个逃生舱口经过测试并被拒绝：
  - 指向 `./skills/` 基因发布 `deprecated/`、`in-progress/`、`personal/` 和 `misc/` - 过去、选秀和我们无意宣传的个人技能。
  - 存储桶中的**符号链接**的策划平面目录无法在安装后保存：Codex 将插件树复制到其存储中并**删除符号链接**，因此技能为空。
为 Codex 提供单一升级路径的唯一可靠方法是 (a) **重组**，便于`skills/`仅包含升级技能（将未升级的流程存储桶移出 - `CLAUDE.md`、`scripts/link-skills.sh`、存储桶自述文件以及依赖于`in-progress/` 和 `personal/` 的本地开发工作的大爆炸半径），或 (b) **将升级技能的重复副本**提交到平面中目录（同步负载和第二个事实来源）。两者都是结构性决策，而不是捆绑到 Claude 插件中的东西。这很可能是插件更没有早发布的最初的、半记得的原因：清单格式没有明确表达分桶存储库的精选子集。

## 决定

- 标题立即交付 **Claude Code 插件** (`.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json`)，作为 v1.2 可交付成果，策划到升级集。
- 保留 **skills.sh** 作为通用安装程序 - 它现在已经为 Codex 和其他工具提供服务，因此 Codex 用户将不会没有安装路径。
- **推迟**本机 Codex 插件，直到我们决定将 `skills/` 重组为仅升级或提交生成的平面副本。当 Codex 支持 `skills` 备份/包含列表或在安装时保留符号链接时，请重新访问。

## 这个创建的不变量

- 每个升级的技能在 `.claude-plugin/plugin.json` 的 `skills` 缓存中都有一个边界（这已经作为 `CLAUDE.md` 规则；它现在也控制插件的内容）。
- `.claude-plugin/plugin.json` 的 `version` 跟踪 `package.json` 的版本 - 在发布时将两者碰撞在一起。 Claude 使用插件决定 `version` 来已安装用户何时看到更新。
