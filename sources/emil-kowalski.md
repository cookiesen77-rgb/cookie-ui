# Emil Kowalski

## 声明 / Notice

- 原作者与链接 / Author & link：Emil Kowalski，[skill 仓库](https://github.com/emilkowalski/skills)（`emil-design-eng`）；文章 https://emilkowal.ski/ui/7-practical-animation-tips 、`/you-dont-need-animations`、`/building-a-drawer-component`、`/building-a-toast-component`、`/the-magic-of-clip-path`、`/developing-taste`
- 对方许可 / Upstream license：skill 仓库 MIT（Copyright (c) 2026 Emil Kowalski），可改写；个人网站文章未声明许可证，按保留所有权利处理。<br>The skill repository is MIT (Copyright (c) 2026 Emil Kowalski) and may be adapted; the website articles declare no license and are treated as all rights reserved.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-18。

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

## 没采用

- blur 上限 20px：通用层保持更严的 8px。
