# Prompt

> 技法参考 Cue 组件 Morphing Pop Like Heart（https://www.cuedesign.space/?c=cue375），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中展示的橡胶弹跳点赞胶囊按钮。未赞时呈紧凑圆形空心心形，悬停或聚焦浮现柔粉光晕与下方深色操作提示胶囊；点击点赞时实心粉红心形以面积守恒的挤压拉伸弹跳（squash & stretch pop）形变浮现，同时右侧计数槽以 CSS Grid `0fr → 1fr` 平滑撑开胶囊并令数字 `1` 向上滑入，柔粉光晕随之由正圆延展为圆润胶囊，下方提示同步切换为 `Remove`。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 精确字号 / 字重 / 行高 / 字距（桌面与 `640×400` 封面一致，`≤480px` 等比收小）：
  - 计数数字 `.lkh-digit`（`1`）：`68px` / `500` / `92px` / `normal` / `font-variant-numeric: tabular-nums`（窄屏 `46px / 62px`）。
  - 下方悬浮提示 `.lkh-tip`（未赞 `Love`，已赞 `Remove`）：`42px` / `500` / `50px` / `normal`（窄屏 `28px / 34px`）。
- 浅色主题（默认）：
  - 舞台背景 `#f4f4f5`；
  - 未赞心形色 `#5f5f66`；
  - 强调 / 已赞 / 悬停心形与数字色 `#f5157a`；
  - 悬停柔粉光晕背景 `#fde3ee`；
  - 下方悬浮提示背景 `#1b1b1e`、文字 `#ffffff`；
  - `:focus-visible` 焦点环：`2px solid #f5157a`，`outline-offset: 4px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 舞台背景 `#111113`，未赞心形 `#a1a1aa`，强调/已赞色 `#ff3b8d`，悬停光晕 `rgba(255, 59, 141, 0.18)`，提示底 `#f4f4f5`、提示字 `#18181b`，焦点环 `#ff3b8d`。

## 结构与精确几何（1440×900 与 390×844 零横向滚动）

- 全屏居中舞台 `.lkh-stage`：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; background: var(--stage-bg);`
- 外包容器 `.lkh-wrap`：`position: relative; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 52px;`（让按钮与下方提示整体在视口中光学居中）。
- 胶囊按钮 `<button class="lkh-btn" type="button" aria-pressed="false" aria-describedby="likeTip" aria-label="Love, 0 loves">`：
  - `position: relative; height: 162px; padding: 0 36px; border: 0; border-radius: 999px; background: transparent; color: var(--idle-fg); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: color 0.2s ease, transform 0.12s cubic-bezier(0.2, 0, 0, 1);`（`≤480px` 为 `height: 112px; padding: 0 24px;`）。
  - 心形图标盒 `.lkh-icon` 为 `90×90px`（窄屏 `60×60px`），已赞态 `.lkh-count-wrap` 展开 `margin-left: 26px`（窄屏 `18px`），下方提示 `.lkh-tip` 位于 `top: calc(100% + 22px)`、`padding: 14px 28px`、`border-radius: 20px`。
  - 悬停（`@media (hover: hover) and (pointer: fine)`）、`.is-liked`、`.is-hovered` 或 `:focus-visible` 时，颜色切为 `var(--heart-fg)`；`:active` 时 `transform: scale(0.94)`。
- 柔粉光晕 `.lkh-halo`（按钮第 1 个子元素，`aria-hidden="true"`）：
  - `position: absolute; inset: 0; border-radius: 999px; background: var(--halo-bg); opacity: 0; scale: 0.7; pointer-events: none; transition: opacity 0.22s ease, scale 0.32s cubic-bezier(0.2, 0.9, 0.3, 1.25);`
  - 悬停、`:focus-visible` 或 `.is-hovered` 时：`opacity: 1; scale: 1;`（在 `?state=hover-liked&static=1` 下形成包围心形与数字 `1` 的 `104.5×72` 柔和粉红 `#fde3ee` 胶囊）。
- 心形图标盒 `.lkh-icon`（按钮第 2 个子元素，`40px × 40px; flex-shrink: 0; position: relative; z-index: 1;`）：
  - 内叠两枚自绘饱满圆润心形 SVG（`width: 40px; height: 40px; viewBox="0 0 24 24"`，心形外轮廓宽约 `20` 单位、高约 `17.75` 单位，居中 `d="M12 20.5C12 20.5 2 14.3 2 8.15C2 4.95 4.45 2.75 7.3 2.75C9.25 2.75 10.95 3.75 12 5.45C13.05 3.75 14.75 2.75 16.7 2.75C19.55 2.75 22 4.95 22 8.15C22 14.3 12 20.5 12 20.5Z"`）：
    1. 空心轮廓 `.lkh-outline`：`fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"`，已赞时 `opacity: 0; transform: scale(0.82);`；
    2. 实心弹跳层 `.lkh-filled-wrap`（内含 `fill="currentColor"` 实心心形 SVG）：未赞时 `opacity: 0; transform: scale(0);`，已赞时 `opacity: 1; transform: scale(1);`，点击点赞触发 `lkh-pop 640ms linear 1` 挤压拉伸关键帧（`0% scale(0.18)` → `14% scale(1.30, 0.78)` → `28% scale(0.84, 1.24) translateY(-3px)` → `44% scale(1.13, 0.91)` → `60% scale(0.95, 1.06)` → `76% scale(1.03, 0.98)` → `88% scale(0.99, 1.01)` → `100% scale(1)`）。
- 计数伸缩槽 `.lkh-count-wrap`（按钮第 3 个子元素）：
  - `display: grid; grid-template-columns: 0fr; margin-left: 0; overflow: hidden; transition: grid-template-columns 0.34s cubic-bezier(0.22, 1, 0.36, 1), margin-left 0.34s cubic-bezier(0.22, 1, 0.36, 1);`
  - `.is-liked` 时 `grid-template-columns: 1fr; margin-left: 12.8px;`；
  - 内层 `.lkh-count-inner`（`min-width: 0; overflow: hidden;`）包着数字 `.lkh-digit`（`1`），入场播放 `lkh-in-up 0.38s cubic-bezier(0.22, 1, 0.36, 1)`（自下方 `55%` 微缩上浮淡入），退场播放 `0.24s` 下沉淡出。
- 悬浮提示 `.lkh-tip`（`role="tooltip"`，紧随按钮之后）：
  - `position: absolute; left: 50%; top: calc(100% + 10px); transform: translateX(-50%); translate: 0 -5.4px; opacity: 0; pointer-events: none; white-space: nowrap; background: var(--tip-bg); color: var(--tip-fg); font-size: 23.04px; font-weight: 500; line-height: 27.648px; padding: 6.912px 13.824px; border-radius: 10.368px; transition: opacity 0.16s ease, translate 0.2s ease;`
  - 悬停、`:focus-visible` 或 `.is-hovered` 时：`opacity: 1; translate: 0 0;`（精确距按钮底边 `10px`，提示整体宽约 `116px`、高 `41.5px`，无小三角尖，纯圆角深色药丸）。

## 交互、键盘、减少动态与截图参数

- 点击按钮（或聚焦后按 `Enter`/`Space`）可反复中断切换未赞/已赞，立即清理动画类并 reflow 重播；`aria-pressed`、`aria-label`（`Love, 0 loves` ↔ `Remove love, 1 love`）与提示文案（`Love` ↔ `Remove`）同步更新；按 `Escape` 可关闭悬浮提示。
- `prefers-reduced-motion: reduce`：移除挤压拉伸弹跳、数字位移与光晕缩放，仅保留 `0.15s` 透明度/颜色过渡。
- URL 参数支持：
  - `?state=idle|liked|hover-idle|hover-liked`（默认 `liked`，无 `&static=1` 时加载 `450ms` 后自动从空心弹跳演示到已赞态；`hover-liked` 同时激活 `.is-liked` 与 `.is-hovered` 显示柔粉胶囊光晕、实心粉心、`1` 与下方深色 `Remove` 提示胶囊）；
  - `?static=1`（冻结入场动画直接落定终态）；
  - `?theme=light|dark`（可选覆盖主题）。
- 封面截图配置：`640×400` 视口（`2×` → `1280×800`）+ `?state=hover-liked&static=1`。

English summary: a centered morphing pop-like pill button (`Inter` 400/500, light stage `#f4f4f5`, dark stage `#111113`). The button is `72px` tall with `0 16px` padding and `999px` radius (`72×72` idle circle, expanding smoothly via CSS Grid `0fr → 1fr` + `margin-left: 12.8px` over `0.34s cubic-bezier(0.22,1,0.36,1)` to `104.5×72` when liked). Inside sits a `40×40` heart icon box swapping a `#5f5f66` outline heart (`stroke-width: 1.9`) for a `#f5157a` filled heart that plays a `640ms` area-preserving squash-and-stretch pop keyframe, alongside a `30.4px/42.56px` `500` `tabular-nums` counter `1` that slides up in `0.38s`. On hover/focus (or `.is-hovered`), a `#fde3ee` pill halo scales from `0.7 → 1` (`0.32s cubic-bezier(0.2,0.9,0.3,1.25)`) behind the button and a `#1b1b1e` pill tooltip (`23.04px/27.648px`, `500`, `padding: 6.912px 13.824px`, `border-radius: 10.368px`, no arrow) appears `10px` below showing `Love` (idle) or `Remove` (liked). Supports interruptible clicks, keyboard activation + `Escape` tooltip dismiss, dark mode, reduced-motion fallback, and `?state=hover-liked&static=1` captured at `400×250`.
