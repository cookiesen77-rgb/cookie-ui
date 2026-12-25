# Emil Kowalski

## 声明 / Notice

- 原作者与链接 / Author & link：Emil Kowalski，[skill 仓库](https://github.com/emilkowalski/skills)（`emil-design-eng`、`gestures`、`break-ui`、`apple-design`、`animate`）；文章 https://emilkowal.ski/ui/7-practical-animation-tips 、`/you-dont-need-animations`、`/building-a-drawer-component`、`/building-a-toast-component`、`/the-magic-of-clip-path`、`/developing-taste`
- 对方许可 / Upstream license：skill 仓库 MIT（Copyright (c) 2026 Emil Kowalski），可改写；个人网站文章未声明许可证，按保留所有权利处理。<br>The skill repository is MIT (Copyright (c) 2026 Emil Kowalski) and may be adapted; the website articles declare no license and are treated as all rights reserved.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-18（`emil-design-eng`；同日第二轮读 `gestures`、`break-ui` 的 SKILL.md 与 CATALOG.md）；2026-12-19 第三轮读 `apple-design` 的 SKILL.md、`animate` 的 SKILL.md 与 RECIPES.md。

## 取用

| 内容 | 落点 |
|---|---|
| 频次四档；键盘触发的动作不动画 | `motion-and-polish.md` §1 |
| 时长表：按压 100–160ms、Tooltip 125–200ms、下拉 150–250ms、弹窗 / 抽屉例外到 500ms | `motion-and-polish.md` §2 |
| 曲线：强 ease-out `(.23,1,.32,1)`、强 ease-in-out `(.77,0,.175,1)`、iOS 抽屉 `(.32,.72,0,1)` 500ms | `motion-and-polish.md` §2 |
| 模态保持中心原点、Popover 用组件库的 transform-origin 变量；Tooltip 组内跳过延迟和动画 | `motion-and-polish.md` §3 |
| 不对称时序（按住慢、松手快）；动效气质与产品一致 | `motion-and-polish.md` §2 |
| Toast 堆叠 `scale(1 − 0.05n)`、400ms `ease`；速度阈值 0.11；抽屉滚到顶才可拖、滚动后 100ms | `motion-and-polish.md` §3、§5 |
| clip-path 技法（Tab 换色、按住删除、入视口揭示、对比滑块） | `motion-and-polish.md` §5 |
| Motion 14.2 起简写属性硬件加速，layout 动画等仍在主线程（修正了旧条目） | `principles.md` §8 |
| 慢放 2–5 倍、隔天复看；评审用「Before / After / Why」表 | `motion-and-polish.md` §5、`principles.md` §10 |
| `gestures`：按住期间无 transition、直接写 transform、`touch-action` 只放行非拖拽轴；松手按距离 40–50% 或速度提交 | `motion-and-polish.md` §5 |
| `gestures`：联动值由拖拽进度推导；沿进场轴退场；抽屉内控件不起拖、单轴滚动子区只屏蔽该轴 | `motion-and-polish.md` §5 |
| `gestures`：悬浮小抽屉不用 500ms 贴边 sheet 时长；减少动态下保留跟手、去掉惯性与回弹 | `motion-and-polish.md` §1、§6 |
| `break-ui`：边界值须真实可能或取 schema 上限、从数据入口注入、按真实容器宽 / 320px / 最宽各看；可选字段缺失、头像失败、恰好 1 条 | `principles.md` §6 |
| `break-ui`：认对象的名称换行不省略；固定尺寸件 `flex-shrink: 0`、可折行的行顶对齐 | `motion-and-polish.md` §8 |
| `apple-design`：松手速度交给弹簧做初速，相对速度 = 速度 / 剩余距离 | `motion-and-polish.md` §5 |
| `apple-design`：从第一次移动起并行识别手势、意图明确后取消其余的（与本仓库实践中的长按起抓、抓住后拦滚动合写） | `motion-and-polish.md` §5 |
| `animate`：用户在读或操作的数据不为装饰而动，跟随指针类效果只放营销区；入视口揭示只播一次 | `motion-and-polish.md` §1 |
| 文章 `/the-magic-of-clip-path` 的「Tabs transition」示例（2026-12-26 实测）：两层同构列表、上层 `clip-path: inset(0 R% 0 L% round 17px)` 只露选中项，`transition: clip-path .25s ease`，慢放档 1.5s；标签高 34px、左右 16px、强调蓝 `#2090ff` | `demos/emil-clip-path-tabs` |

## 没采用

- blur 上限 20px：通用层保持更严的 8px。
- `apple-design` 的动量投影公式、按下即反馈、橡皮筋公式、X / Y 分轴弹簧、多感官反馈同帧、低频摆动与减少透明：通用层已有同义条目，不重复。
- `apple-design`「入场出场时让模糊半径和缩放一起动」：与本仓库「`backdrop-filter` 不做动画」冲突，不采用。
- `apple-design` 的弹簧阻尼比 / 响应时间表：与现有 `bounce` + 时长写法等价；排版条目已由 `principles.md` §3 与 `motion-and-polish.md` §7 覆盖；八项设计原则是方法论，不是可检查的判据。
- `animate` 的工具选择、手风琴直接动 `height`、具体组件库推荐：与现有 `grid-template-rows` 做法和「不进选型」的规矩不符。
- `gestures` 里推荐具体抽屉组件库、Motion 拖拽属性写法：属于选型与 API，不进通用判据。
- `break-ui` 的「Demo / Worst case」切换条与报告格式：是该 skill 的工作流，通用层只取判据；示例人名、邮箱不搬。
