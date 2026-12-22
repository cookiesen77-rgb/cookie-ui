# Prompt

> 技法参考 Cue 组件 Blue Shade Star Rating（https://www.cuedesign.space/?c=cue342），本文按公开预览实测数值重写，代码与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中展示的蓝阶星级评分滑动条组件。控件由一枚宽 `min(400px, 100%)`、高 `52px`、圆角 `16px` 的圆角轨道与下方两端微弱辅助标签（`Not really` / `Spot on`）组成。轨道内分布 5 枚等距五角星，点击或左右连续拖拽时，左侧蓝阶渐变填充条按指数阻尼丝滑跟随指针位置，并随星级从 1 星到 5 星实时跨 5 档蓝阶线性插值加深色相；填充条扫过某颗星的中点（`cur >= i - 0.5`）时，该星以弹性过冲曲线放大至 `1.15×` 并切换为纯白色。

## 字体与双主题色值

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，`html, body` 开启 `-webkit-font-smoothing: antialiased;`。
- 端点标签 `.rating-labels`：`font-size: 12px; font-weight: 400; line-height: normal;`（Inter 12px 实测高 `15px`）。
- 颜色 Token（统一使用 `--bg` / `--fg` / `--track` / `--star-off` / `--star-on` / `--label` / `--focus` 语义变量）：
  - **浅色主题**（`:root` 默认及 `html[data-theme="light"]`）：
    - `--bg: #ffffff`、`--fg: #0b0b0b`、`--track: #f2f2f0`、`--star-off: #c9c9c6`、`--star-on: #ffffff`、`--label: #9a9a9a`、`--focus: #2f6bff`。
  - **深色主题**（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）：
    - `--bg: #0e0e10`、`--fg: #f2f2f4`、`--track: #1d1d21`、`--star-off: #4a4a52`、`--star-on: #ffffff`、`--label: #8e8e96`、`--focus: #60a6ff`。
- **5 档蓝阶渐变色标**（`linear-gradient(90deg, left 0%, right 100%)`，随当前连续值 `cur ∈ [1, 5]` 逐通道 RGB 线性插值并四舍五入）：
  - `1` 星（宽 `20%`）：`rgb(176, 218, 255)`（`#b0daff`）→ `rgb(176, 218, 255)`（`#b0daff`）
  - `2` 星（宽 `40%`）：`rgb(176, 218, 255)`（`#b0daff`）→ `rgb(118, 184, 255)`（`#76b8ff`）
  - `3` 星（宽 `60%`）：`rgb(153, 204, 255)`（`#99ccff`）→ `rgb(64, 140, 255)`（`#408cff`）
  - `4` 星（宽 `80%`）：`rgb(96, 166, 255)`（`#60a6ff`）→ `rgb(47, 107, 255)`（`#2f6bff`）
  - `5` 星（宽 `100%`）：`rgb(57, 127, 255)`（`#397fff`）→ `rgb(38, 72, 232)`（`#2648e8`）

## 布局与精确几何（`640×400` 封面与 `1440×900` / `390×844` 零溢出）

- 舞台 `.stage`：`min-height: 100vh; min-height: 100dvh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 56px 16px; background: var(--bg); color: var(--fg); box-sizing: border-box;`
- 外壳 `.rating-wrap`：`width: min(400px, 100%);`（`1440×900` 下 `400×75` 居中于 `(520, 412.5)`；`390×844` 下 `358×75` 居中于 `(16, 384.5)`，零横向溢出）。
- 滑动轨道 `.rating-bar`（`role="slider"`, `tabindex="0"`, `aria-label="Rating"`, `aria-valuemin="1"`, `aria-valuemax="5"`, `aria-valuenow`, `aria-valuetext="<n> out of 5 stars"`）：
  - `position: relative; width: 100%; height: 52px; border-radius: 16px; background: var(--track); overflow: hidden; cursor: pointer; touch-action: none; user-select: none; outline: none;`
  - `:focus-visible`：`box-shadow: 0 0 0 2px var(--focus);`
- 蓝阶填充条 `.rating-fill`：
  - `position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 16px; pointer-events: none;`
  - 宽度由 JS 设为 `(cur / 5) * 100%`（4 星时 `80%`，即 `400px` 轨道下 `320px`），背景为 `linear-gradient(90deg, ...)`。
- 五星层 `.rating-stars`：
  - `position: absolute; inset: 0; display: flex; justify-content: space-around; align-items: center; pointer-events: none;`
  - 5 个 `<span class="star">`：`display: grid; transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1);`；激活态 `.star.on`：`transform: scale(1.15);`（当 `cur >= i - 0.5` 时挂 `.on`，`i = 1..5`）。
  - 每颗星内嵌 `22×22` 自绘柔角五角星 `<svg viewBox="0 0 24 24" aria-hidden="true">`（`display: block; width: 22px; height: 22px; fill: var(--star-off); transition: fill 0.2s;`，`.star.on svg`：`fill: var(--star-on);`），推荐平滑五角星路径：`M11.56 3.48Q12 2.55 12.44 3.48L14.59 8Q14.76 8.35 15.14 8.4L20.11 9.05Q21.13 9.18 20.38 9.89L16.75 13.33Q16.47 13.6 16.54 13.98L17.45 18.91Q17.64 19.92 16.74 19.43L12.34 17.03Q12 16.85 11.66 17.03L7.26 19.43Q6.36 19.92 6.55 18.91L7.46 13.98Q7.53 13.6 7.25 13.33L3.62 9.89Q2.87 9.18 3.89 9.05L8.86 8.4Q9.24 8.35 9.41 8Z`。
- 端点标签 `.rating-labels`：
  - `display: flex; justify-content: space-between; margin: 8px 2px 0; font-size: 12px; font-weight: 400; line-height: normal; color: var(--label);`
  - 左端文案：`Not really`；右端文案：`Spot on`。

## 交互、阻尼物理、无障碍与 URL 参数

- **指针点击与拖拽**：通过 `pointerdown`（`setPointerCapture`）+ `pointermove` 计算 `frac = clamp((clientX - rect.left) / rect.width, 0, 1)`，拖拽中连续追踪 `target = clamp(frac * 5, 1, 5)`；松手（`pointerup` / `pointercancel`）落档 `value = clamp(Math.ceil(frac * 5), 1, 5)` 并更新 `aria-valuenow` 与 `aria-valuetext`。
- **帧率无关指数跟随**：`requestAnimationFrame` 中按 `alpha = 1 - Math.pow(1 - 0.22, dt / 16.6667)` 逼近 `cur += (target - cur) * alpha`，误差 `< 0.002` 时吸附并停帧，随时可被新输入打断。
- **键盘导航**：聚焦 `.rating-bar` 后支持 `ArrowRight`/`ArrowUp`（+1）、`ArrowLeft`/`ArrowDown`（-1）、`Home`（1）、`End`（5）以及数字键 `1`–`5`。
- **减少动态降级**：`@media (prefers-reduced-motion: reduce)` 移除星标 `transition`，JS 直接同步 `cur = target`。
- **URL 参数**：`?value=1..5`（默认 `4`）、`?theme=light|dark`（未传时随系统偏好）、`?static=1`（禁用首帧与过渡动画直达目标态）。封面截取采用 `640×400`（缩放 2× 输出 `1280×800`）+ `?value=4&theme=light&static=1`。

English summary: a centered single-file HTML blue-shade star rating slider (`Inter` 400 loaded via Google Fonts) inside a `min(400px, 100%)` wrapper (`padding: 56px 16px` stage, `#ffffff` light / `#0e0e10` dark). The `52px`-tall `16px`-radius track (`#f2f2f0` light / `#1d1d21` dark, `role="slider"`, `focus-visible` `2px` blue ring) contains an animated blue linear-gradient fill bar whose width equals `(cur / 5) * 100%` and whose left/right RGB stops smoothly interpolate across 5 blue shades (`1`: `#b0daff→#b0daff`, `2`: `#b0daff→#76b8ff`, `3`: `#99ccff→#408cff`, `4`: `#60a6ff→#2f6bff`, `5`: `#397fff→#2648e8`) using frame-normalized exponential damping (`0.22` per 60fps frame). Five evenly spaced `22×22` self-authored soft-cornered SVG stars (`#c9c9c6` off / `#ffffff` on) pop to `scale(1.15)` via `0.35s cubic-bezier(0.3, 1.8, 0.5, 1)` once `cur >= i - 0.5`. Endpoint labels (`Not really` / `Spot on`, `12px`, `#9a9a9a` light / `#8e8e96` dark) sit `margin: 8px 2px 0` underneath. Supports continuous pointer drag + snap on release, keyboard arrows/Home/End/1–5, `prefers-reduced-motion`, dual themes, and `?value=4&theme=light&static=1` captured at `640×400`.
