# topinspo 设计词汇表

## 声明 / Notice

- 原作者与链接 / Author & link：Ian（ianneo.xyz），[topinspo 设计词汇表](https://www.topinspo.design/vocabulary)（站点其他板块：Design Inspiration、Tools、Skills、OG Images、Components、Prompts）
- 对方许可 / Upstream license：站点未声明许可证，按保留所有权利处理。<br>The site declares no license and is treated as all rights reserved.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取日期：2026-12-18（2026-12-18 按本仓库工程任务重构 `vocabulary.md`，解除与原站选编、分类及顺序的对应关系）。

## 借鉴了什么

| 内容 | 说明与落点 |
|---|---|
| 部分行业通用 UI / 动效 / 控件对照 / AI 交互的**单个术语概念** | 仅保留与 `cookie-ui` 工程任务直接相关的术语名概念（并大量删减低频项、补充本仓库自有工程术语），全部释义与可检查判据按本仓库其他细则独立重写，落于 `vocabulary.md` §2–§8 |
| 少量通用工程参数参考 | 如可拖拽抽屉曲线 `cubic-bezier(.32, .72, 0, 1)` 经核对后统一落于 `motion-and-polish.md` §2；词表内不再重复定义曲线与时长，统一指向对应细则 |
| Skills 板块的公开外部链接索引 | 用于发现外部开源 design skills（Anthropic、Emil Kowalski、impeccable、Vercel 等），登记在 `inbox.md` |

## 没有借鉴什么

- **没有借鉴选编范围**：未全量收录原站 105 条术语，删去了与本 skill 工程场景关联弱或过细的条目，并从本仓库其余细则补充了交互 7 态、微交互门禁、表面亮度阶、布局密度三件套、反模板特征、零预拉媒体等自有术语。
- **没有借鉴分类骨架**：未沿用原站的 8 类划分（Spacing / Typography / Color / Shape / Depth / Motion / Layout & UI / AI Patterns）；`vocabulary.md` 按本 skill 自己的工程任务与工作流重新划分为「症状速查 → 交互状态与防错 → AI 会话生命周期 → 控件选型 → 动效与手势 → 层级与布局密度 → 表面、色彩角色与光学细节 → 排版、数字与截断」。
- **没有借鉴排列顺序**：组间与组内均按工程修复顺序和交互生命周期独立编排，不再与原站条目序列保持连续对应。
- **没有借鉴症状索引**：未沿用原站的 6 个感觉标签分组，按真实项目用户与评审反馈重写了「用户常说的话 → 对应术语 → 改法细则」（`vocabulary.md` §1）。
- **没有借鉴释义、示例与色值**：不含原站任何释义段落、交互式 Before/After 示例、提示词或具体灰阶色值；通用层遵循 `project-contract.md` §4，只使用颜色角色变量。

## 没采用的个别数值与做法

- **白底具体灰阶色值（`#171717` / `#737373` / `#a3a3a3`）**：通用层不写具体色值，统一改用颜色角色表达；且 `#a3a3a3` 在白底上约 2.5:1，低于正文 ≥ 4.5:1 底线。
- **Popover `scale(.92)` + 280ms 入场**：比本仓库默认 150ms / `.96` 偏慢，保留后者（`motion-and-polish.md` §3）。
- **触控目标 40×40**：本仓库沿用 WCAG 与平台规范的 44×44px（触屏）/ 24×24px（指针）（`principles.md` §7）。
- **Scrim 26% 作为默认值**：本仓库模态遮罩默认仍为 40–50%（`component-recipes.md` §3）。
