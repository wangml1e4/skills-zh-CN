快速入门：

```bash
npx skills add wangml1e4/matt-pocock-skills-CN --skill=research
```

```bash
npx skills update research
```

[来源](https://github.com/mattpocock/skills/tree/main/skills/engineering/research)

## 它的作用

`research` 通过阅读拥有答案的来源并留下引用的 Markdown 文件来回答问题。它仅适用于 **主要来源** - 官方文档、源代码、规范、第一方 API - 而不是它们的二次撰写，因此它保存的内容可以追溯到权威的内容，而不是摘要的摘要。

## 何时伸手去拿它

输入 `/research`，或者当任务变成阅读跑腿工作时，代理会自动伸手去拿它。

当下一步是“找出一些东西”时——API 的行为方式、规范的实际内容、声明是否成立——并且您不想让自己的线程停止执行读取操作，请尝试使用它。要通过采访而不是通过阅读来完善计划，请使用 [grilling](https://aihero.dev/skills-grilling);要探索使用一次性代码构建什么，请使用 [prototype](https://aihero.dev/skills-prototype)。

## 委托跑腿工作

决定性的举动是读数作为**后台代理**运行。你继续工作；它会启动，跟踪每个声明回到其主要来源，并将单个引用的 Markdown 文件放入存储库保存此类注释的位置。研究是你委托的跑腿工作，而不是认为你外包了——你会得到一份文件来做出反应，并附上其来源。

## 适合的地方

一个随时可用的独立程序，可以培养思维能力：它生成的文件是需要烧烤、计划或设计的东西，因此它位于 [烧烤](https://aihero.dev/skills-grilling) 和 [to-prd](https://aihero.dev/skills-to-prd) 等工作的上游，而不是在构建链中。对于整个地图，请参阅 [ask-matt](https://aihero.dev/skills-ask-matt)。
