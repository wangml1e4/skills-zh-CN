# 工程

我每天用于代码工作的技能。

## 用户调用

仅当您键入它们时才可访问（Claude 代码：`disable-model-invocation: true`；Codex：`agents/openai.yaml` 中的 `policy.allow_implicit_invocation: false`）。

- **[ask-matt](./ask-matt/SKILL.md)** — 询问哪种技能或流程适合您的情况。在此存储库中用户调用的技能的路由器。
- **[grill-with-docs](./grill-with-docs/SKILL.md)** — 烧烤会议还构建项目的域模型、锐化术语并内联更新 `CONTEXT.md` 和 ADR。
- **[triage](./triage/SKILL.md)** — 通过分类角色的状态机移动问题。
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)** — 扫描代码库以寻找深化机会，将其呈现为可视化 HTML 报告，然后浏览您选择的任何一个。
- **[setup-matt-pocock-skills](./setup-matt-pocock-skills/SKILL.md)** — 配置此存储库以获取工程技能（问题跟踪器、分类标签、域文档布局）。每个存储库运行一次。
- **[to-spec](./to-spec/SKILL.md)** — 将当前对话转换为规范并将其发布到问题跟踪器。
- **[to-tickets](./to-tickets/SKILL.md)** — 将任何计划、规范或对话分解为一组跟踪子弹票，每个跟踪票都声明其阻塞边缘 - 本地文件中的文本，或真实跟踪器上的本机阻塞链接。
- **[implement](./implement/SKILL.md)** — 构建由规范或一组票据描述的工作，在预先商定的接缝处驱动 `/tdd`，并在提交之前以 `/code-review` 结束。
- **[wayfinder](./wayfinder/SKILL.md)** — 计划一大块工作 — 多个代理会话可以举行 — 作为问题跟踪器上决策单的共享地图，一次解决一个，直到通往目的地的道路畅通无阻。

## 模型调用

模型或用户可触及（丰富的触发短语，以便模型可以触及它们）。

- **[原型](./prototype/SKILL.md)** — 构建一个一次性原型来回答设计问题：用于状态/逻辑的可运行终端应用程序，或几个可切换的 UI 变体。

- **[诊断错误](./diagnosing-bugs/SKILL.md)** — 针对硬错误和性能回归的严格诊断循环：重现 → 最小化 → 假设 → 工具 → 修复 → 回归测试。
- **[研究](./research/SKILL.md)** — 针对高信任度主要来源调查问题，并将结果捕获为存储库中引用的 Markdown 文件，作为后台代理运行。
- **[tdd](./tdd/SKILL.md)** — 使用红绿重构循环进行测试驱动开发。一次构建一个垂直切片的功能或修复错误。
- **[领域建模](./domain-modeling/SKILL.md)** — 积极构建和完善项目的领域模型 — 挑战术语、场景压力测试、内联更新 `CONTEXT.md` 和 ADR。
- **[codebase-design](./codebase-design/SKILL.md)** — 用于设计深层模块的共享规则和词汇：小接口、干净的接缝、可通过接口进行测试。
- **[code-review](./code-review/SKILL.md)** — 自固定点以来对差异进行两轴审查：**标准**（它是否遵循存储库的编码标准，加上 Fowler 气味基线？）和 **规范**（它是否忠实地实现了原始问题/PRD？），作为并行子代理运行。
- **[resolving-merge-conflicts](./resolving-merge-conflicts/SKILL.md)** — 逐块解决正在进行的 git merge 或 rebase 冲突，通过追踪到双方主要来源的意图进行解决，然后完成操作 — 绝不是 `--abort`。
