---
name: cookie-ui
description: 通用的界面设计与前端实现规范（UI / UX / 动效 / 前端设计），适用于任何 Web 项目：先识别项目自己的设计层（DESIGN.md、Token、组件原语）再套通用默认值；含设计原则、设计词汇表（感觉 → 术语 → 改法，含 AI 界面模式）、组件 7 态配方、动效曲线与进退场矩阵、光学对齐与深浅主题、五项微交互门禁、反 AI 模板味清单、验收量表、参考站实测流程和 demo 库。凡是做页面、组件、弹窗浮层、表单、表格、深浅主题、动效、界面文案、复刻参考站、设计评审或视觉走查都先用它。用户只说「改下样式」「做个页面」「加个弹窗」「感觉粗糙」「太挤」「没重点」「AI 味太重」「make it look better」「polish the UI」也要触发。
---

# cookie-ui

做出层级清楚、输入即刻响应且可打断、状态完整的界面：每条规则带数值或判据，能在代码、截图或 DevTools 里查到「是 / 否」。

本 skill 是**通用层**。项目自己的品牌、Token、原语、门禁是**项目层**；可覆盖的默认值冲突时项目层优先，不可自动覆盖的底线不得静默放宽（`references/project-contract.md` §1）。

## 第 0 步：识别项目层

按 `references/project-contract.md` §2 的顺序找：项目的设计 skill → `DESIGN.md` → Token 文件 → 组件原语 → 设计巡检脚本。读完用一句话复述「层级、主按钮、圆角、动效曲线、深浅主题」再动手。没有项目层时按同文件 §5 处理。

## 第 1 步：查 demo 库

读 `demos/INDEX.md`（软链安装时在本 skill 目录的 `../../demos/`），按标签和技法匹配任务：

- **命中**：从该 demo 的 `index.html` + `prompt.md` 起步，换成项目 Token（`references/demo-library.md` §2）。
- **没命中且是新设计**：按 `references/anti-slop-checklist.md` §6 的两遍法写方案、对照默认值自审，在可并排比较的画板（如 Artideck）出 2～3 个方案给用户选，选定再写代码。

## 第 2 步：判这次是哪类活

| 类型 | 判据 | 起手动作 |
|---|---|---|
| 复刻 | 有参考站的对应界面 | 先查项目层的实测资料；缺数值按 `references/measure-flow.md` 去量，不猜 |
| 新设计 | 没有参考，也没命中 demo | 流程没定先读 `references/ux-flow.md`；再按两遍法出 2～3 个方案，用户选定再写 |
| 修改 | 改已有页面或组件 | 沿用项目现有原语和写法，只在必要处改 |
| 验收 | 走查、评审、出报告 | 直接按 `references/qa-rubric.md` 打分 |

## 第 3 步：按改动内容加载细则

| 要做的事 | 读 |
|---|---|
| 识别项目层、Token 角色名、写 DESIGN.md | `references/project-contract.md` |
| 判断该不该改、怎么写好（手感、排版、色彩、布局、状态、表单、可访问性、性能、文案、自查流程） | `references/principles.md` |
| 定操作流程、减少步骤和决定、确认与撤销、中断后继续、流程走查 | `references/ux-flow.md` |
| 用户只说「挤」「没重点」「脏」「僵」「AI 味」；给别的 agent 下设计指令；AI 界面（输入框、流式、思考、工具步骤、确认卡） | `references/vocabulary.md` |
| 按钮、弹窗、抽屉、浮层、Tooltip、Tab、滑条、输入框、媒体卡、表格、空态、骨架、Toast、工具条；该用哪个组件 | `references/component-recipes.md` |
| 曲线、时长、进退场、悬停时序、弹簧与手势、减少动态、光学对齐、截断、深浅主题坑、滚动条、断点 | `references/motion-and-polish.md` |
| 光标、Tooltip、再点收起、浮层互斥、Esc / 输入法 / 遮罩防误关、死钮 | `references/micro-interactions.md` |
| 模板味、新设计两遍法、素材题材、展示视频、参考站品牌外泄 | `references/anti-slop-checklist.md` |
| 界面图标选库、线宽、尺寸、变体、动效；自绘图标；应用图标与 favicon | `references/icon-design.md` |
| 去参考站实测数值 | `references/measure-flow.md` |
| 找 demo、做 demo、demo 入库 | `references/demo-library.md` |
| 交付前打分 | `references/qa-rubric.md` |

## 底线

通用层区分**可覆盖的默认值**（色值、字体、圆角、间距、视觉尺寸、动效曲线与时长等）与**不可自动覆盖的底线**（对比度、命中区、焦点可见、减少动态、键盘可达，详见 `references/project-contract.md` §1）。底线允许项目层收紧，不能自动放宽；确需例外必须有明确批准，并在项目层写明原因、适用范围和替代措施。

1. **只用语义 Token**：业务样式不写裸色值（压在照片、视频上的固定黑白控件注明 `/* theme: fixed */`）；深浅两套同等达标，改完两套都看。
2. **对比与命中区**：正文 ≥ 4.5:1，大字和图标 ≥ 3:1；指针目标 ≥ 24px、触屏 ≥ 44px。
3. **7 态齐全**：每个交互组件写清 Default / Hover / Active / Focus-visible / Disabled / Loading / 另一主题；每个数据视图写清空、无结果、加载、刷新、失败。
4. **复用原语，不临时发明**：圆角、阴影、浮层、Tooltip、Toast 用项目现成组件；浮层内容到边框净距 ≥ 12px。
5. **五项微交互门禁全过**：Tooltip 与光标、再点收起、浮层一步互斥、Esc / 输入法 / 遮罩防误关、零死钮。
6. **动效克制**：先过三问；默认只动 `transform` / `opacity`（`clip-path`、`mask`、小面积 `filter`、`grid-template-rows` 仅限受控例外，见 `references/motion-and-polish.md` §1）；常规动效 ≤ 300ms（四类合法例外见同节）；尊重减少动态。
7. **光学对齐优先**：以看起来对齐、居中为准；嵌套圆角满足 `内 = 外 − 内边距`；跳动或对列的数字用 `tabular-nums`。
8. **素材有出处、媒体零预拉**：logo 和品牌标只从项目层指定来源取；展示视频首屏 0 字节、不 `loop`；参考站品牌不出现在用户可见处。

## 执行流程

1. **加载**：走完第 0–3 步；需求只有感觉没有术语时，先用 `vocabulary.md` 第 1 节把感觉落到术语。
2. **实现**：在项目现有架构里写；改共享 Token 要同步项目的 Token 测试；样式作用域收口到当前页面，不误伤共享样式。
3. **门禁**：跑项目的类型检查、单测和设计巡检（命令由项目层给出）。
4. **实拍验收**：在真实浏览器里按 `qa-rubric.md` §3 的 7 组状态截图；切主题只改 `<html>` 上的主题属性，不写 `localStorage`；≥ 95 分才交付，附打分卡。
5. **沉淀**：验证过的新配方、新坑、新门禁写回对应的层：跨项目成立的写进本 skill，只对某个项目成立的写进它的项目层，可复用的技法做成 demo；能自动检查的规则落到项目的巡检脚本，skill 只留指针。
