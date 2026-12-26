# Prompt · 滚轮计数器（Rolling counter）

> 技法参考 Bencho Block「Rolling counter」（https://bencho.dev/blocks/rolling-counter）：只借鉴「每位一条弹簧滚轮 + 速度模糊 + 进位错峰 + 列宽展开 + 按住加速 / 竖向拖动」的结构与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个「− 数字 +」计数器，范围 0–99999。Google Fonts 加载 `Inter:wght@500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 外框：`display: flex; padding: 10px; border-radius: 32px`（`≤ 520px` 窄屏收缩为 `padding: 6px; border-radius: 18px`），底色浅色白 / 深色 `#1c1d20`。
- 加减钮：桌面 `82×92`、`border-radius: 22px`、`32px` 图标（窄屏 `44×52`、`border-radius: 12px`、`18px` 图标），底色浅色 `#f1f1f1` / 深色 `#2a2b2f`，悬停浅色 `#e8e8e9` / 深色 `#333438`；`transition: scale 200ms cubic-bezier(0.3, 0.9, 0.4, 1), background-color 160ms`，按下 `scale: 0.9`；到 0 / 99999 时对应按钮禁用（`opacity: 0.4`）。
- 数字区 `role="spinbutton"`、`tabindex="0"`：桌面 `height: 92px; padding: 0 28px; border-radius: 16px`、`500 62px/92px Inter`、`letter-spacing: -1.4px`（窄屏 `height: 52px; padding: 0 16px; 34px/52px`）、`tabular-nums`、`cursor: ns-resize`、`touch-action: none`。
- 5 列数字（万、千、逗号、百、十、个）：每列高取实时行高 `LINE`（桌面 `92px` / 窄屏 `52px`）、`overflow: hidden`，宽度 = 一个等宽数字的实测宽，逗号列宽同理。列里一条竖向数字条：`0 1 2 … 9 0` 共 11 格、每格高 `LINE`，用 `translateY(−p × LINE)` 显示，`p` 是连续值、取模 10（9 → 0 时滚到最后那格 0，再无缝跳回顶部）。
- 只显示需要的位数，多余的列 `width: 0; opacity: 0`；逗号在 ≥ 1000 时出现。`transition: width 320ms cubic-bezier(0.3, 1.2, 0.4, 1), opacity 220ms ease`（透明度用 CSS 默认 `ease` = `cubic-bezier(0.25, 0.1, 0.25, 1)`，而非线性），所以新的一位会带回弹地撑开，且前半程透明度已迅速升至约 0.80。初始数值为 `95`。

## 滚动
- 数值从 a 变到 b 时，第 i 列（个位 i = 0）转 `floor(b/10^i) − floor(a/10^i)` 格（最多 19 格），加就往上滚、减就往下滚。变化的列按从低到高的顺序每列晚 `45ms` 启动。
- 每列一个弹簧，半隐式欧拉积分：每步先累加动画时钟 `clock += dt × 1000`，当 `clock ≥ 该列起始时刻` 时更新 `v += (500·(目标 − p) − 20.5·v)·dt`、再 `p += v·dt`（`p` 以格为单位；约 19% 过冲、140ms 冲到峰值、450ms 停稳），停稳后把 `p` 折回 0–9。
- 动态模糊：`blur = 0.88 × 速度（px/ms）`，12ms 平滑，低于 0.15px 直接去掉；匀速滚一格时峰值约 0.5px。

## 交互
- 点「+ / −」：立刻 ±1。按住：300ms 后每 100ms 重复一次，按住不到 0.9s 每次 ±1、不到 1.4s 每次 ±2、之后每次 ±20。
- 在数字上按住竖向拖：数值 = 起点值 + `trunc(往上拖的像素 / 12)`，往下拖减少。
- 键盘：数字区 ↑/↓ ±1、PageUp/PageDown ±10、Home/End 到两端；按钮回车 / 空格 ±1。`aria-valuenow`、`aria-valuetext`（带千分位）随数值更新。

## 降级
- `prefers-reduced-motion: reduce`：不滚动、不模糊，数字直接换；列宽与按钮不做过渡。

## 截图参数
- `?roll=ms`（缺省 `110`）：先置为 `999` 并强制一次布局（确保新列与逗号从 `width: 0; opacity: 0` 起过渡），再触发 `999 → 1000` 并取消 rAF，按 `for (t = 0; t < ms; t += 1000/120)` 以 `dt = 1/120s` 固定步长同步推进弹簧（`ms = 110` 共执行 14 步、累计 `116.67ms`；四列起跑时刻分别为个位 `0ms`、十位 `45ms`、百位 `90ms`、千位 `135ms`，定格时个位略过冲至 `0` 上方、十位约 `9.8` 接近 `0`、百位刚起动至约 `9.2` 露底缘、千位尚未开滚仍停在 `0`）；随后用 `document.getAnimations()` 暂停所有 CSS 过渡并将 `currentTime` 设为 `ms`（使新展开的 `0,` 宽度停在 `110/320` 回弹曲线处、透明度停在 `ease(110/220) ≈ 0.80` 接近实黑）。
