# userinterface-wiki

## 声明 / Notice

- 原作者与链接 / Author & link：Raphael Salaja，[userinterface-wiki](https://github.com/raphaelsalaja/userinterface-wiki)
- 对方许可 / Upstream license：MIT（Copyright (c) 2026 Raphael Salaja）。许可允许改写；本仓库没有复制其文件，仍在此署名。<br>MIT (Copyright (c) 2026 Raphael Salaja). The license permits adaptation; no files are copied here, and attribution is given anyway.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-22，`skills/SKILL.md` 与 `skills/rules/` 全部规则（12 类 152 条）。规则文件面向 React / Motion 的写法不收，只取与框架无关的判据。

## 取用

| 内容 | 落点 |
|---|---|
| 右键 / 上下文菜单不做入场动画，只做退场（`timing-no-entrance-context-menu`、`none-context-menu-entrance`） | `motion-and-polish.md` §1 |
| 退场中的元素关掉交互（`presence-disable-interactions`） | `motion-and-polish.md` §3 |
| 阴影变化不直接过渡 `box-shadow`，放伪元素上过渡透明度（`visual-animate-shadow-pseudo`） | `principles.md` §8 |
| 意图预取：按指针轨迹与键盘焦点临近触发，触屏退化为点按，不全量预取（`prefetch-trajectory-over-hover`、`prefetch-keyboard-tab`、`prefetch-touch-fallback`、`prefetch-use-selectively`） | `principles.md` §8 |

## 已覆盖、未新增

- 时长分档（按压悬停 120–180ms、小状态 180–260ms、上限 300ms）、入场 ease-out / 退场 ease-in / 进度线性、高频与键盘导航不动、错峰上限、按压变形 0.95–1.05、遮罩压暗：`motion-and-polish.md` §1–§3、§6。
- 弹簧用于手势与可打断、保留松手速度：`motion-and-polish.md` §5。
- 按压缩放、同心圆角、`tabular-nums`、`text-wrap: balance / pretty`、`font-display: swap`、小字字距、伪元素扩热区、`:focus-visible` 可见：`principles.md` §3、§7，`motion-and-polish.md` §7。
- 选项尽量少、删掉系统可代办的输入、低频项收起（渐进披露）、延续用户已有习惯、提醒未完成的事、出错保留输入：`ux-flow.md` §3、§4、§6，`vocabulary.md` 渐进式披露。
- 原生 `::selection` 跟主题：`motion-and-polish.md` §9。

## 没采用

- 声音反馈与 Web Audio 合成（`a11y-*`、`appropriate-*`、`impl-*`、`weight-*`、`context-*`、`envelope-*`、`design-*`、`param-*`）：通用层只在 `principles.md` §1 保留「声音默认关」，音色合成参数不收。
- 图标变形（`morphing-*`）：绑定三线 SVG 和 React 状态机，属于具体技法的 demo 级内容。
- 容器宽高动画（`container-*`）：与 `motion-and-polish.md` §1、§3 的 `grid-template-rows` 折叠方案并存会出现两套做法，不收；ResizeObserver 测量只在既有方案不适用时按需引入。
- 字体细节里只对西文排印成立的（旧式数字、斜杠零、分数、光学字号、连续字重、断词两端对齐）：通用层按中文为主的语言环境取舍。
- 阴影方向、分层阴影、按钮六层阴影解剖、纯黑阴影、半透明边框：阴影由项目层 Token 定义，通用层不规定色值和层数。
- `::backdrop`、`::marker` 两种原生伪元素的用法：属于实现细节，不影响可检查的验收项。
- UX 定律里只写成原则的条目（峰终、蔡格尼克、雅各布、波斯特尔、格式塔分组等）与仅限 React 的退场、容器写法（`exit-*`、`presence-*`、`mode-*`、`nested-*`）：不收；能写成检查判据的部分已在 `ux-flow.md` 与 `motion-and-polish.md` §3。
- 命中区最小 32px：低于通用层底线的 44 / 24px 口径，以本仓库为准。
