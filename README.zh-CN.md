[English](./README.md) | 简体中文

# Breadcrumbs

**为你的 Obsidian 知识库建立看得见、能导航的结构。**

Breadcrumbs 让你为笔记添加_类型化链接_（typed links）——`up`/`down`、`next`/`prev`，或任何你自定义的关系——并据此构建一张有向图。Obsidian 自带的图谱只显示「两篇笔记之间有链接」，而 Breadcrumbs 显示的是「它们如何关联」：谁是谁的上级、谁排在后面、谁属于哪一组。你只需描述一次知识库的形状，Breadcrumbs 就能把它可视化并供你沿着结构漫游。

## 能做什么

- **看清自己在哪。** 每篇笔记顶部的**路径（trail）**显示它的祖先以及回到顶层的路线。
- **浏览层级结构。** **树视图（Tree）**展开当前笔记之下的完整结构；**矩阵视图（Matrix）**把每条入边和出边按类型分组展示。
- **在笔记间顺序移动。** **上一条 / 下一条（Previous / Next）**按钮把一串笔记变成可顺序阅读的序列。
- **嵌入示意图。** 在任意笔记中放入 ` ```breadcrumbs ``` ` 代码块，即可把该笔记周边的关系渲染成树、**Mermaid** 图，或可交互的 **Markmap** 思维导图。
- **导出为白板（Canvas）。** 把一篇笔记的邻域排布成 Obsidian 原生**白板**——由文件节点和带标签的边组成的有序树，可自由拖动和编辑。

## 如何定义关系

你不必局限于某一种约定——Breadcrumbs 可以从你已经在用的各种结构中读取层级：

- **Frontmatter 属性**（类型化链接）、**标签**和 **Markdown 列表**
- **命名方案** —— Dendron（`parent.child`）、Johnny.Decimal（`01.02 标题`）、日期，以及自定义正则
- **文件夹**（文件夹笔记）与 **Dataview** 查询

在你显式声明的关系之上，Breadcrumbs 还会自动推导**隐含关系（implied relations）**——例如若 B 的 `up` 指向 A，则 A 的 `down` 指向 B——并且允许你自定义传递规则。

## 上限

为避免大型知识库卡顿，Breadcrumbs 限制了每次沿图遍历的范围：

- **创建列表索引**最多复制 10,000 条，到达上限时会提示你。
- **树视图、路径视图、树形与 Markmap 代码块、导出到白板**在收集约 100 条后停止开启新的分支。
- 路径视图最多 5 层。代码块也有默认深度，可通过 `depth` 修改。

完整列表见[遍历上限](https://breadcrumbs-docs.michaelpporter.com/concepts/#traversal-limits)。

## Obsidian 版本要求

Breadcrumbs 4.22.0+ 需要 Obsidian 1.14.0 或更高版本。若你仍在使用旧版，请使用最后一个支持它的 Breadcrumbs 版本。这些版本仍可正常使用，但不再获得修复：

- **Obsidian 1.13：** Breadcrumbs 4.21.14
- **Obsidian 1.12（1.12.3 及以上）：** Breadcrumbs 4.14.7，来自已冻结的 [`1.12-compat`](https://github.com/michaelpporter/breadcrumbs/tree/1.12-compat) 分支

## 示例库

想在配置自己的库之前先看看 Breadcrumbs 的实际效果？[Breadcrumbs 示例库](https://github.com/michaelpporter/breadcrumbs-demo)开箱即用，已预置边字段、示例笔记和可用的图谱结构。

## 文档

Breadcrumbs 有独立的文档站点 ✨ 所有详细说明都在这里:https://breadcrumbs-docs.michaelpporter.com

## 界面语言

Breadcrumbs 提供简体中文界面。进入 **设置 → Breadcrumbs → 通用 → 界面语言**，可选择「跟随 Obsidian」「简体中文」或「English」。默认为「跟随 Obsidian」：当 Obsidian 界面语言为 `zh` 时自动显示中文，其余语言显示英文。切换语言后设置页立即刷新；命令名与视图标题需重载插件后更新。

## 参与贡献

开发环境的搭建、构建命令以及如何提交 Pull Request，见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 赞助

如果 Breadcrumbs 对你有帮助，可以考虑赞助它的持续开发：

-   [GitHub Sponsors — michaelpporter](https://github.com/sponsors/michaelpporter)
-   [Buy Me a Coffee — michaelpporter](https://www.buymeacoffee.com/michaelpporter)

最初作者 SkepticMystic 也接受通过 [Ko-fi](https://ko-fi.com/skepticmystic) 赞助——正是他们的奠基工作让这个插件成为可能。

## 安全与隐私

Breadcrumbs 完全开源，不会自动发起任何网络请求。如需报告安全漏洞，见[安全策略](./SECURITY.md)。关于网络请求、内置 WebAssembly 引擎及非显而易见代码模式的完整审计，见 [DISCLOSURES.md](./DISCLOSURES.md)。

## 致谢

-   [SkepticMystic](https://github.com/SkepticMystic)：Breadcrumbs 的最初作者。插件的理念、架构与社区均由其建立。
-   [mProjectsCode](https://github.com/mProjectsCode)：感谢其 Pull Request、富有洞见的建议与性能改进。
-   [HEmile](https://github.com/HEmile)：感谢其 Pull Request 以及关于图论的有益讨论。
-   [michaelpporter](https://github.com/michaelpporter)：现任维护者。

<!-- 注意：此标题被 manifest.fundingUrl 引用。修改标题文字时请同步修改该链接 -->

## 历史

自 2026 年 5 月起，Breadcrumbs 由 [michaelpporter](https://github.com/michaelpporter) 维护。该插件最初由 [SkepticMystic](https://github.com/SkepticMystic) 创建，其奠基工作让这一切成为可能。开发继续在 [github.com/michaelpporter/breadcrumbs](https://github.com/michaelpporter/breadcrumbs) 进行。

以下旧资料仅作留存。其中许多早于 v4，可能与当前行为不一致，但仍感谢作者们的付出。

### 文章

-   @Rhoadey: [How a Hierarchy Note sharpened my thinking in 20 minutes](https://medium.com/obsidian-observer/how-a-hierarchy-note-sharpened-my-thinking-in-20-minutes-f1c65945f41e?sk=64f4d1f889ff8a99009a060a24778a7f)
-   [Obsidian Hub - Breadcrumbs Quickstart Guide](https://publish.obsidian.md/hub/04+-+Guides%2C+Workflows%2C+%26+Courses/Guides/Breadcrumbs+Quickstart+Guide)
-   [Obsidian Hub - Breadcrumbs for Comparative Law](https://publish.obsidian.md/hub/03+-+Showcases+%26+Templates/Plugin+Showcases/Breadcrumbs+for+Comparative+Law)
-   [Obsidian Hub - How to get the most out of Breadcrumbs](https://publish.obsidian.md/hub/04+-+Guides%2C+Workflows%2C+%26+Courses/Guides/How+to+get+the+most+out+of+the+Breadcrumbs+plugin)

### 视频

-   @SkepticMystic: [Breadcrumbs - Everything you need to know](https://www.youtube.com/watch?v=N4QmszBRu9I&pp=ygUUYnJlYWRjcnVtYnMgb2JzaWRpYW4%3D)（已过时）
-   @SkepticMystic: [Breadcrumbs - Obsidian Community Showcase](https://www.youtube.com/watch?v=DXXB7fHcArg&pp=ygUUYnJlYWRjcnVtYnMgb2JzaWRpYW4%3D)（已过时）
-   @Zen Productivist: [Threading Mode with the Breadcrumbs Plugin in Obsidian](https://www.youtube.com/watch?v=AS5Mv6YNmsQ)（2022-01-01）
