# 中文 Agent Skills

![AI Skills for Real Engineers](./assets/ai-skills-for-real-engineers.png)

面向中文用户的 Agent Skills 技能库：用更清晰的流程帮助你规划工作、编写代码、学习新知识，以及构建自己的 Skill。

这是基于 [Matt Pocock 的 skills](https://github.com/mattpocock/skills) 维护的非官方中文本地化版本。自然语言、输出模板和界面元数据使用中文；目录名、技能名、命令、代码块和 URL 保持兼容，以便可继续使用现有工具链。

> 本仓库不是上游官方发布。请通过 [UPSTREAM.md](./UPSTREAM.md) 了解同步策略，通过 [TRANSLATION_POLICY.md](./TRANSLATION_POLICY.md) 了解翻译规则。

## 从写好一个 Skill 开始

如果你只打算先试一个技能，请使用 [`writing-great-skills`](./skills/productivity/writing-great-skills/SKILL.md)。它是本仓库唯一的写 Skill 模板入口，帮助你决定调用方式、控制上下文负载、拆分参考资料，并发现重复或无效指令。

阅读 [写好 Skill](./docs/写好-skill.md)，复制一个提示开始。

## 安装

可使用 `wangml1e4/skills-zh-CN` 安装单个技能或完整技能集：

```bash
npx skills@latest add wangml1e4/skills-zh-CN --skill=writing-great-skills
```

Claude Code 用户也可以通过此仓库的插件市场安装：

```text
/plugin marketplace add wangml1e4/skills-zh-CN
/plugin install skills-zh-cn@skills-zh-cn
```

## 如何选择

- 想把模糊想法变成可执行计划：从 [`grill-me`](./skills/productivity/grill-me/SKILL.md) 或 [`ask-matt`](./skills/engineering/ask-matt/SKILL.md) 开始。
- 想让智能体稳定地写代码：使用 [`tdd`](./skills/engineering/tdd/SKILL.md)、[`to-spec`](./skills/engineering/to-spec/SKILL.md) 和 [`code-review`](./skills/engineering/code-review/SKILL.md)。
- 想为自己或团队创建 Skill：使用 [`writing-great-skills`](./skills/productivity/writing-great-skills/SKILL.md)。

## 技能目录

### 工程

用于日常代码工作。

**用户调用**

- **[ask-matt](./skills/engineering/ask-matt/SKILL.md)** — 帮你选择合适的技能或流程。
- **[grill-with-docs](./skills/engineering/grill-with-docs/SKILL.md)** — 通过质询建立领域模型、术语和 ADR。
- **[triage](./skills/engineering/triage/SKILL.md)** — 用明确状态分类问题。
- **[improve-codebase-architecture](./skills/engineering/improve-codebase-architecture/SKILL.md)** — 发现架构深化机会并生成可视化报告。
- **[setup-matt-pocock-skills](./skills/engineering/setup-matt-pocock-skills/SKILL.md)** — 配置问题跟踪、标签和领域文档。
- **[to-spec](./skills/engineering/to-spec/SKILL.md)** — 把已讨论的内容整理成规范。
- **[to-tickets](./skills/engineering/to-tickets/SKILL.md)** — 将计划或规范拆成可跟踪的任务单。
- **[implement](./skills/engineering/implement/SKILL.md)** — 按既定规范实现工作，并在提交前审查。
- **[wayfinder](./skills/engineering/wayfinder/SKILL.md)** — 为跨多个会话的大型工作绘制决策地图。

**模型调用**

- **[prototype](./skills/engineering/prototype/SKILL.md)** — 构建一次性原型以回答设计问题。
- **[diagnosing-bugs](./skills/engineering/diagnosing-bugs/SKILL.md)** — 用严格循环诊断疑难 bug 和性能回归。
- **[research](./skills/engineering/research/SKILL.md)** — 基于高信任度来源开展研究。
- **[tdd](./skills/engineering/tdd/SKILL.md)** — 使用红绿重构构建功能或修复 bug。
- **[domain-modeling](./skills/engineering/domain-modeling/SKILL.md)** — 建立并维护项目的领域模型。
- **[codebase-design](./skills/engineering/codebase-design/SKILL.md)** — 设计深层模块与清晰接口。
- **[code-review](./skills/engineering/code-review/SKILL.md)** — 从标准与规范两个维度审查改动。
- **[resolving-merge-conflicts](./skills/engineering/resolving-merge-conflicts/SKILL.md)** — 按双方意图解决 Git 合并或变基冲突。

### 生产力

适用于写作、学习和日常工作流。

**用户调用**

- **[grill-me](./skills/productivity/grill-me/SKILL.md)** — 通过连续追问澄清计划与决策。
- **[handoff](./skills/productivity/handoff/SKILL.md)** — 将当前对话压缩为可接续的移交文档。
- **[teach](./skills/productivity/teach/SKILL.md)** — 在当前目录中建立多会话学习工作区。
- **[writing-great-skills](./skills/productivity/writing-great-skills/SKILL.md)** — 编写与编辑优秀 Skill 的参考模板。

**模型调用**

- **[grilling](./skills/productivity/grilling/SKILL.md)** — 可复用的质询循环。

### 其他分类

- [`personal`](./skills/personal/README.md)：与个人工作流有关的技能。
- [`misc`](./skills/misc/README.md)：保留但未推广的工具。
- [`in-progress`](./skills/in-progress/README.md)：仍在试验、可能频繁变动的技能。
- [`deprecated`](./skills/deprecated/README.md)：不再推荐的新项目使用的技能。

## 参与维护

先阅读 [翻译政策](./TRANSLATION_POLICY.md)，再提交修改。同步上游时不要直接合并：先定位变化，再翻译、审校并运行校验。

## 许可证与署名

本仓库以 [MIT License](./LICENSE) 发布，并保留上游所要求的版权与许可声明。原始技能由 Matt Pocock 创作；中文本地化的修改和维护记录在本仓库中。
