# Prompt · 滚轮计数器（Rolling counter）

> 技法参考 Bencho Block「Rolling counter」（https://bencho.dev/blocks/rolling-counter）：只借鉴「每位一条弹簧滚轮 + 速度模糊 + 进位错峰 + 列宽展开 + 按住加速 / 竖向拖动」的结构与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个「− 数字 +」计数器，范围 0–99999。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 外框：`display: flex; padding: 5px; border-radius: 16px`，底色浅色白 / 深色 `#1c1d20`。
- 加减钮：`40×46`、`border-radius: 11px`，底色浅色 `#f1f1f1` / 深色 `#2a2b2f`，悬停浅色 `#e8e8e9` / 深色 `#333438`；16px 的「−」「+」线形图标（2px 圆头）；`transition: scale 200ms cubic-bezier(0.3, 0.9, 0.4, 1), background-color 160ms`，按下 `scale: 0.9`；到 0 / 99999 时对应按钮禁用（`opacity: 0.4`）。
- 数字区 `role="spinbutton"`、`tabindex="0"`：`height: 46px; padding: 0 14px; border-radius: 8px`、`500 30px/46px Inter`、`letter-spacing: -0.6px`、`tabular-nums`、`cursor: ns-resize`、`touch-action: none`。
- 5 列数字（万、千、逗号、百、十、个）：每列 `height: 46px; overflow: hidden`，宽度 = 一个等宽数字的实测宽（Inter 30px 约 19.2px），逗号列宽同理（约 7px）。列里一条竖向数字条：`0 1 2 … 9 0` 共 11 格、每格 46px，用 `translateY(−p × 46px)` 显示，`p` 是连续值、取模 10（9 → 0 时滚到最后那格 0，再无缝跳回顶部）。
- 只显示需要的位数，多余的列 `width: 0; opacity: 0`；逗号在 ≥ 1000 时出现。`transition: width 320ms cubic-bezier(0.3, 1.2, 0.4, 1), opacity 220ms`，所以新的一位会带点回弹地撑开，整个计数器跟着变宽。

## 滚动
- 数值从 a 变到 b 时，第 i 列（个位 i = 0）转 `floor(b/10^i) − floor(a/10^i)` 格（最多 19 格），加就往上滚、减就往下滚。变化的列按从低到高的顺序每列晚 `45ms` 启动。
- 每列一个弹簧：`a = 500·(目标 − p) − 20.5·v`（`p` 以格为单位；约 19% 过冲、140ms 冲到峰值、450ms 停稳），停稳后把 `p` 折回 0–9。
- 动态模糊：`blur = 0.88 × 速度（px/ms）`，12ms 平滑，低于 0.15px 直接去掉；匀速滚一格时峰值约 0.5px。

## 交互
- 点「+ / −」：立刻 ±1。按住：300ms 后每 100ms 重复一次，按住不到 0.9s 每次 ±1、不到 1.4s 每次 ±2、之后每次 ±20。
- 在数字上按住竖向拖：数值 = 起点值 + `trunc(往上拖的像素 / 12)`，往下拖减少。
- 键盘：数字区 ↑/↓ ±1、PageUp/PageDown ±10、Home/End 到两端；按钮回车 / 空格 ±1。`aria-valuenow`、`aria-valuetext`（带千分位）随数值更新。

## 降级
- `prefers-reduced-motion: reduce`：不滚动、不模糊，数字直接换；列宽与按钮不做过渡。

## 截图参数
- `?roll=ms`：从 999 点一次「+」，按 1/120s 固定步长推进 `ms` 毫秒（缺省 110）：个、十、百三列错峰滚动带模糊，新的千位和逗号正在展开。
