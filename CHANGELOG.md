# mattpocock 技能

## 1.1.0

### 小改动

- [#406](https://github.com/mattpocock/skills/pull/406) [`930a450`](https://github.com/mattpocock/skills/commit/930a450089f77a49af09001d955db8452a4b867d) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将 **`ask-matt`** 路由器更新到最新状态并具备完整的技能。它现在映射了它所缺少的五种技能：**`tdd`**（随着红绿引擎`implement`驱动而融入主流），**`diagnosing-bugs`**（一个新的“东西坏了”入口 - 以前没有错误的路线），**`domain-modeling`**和**`codebase-design`**（一个新的“下面的词汇”部分），和 **`grilling`** （共享采访原语）。 `prototype` 作为一个独立的内容而充实，描述从“用户调用的技能”扩展到“技能”。维护规则已添加到 `CLAUDE.md`，因此除了现有的文档页面重新同步规则之外，任何未来的技能添加/重命名/删除或流程更改都会触发 `ask-matt` 重新检查。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 促进和强化**`code-review`**。正在进行中的 **`review`** 技能已重命名为 **`code-review`** 并从 `in-progress/` 移至 `engineering/`：它现在在插件中提供，列在顶级和工程自述文件（模型调用）中，并且在 `docs/engineering/code-review.md` 处有一个文档页面。 `/implement`技能和文档指向`/code-review`。

  它还在其标准轴上获得了始终在线的 **Fowler 气味基线** - 精心策划的约 12 个高信号“代码中的坏气味”（神秘的名称、重复的代码、功能嫉妒、数据块、原始痴迷、重复切换、猎枪手术、发散性变化、推测一般性、消息链、中间人、拒绝遗赠）作为固定基线内嵌到 `SKILL.md` 中无论回购文件如何，都不是新的第三轴。两条具有约束力的规则保证了它的安全：记录在案的回购标准覆盖了基线，并且每种气味都会被报告为判断调用，而不是严重违规。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 在两个方面锐化 **`grilling`**。

  **确认门。** 在您确认已达成共同理解之前，代理不会制定计划 - 将技能现有的“共同理解”完成标准转变为明确的停止门。 `description` 还招募了预训练的 **`grill`** 主导词（“无情地折磨用户”）来增强调用，并且文档页面重新同步。
**事实与决策。** 烧烤现在将_事实_（查找它们 - 探索代码库）与_决策_（将每个事实都交给人类并等待他们的答案）分开。旧的总路线——“如果一个问题可以通过探索代码库来回答，那就探索代码库”——是为人类案例而写的，但是一旦另一种技能在解决票框架内运行，它也被解读为自主回答_决策_的许可证。将两者分开可以防止拷问特工急于回答自己的问题。

- [#463](https://github.com/mattpocock/skills/pull/463) [`af6d692`](https://github.com/mattpocock/skills/commit/af6d6922c3e2b5288eef155346cbe319e4ed3bd0) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将两个相邻的转向故障模式添加到 **`writing-great-skills`**，两者都与您认为“关闭”的语言如何仍然引导代理有关。 **否定**——_大象_——通过禁止来引导：说出_不_该做什么，将被禁止的行为拖入上下文中，并使其_更多_可用，而不是更少（_不要想到大象_），因此解决方法是提示**积极**。 **负空间** - 空虚 - 是对你留下的东西所完成的转向的盲目性：技能下降的每一个决定都委托给代理的先验而不是保持中立，因此解决方法是阅读其沉默的草稿并故意决定每个遗漏（填充它，或将其作为真正的**分支**开放）。保留为两个条目，而不是一个 - 它们具有不同的诊断和不同的治疗方法 - 每个条目都是完整的 `GLOSSARY.md` 条目加上 `SKILL.md` 故障模式项目符号，与其他故障模式的携带方式相匹配。

- [`850873c`](https://github.com/mattpocock/skills/commit/850873cd73d5f81826ebf512ad35d2b1e113001f) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 调用 **`prototype`** 技能模型，以便代理可以自主获取它（其他技能也可以）。它的描述是围绕主导词“原型”（回答设计问题的一次性代码）重写的，每个分支有一个触发器（状态/逻辑健全性检查或 UI 探索）。
- [#409](https://github.com/mattpocock/skills/pull/409) [`0d74d01`](https://github.com/mattpocock/skills/commit/0d74d01cbc64ca27778a49b38599f70c534e76a0) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 添加 **`research`** 技能 - 一项小型模型调用技能，可启动 **后台代理** 来调查针对 **主要来源**（官方文档、源代码、规范、第一方 API）的问题，然后在存储库保存此类注释的任何地方留下一个引用的 Markdown 文件。这是一种可委托的阅读跑腿工作：你在阅读的同时继续工作，然后拿回一份文档来进行审查、计划或设计。列在顶层和工程自述文件（模型调用）中，添加到 `.claude-plugin/plugin.json`，在 `docs/engineering/research.md` 给出文档页面，并在 `ask-matt` 中作为独立路由。

- [#469](https://github.com/mattpocock/skills/pull/469) [`a0329ba`](https://github.com/mattpocock/skills/commit/a0329ba95751f58566ed7ab484475917a68f1629) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将 **`to-issues`** 技能拆分为精简的 **流程** 和 **参考** 部分，并教它处理 **广泛的重构** - 一个单一的机械更改（例如重命名列），其 **爆炸半径** 散布在整个代码库中，一次破坏数千个调用站点，因此没有垂直切片可以落地。起草步骤现在指向两个位于同一位置的参考块：用于普通曳光弹的**垂直切片规则**，以及**宽重构**，它通过**扩展-收缩**来对更改进行切片（在旧表单旁边扩展新表单，按爆炸半径大小分批迁移调用站点，然后收缩旧表单），因此 CI 批次间保持绿色 - 或者，如果不能，则仅在最终的集成和验证问题上保持绿色。问题正文模板也移至参考中。

- [#464](https://github.com/mattpocock/skills/pull/464) [`386d4ff`](https://github.com/mattpocock/skills/commit/386d4ff719a7c420ad1454232d0436b01f1b8c17) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 统一规划技能。 **`to-prd` 重命名为 `to-spec`** —“spec”现在是单个直通术语（为了便于发现，它仍然以“您可能知道此文档作为 PRD”开头）。 **`to-plan`和`to-issues`合并为一项`to-tickets`技能，并且`to-issues`被删除。**

  `to-tickets` 将计划、规范或对话分解为一组**票据** — 曳光弹垂直切片，每个切片都声明其**阻塞边缘**。该工件根据配置的跟踪器 `/setup-matt-pocock-skills` 以两种方式读取：**本地文件** (`tickets.md`) 将边缘写入文本，然后您可以手动从上到下处理它； **真正的跟踪器**将它们写入本机阻止链接，因此任何阻止程序完成的票证都位于边界上，并且多个代理可以同时运行。无论哪种方式，边缘都存在于票证中——介质仅决定是否有任何东西并行作用于它们。
发布更喜欢跟踪器的父→切片的**本机子问题**和`Blocked by`的**本机阻塞边缘**，其中跟踪器支持它们，保留 `## Parent` / `## Blocked by` 正文部分作为后备。 “构建内容”模板指向 `/prototype` 的代码所在位置，而不是内联其中的代码片段。

  `ask-matt` 的主要流程现在路由 `idea → /to-spec → /to-tickets → /implement`，并且在 `docs/engineering/to-spec.md` 和 `docs/engineering/to-tickets.md` 处有面向人的文档页面。

- [#464](https://github.com/mattpocock/skills/pull/464) [`0557d57`](https://github.com/mattpocock/skills/commit/0557d57579d9b3d39839fdaf8d4a6542b17539ce) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将寻路器在文档中的位置设置为**情境入口**，而不是新的主要入口流程 - 以烧烤为主导的 _idea → Ship_ 链保留在前门（作为默认脊柱的加冕寻路器是 v2 大小的移动，而不是 1.1）。 **`ask-matt`** 路由器现在命名了寻路器的具体触发器 - 一个绿地项目或一个巨大的功能构建，对于一次会话来说太大了 - 以及两个烧烤前门（**`grill-me`**，**`grill-with-docs`**）路标_up_到寻路器，因为太大而无法在一次会话中完成，因此从读者实际开始的地方可以发现入口。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 毕业和重构 **`wayfinder`** — 规划大量工作的技能，可以容纳多个代理会议。它从 `in-progress/` 移至 `engineering/`（插件入口、**用户调用**下的顶级 + 工程自述文件、`docs/engineering/wayfinder.md` 的文档页面以及 `ask-matt` 中的路线），作为一项成熟技能落地。重命名和重构使其到达那里：

  - **`decision-mapping` 重命名为 `wayfinder`**，调用为 `/wayfinder`。 “决策图”是行话而且不准确——只有一种票类型实际上是一个决策。相反，重构绘制了一条解决迷雾问题的路线，给出了一个连贯的主导词框架——**战争迷雾**、**边境**、**地图**——而不是一个层层叠加的发明术语。
  - **目的地作为主导词。** 寻路找到通往目的地的路径；构建它时不收费。命名目的地是制图的第一步——它确定了每张票证的范围和形状——因此地图会获得每个会话定向的 `## Destination` 字段，并在任何票证存在之前对其进行分类固定。
  - **计划，而不是执行。** 地图产生**决策，而不是可交付成果**；当有人建造这个东西之前没有什么需要决定的时候，它就完成了。一项工作可以在其注释中覆盖这一点。
- **地图是一个索引，而不是商店。** 决策只存在于一个地方 - 它的票证 - 因此地图只有要点和链接，从不重述；将雾逐渐变成一张票，可以清除分级斑块，因此两个地方都不会残留任何东西。
  - **默认情况下是协作的。** 地图将本地 Markdown 文件移至存储库的问题跟踪器上：单个 `wayfinder:map` 问题，其票证是其子问题 - 团队可以观看的一个共享 URL。会话以低分辨率加载地图并按需放大票证。 Wayfinder 在 `docs/agents/issue-tracker.md` 中的指针后面保持与跟踪器无关（GitHub、GitLab、local-markdown），并且 `setup-matt-pocock-skills` 播种“寻路操作”部分。
  - **通过分配声明，而不是标签。** 会话通过将其分配给驱动开发人员来声明票据（受让人_是_声明），将标签词汇表单独释放到`wayfinder:<type>`。
  - **本机阻塞。** 阻塞更喜欢跟踪器的本机依赖关系，它在跟踪器自己的 UI 中直观地呈现边界，以便人们无需打开地图即可看到可采取的内容。 GitHub 和 GitLab 模板阐明了本机配方，并带有正文约定后备。
  - **雾与超出范围，分裂。** 两个明确命名的地图部分 - `## Not yet specified`（范围内的雾，随着边界的推进而逐渐消失）和 `## Out of scope`（工作超出了目的地，关闭，永远不会毕业） - 因此超出目的地的工作不再被视为可接受的边界。
  - **第四种 `task` 票证类型。** 用于阻碍决策的字面手动工作（提供访问、移动数据、注册服务）——这是一种_做_而不是决定的类型，通过解除决策的阻碍来赢得其地位。
  - **HITL / AFK 票证分类。** 每个票证类型都是 **HITL**（人在循环中 - 烧烤、原型）或 **AFK**（单独代理 - 研究；任务是其中之一）。 HITL 票只能通过实时交换来解决，因此“等待人类”就不再是标签了——根据定义，一个回答自己问题的拷问代理已经破坏了 HITL。 （这修正了学生关于`/wayfinder`烧烤_自身而不是人类的报告。）
  - **恢复无雾提早退出。** 如果开始的广度优先烧烤表面没有雾，则旅程对于一次会话而言足够小 - 因此它会停下来询问您想如何继续，而不是构建一个没人需要的地图。

### 补丁变更
- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将 **`tdd`** 重塑为仅供参考的技能，并添加缺失的反模式。

  **仅供参考。** 红色 → 绿色 → 重构循环由模型已包含的主导词锚定，因此分步工作流程很大程度上是在重述循环。删除了工作流程和每周期清单；将他们的一个持久的想法 - 垂直切片/曳光弹 - 折叠到反模式部分和一个简短的循环规则列表中。引入 **seam** 作为测试去向的主导词：仅在预先商定的接缝处进行测试，在编写任何测试之前与用户确认。还放弃了重构阶段——TDD 现在是红色 → 绿色；重构属于审查阶段，因此重构规则和`refactoring.md`移出（它的家是`code-review`）。

  **同义反复测试。**添加了同义反复测试反模式：一种测试，其断言按照代码计算它的方式重新计算，通过构造并给出零置信度 - 与已经涵盖的实现耦合反模式不同。作为同一站点的同行添加：哲学原则（期望值必须来自独立的事实来源）、清单门以及 `tests.md` 中的坏/好示例对。

- [`e00eadb`](https://github.com/mattpocock/skills/commit/e00eadb4bb32c3d5a631ead1a5ed5d6a7c5f74e2) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 扩展 **`triage`** 技能来分类外部拉取请求，将 PR 视为具有通过相同角色和状态机运行的附加代码的问题。 PR 与问题一起内联流动（由每个存储库设置切换控制），发现仅显示外部 PR，仅错误的“重现”步骤被概括为单个“验证声明”步骤，并且冗余检查将已实现的请求解析为 `wontfix`，而不会污染范围外的知识库。 `setup-matt-pocock-skills` 获得 GitHub/GitLab 的 PR 作为请求表面切换。

- [#472](https://github.com/mattpocock/skills/pull/472) [`d869d45`](https://github.com/mattpocock/skills/commit/d869d45afc32beab1c2d1350f8de5e81589512cd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 修复 **`wayfinder`** 对问题跟踪器文档路径进行硬编码，这破坏了套件其余部分所依赖的间接性。
`to-issues`、`to-prd` 和 `triage` 永远不会命名路径 - 它们通过 `### Issue tracker` 块解析跟踪器，`setup-matt-pocock-skills` 写入 `CLAUDE.md` / `AGENTS.md`，该块指向跟踪器文档，无论它位于何处。 Wayfinder 相反固定了文字 `docs/agents/issue-tracker.md`，因此在将其代理文档保存在其他地方的存储库中，它默默地退回到本地 Markdown 跟踪器 - 即使是 `CLAUDE.md` 明确声明 GitHub 问题的跟踪器。现在，它通过同一指针解析文档，并按名称读取其“寻路操作”部分，从而在整个套件中保持间接一致。

## 1.0.1

### 补丁变更

- [`d20ee26`](https://github.com/mattpocock/skills/commit/d20ee2684e2a9442698ac3c1e0f2c5b68c4cf296) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 首先重用**`teach`**技能。现在，课程是根据 `./assets/` 中的可重用**组件**构建的 - 样式表、测验小部件、模拟器、图表助手。重用是默认设置：代理在创作课程之前读取 `./assets/`，根据现有内容进行构建，并将任何新的和可重用的内容提取到组件中，而不是内联它。

## 1.0.0

### 主要变化

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 添加 **`ask-matt`** 技能 - 用户调用的路由器，为您指明适合您情况的技能或流程。

  **中断：** `ask-matt` 路由到此存储库中的其他用户调用的技能，因此它期望安装它们。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 添加共享的设计技能并重新连接现有技能。

  - 新的 **`codebase-design`** 技能 — 深层模块词汇（模块、接口、深度、接缝、适配器）以及将大量行为置于小接口后面的原则。以前存在于 `improve-codebase-architecture/LANGUAGE.md` 中的语言现在存在于此，并进行了泛化以供跨技能重用。
  - 新的 **`domain-modeling`** 技能 — 积极构建和完善项目的领域模型，根据术语表对术语进行压力测试，并保持 `CONTEXT.md` 和 ADR 最新。
  - `improve-codebase-architecture` 现在从 `/codebase-design` 中提取其架构词汇，并从 `/domain-modeling` 中提取其领域模型。
  - `tdd` 现在依靠 `/codebase-design` 进行界面设计指导 - 其内联 `deep-modules.md` / `interface-design.md` 注释已被删除，以支持共享技能。
  - `grill-with-docs` 现在通过 `/domain-modeling` 内联构建域模型。

  **突破：**这些技能现在依赖于新的`codebase-design` / `domain-modeling`技能，所以你也必须安装它们。
- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 删除 **`caveman`** 和 **`zoom-out`** 技能。

  - `caveman` 是我正在测试的另一项技能的重复，并且从未打算公开。
  - `zoom-out` 在实践中未使用，因此已从存储库中删除。

  **破坏：** 两项技能均已被删除。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将 **`diagnose`** 技能重命名为 **`diagnosing-bugs`**。

  **破坏：**将其调用为 `/diagnosing-bugs` — 旧的 `/diagnose` 名称不再存在。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将 **`write-a-skill`** 替换为 **`writing-great-skills`**。

  - 删除了`write-a-skill`。
  - 添加了`writing-great-skills`（加上它的`GLOSSARY.md`）——良好的写作和编辑技能参考：使技能可预测的词汇和原则，将无操作细化到句子级别。
  - 将 `grilling` 公开为模型调用技能 - `grill-me` 和 `grill-with-docs` 背后的可重用面试循环。

  **中断：** `write-a-skill` 已被删除；请改用`writing-great-skills`。

### 小改动

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 添加 **`resolving-merge-conflicts`** 技能 - 用于解决正在进行的 git merge 或 rebase 冲突的循环。独立，不依赖其他技能。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 将文档中的技能分类从 **命令/技能** 重命名为 **用户调用/模型调用**，并添加 `docs/invocation.md` 定义分割：用户调用的技能仅在您键入并存在以编排时才可访问；当任务适合时，模型调用的技能也可以自动达到。用户调用的技能可以调用模型调用的技能，但绝不能调用其他用户调用的技能。

### 补丁变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 谢谢[@mattpocock](https://github.com/mattpocock)！ - 加强 **`review`** 技能：快速失败参考检查、单一来源规则和无操作削减。
