技能被组织到 `skills/` 下的存储桶文件夹中：

- `engineering/` — 日常代码工作
- `productivity/` — 日常非代码工作流程工具
- `misc/` — 保留但很少使用，不推广
- `personal/` — 与我自己的设置相关，未升级
- `in-progress/` — 汇票尚未准备好发货
- `deprecated/` — 不再使用

`engineering/` 或 `productivity/`（**提升**存储桶）中的每项技能都必须在顶级 `README.md` 中有一个引用，并在 `.claude-plugin/plugin.json` 的 `skills` 数组中拥有一个条目（Claude Code 插件恰好提供了提升的集合）。 `misc/`、`personal/`、`in-progress/` 和 `deprecated/` 中的技能不得出现在其中任何一个中。

该存储库也是其自己的单插件 Claude Code 市场：`.claude-plugin/marketplace.json` 列出了一个 `mattpocock-skills` 插件。当发布发布版本时，保持 `.claude-plugin/plugin.json` 的 `version` 与 `package.json` 同步 — Claude 使用插件 `version` 来决定安装的用户何时看到更新。触摸任一清单后运行 `claude plugin validate . --strict`。为什么 Claude 插件而不是 Codex 插件存在于 [.agents/adr/0002-ship-as-a-claude-code-plugin.md](./.agents/adr/0002-ship-as-a-claude-code-plugin.md) 中。

顶级 `README.md` 中的每个技能条目必须将技能名称链接到其 `SKILL.md`。

每个存储桶文件夹都有一个 `README.md`，其中列出了存储桶中的每项技能，并带有一行描述，技能名称链接到其 `SKILL.md`。提升的存储桶的 `README.md` 和顶级 `README.md` 将条目分组到 **用户调用** 和 **模型调用**；非升级存储桶 `README.md` (`misc/`, `personal/`) 使用平面列表。

`engineering/` 和 `productivity/` 中的技能在 `docs/<bucket>/<skill-name>.md` 处也有一个面向人的文档页面（文档树镜像 `skills/` 下的这两个存储桶文件夹）。无论存储桶如何，发布的 URL 都是 `https://aihero.dev/skills-<skill-name>` — 文档路径仅是存储库组织。当您在 `engineering/` 或 `productivity/` 中添加、重命名或更改技能行为时，请按照 [.agents/writing-docs.md](./.agents/writing-docs.md) 创建或重新同步其文档页面。非升级桶中的技能（`misc/`、`personal/`、`in-progress/`、`deprecated/`）没有**文档页面。

每个 `SKILL.md` 要么是用户调用的（`disable-model-invocation: true` 加上 `agents/openai.yaml` 中的 `policy.allow_implicit_invocation: false`，只能由人类访问），要么是模型调用的（模型或用户可访问）。请参阅[.agents/invocation.md](./.agents/invocation.md)。
[`ask-matt`](./skills/engineering/ask-matt/SKILL.md) 是映射每个用户可访问的技能及其关联方式的路由器。重新同步文档页面的触发器同样适用于它：每当您添加、重命名、删除或更改用户可访问的技能如何适应流程时，重新读取 `ask-matt` 的 `SKILL.md` 并更新它，以便地图保持准确 — 一项它从未提及的新技能，或者它仍然路由到的陈旧技能，都是一个撒谎的路由器。

要将每个技能（重新）链接到本地​​线束技能目录（`~/.claude/skills`、`~/.agents/skills`），请运行 `scripts/link-skills.sh`。每个条目都是此存储库的符号链接，因此 `git pull` 使已安装的技能保持最新；添加、删除或重命名技能后重新运行脚本。
