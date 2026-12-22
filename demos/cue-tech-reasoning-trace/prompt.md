# Prompt

> 技法参考 Cue 组件 AI Reasoning Path Trace（https://www.cuedesign.space/?c=cue289），本文按公开预览实测数值重写，代码、文案与 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：AI 推理路径追踪卡片。用户在顶部右侧提问（`Why does the quota badge show 0% for some teams?`），下方展示一段 11 秒自动演进的分支推理过程：顶部为可点击折叠/展开整棵推理树的 `Thinking Ns · M ruled out` / `Thought for 11s · 3 ruled out` 按钮（思考中带流光扫过），主干由 3 个推理步骤与 `7×7px` 圆点、1.5px 竖向主轨构成；步骤 1 与步骤 2 会生出带圆弧 SVG 连线的探索假设，被排除时出现左至右 `1px` 删除线、淡化并附小字原因，随即通过 `grid-template-rows` 自动收拢进对应步骤后的 `2 ruled out` / `1 ruled out` 可展开折叠钮；全部推理完成后，3 枚节点与主竖线平滑转蓝（`#3b6cf6`），下方逐词去模糊浮入最终答案，右下角显示可一键重播的 `Replay` 按钮。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500` 与 `JetBrains+Mono:wght@400`。
- 字体栈：
  - 正文：`--rt-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - 等宽：`--rt-mono: 'JetBrains Mono', ui-monospace, "SF Mono", Menlo, Consolas, monospace;`
- 全部类名用 `.rt-` 前缀、变量用 `--rt-` 前缀；开启 `-webkit-font-smoothing: antialiased`。
- **浅色主题（默认及 `html[data-theme="light"]`）**：
  - `--rt-page-bg: #f3f3f2`、`--rt-card-bg: #ffffff`、`--rt-text: #1d1d22`、`--rt-text-try: #55555e`、`--rt-muted: #8a8a93`、`--rt-subtle: #b0b0b8`、`--rt-bubble-bg: #f4f4f6`、`--rt-rail: #e6e6eb`、`--rt-dot-past: #cfcfd6`、`--rt-dot-active: #1d1d22`、`--rt-dot-won: #3b6cf6`、`--rt-strike: #c4c4cb`、`--rt-focus: #3b6cf6`。
- **深色主题（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）**：
  - `--rt-page-bg: #111114`、`--rt-card-bg: #18181d`、`--rt-text: #f0f0f5`、`--rt-text-try: #b4b4c0`、`--rt-muted: #8e8e9b`、`--rt-subtle: #6e6e7a`、`--rt-bubble-bg: #25252d`、`--rt-rail: #2e2e38`、`--rt-dot-past: #4a4a57`、`--rt-dot-active: #f0f0f5`、`--rt-dot-won: #5b87ff`、`--rt-strike: #585866`、`--rt-focus: #6e96ff`。

## 精确布局与几何（`960×600` 封面、`1440×900` 与 `390×844` 零溢出）

- **舞台** `.rt-stage`：`min-height: 100vh; min-height: 100svh; display: grid; place-items: center; padding: 24px; background: var(--rt-page-bg);`（`@media (max-width: 600px)`：`padding: 12px 10px 28px; align-content: start;`）。
- **白色主卡** `.rt-card`：`width: 100%; max-width: 1392px; min-height: 424px; background: var(--rt-card-bg); color: var(--rt-text); padding: 40px 24px; font-size: 13.5px;`
- **居中对话列** `.rt-col`：`width: 100%; max-width: 600px; margin: 0 auto;`
- **提问气泡** `.rt-you`：`display: flex; justify-content: flex-end; margin-bottom: 28px;`；内含 `<span>`（`background: var(--rt-bubble-bg); color: var(--rt-text); font: 400 14px/21px var(--rt-font); padding: 10px 15px; border-radius: 18px;`），文案：`Why does the quota badge show 0% for some teams?`
- **推理总开关头** `.rt-head`（`<button type="button" aria-expanded="true|false">`）：`display: inline-flex; align-items: center; gap: 7px; font: 400 13px/20px var(--rt-font); color: var(--rt-muted); transition: color 0.2s ease;`
  - 思考中：`<span class="rt-shim">Thinking</span>`（`font-weight: 500`，90° 线性渐变 `var(--rt-muted)` 40% → `var(--rt-text)` 50% → `var(--rt-muted)` 60%，`background-size: 240% 100%`，`1.8s linear infinite`）+ `.rt-sec`（`color: var(--rt-subtle); font-variant-numeric: tabular-nums; /* tnum-checked: plain integer seconds */`）+ `.rt-n`（`· N ruled out`，`color: var(--rt-subtle)`）。
  - 完成后：`Thought for 11s` + `.rt-n` `· 3 ruled out` + `.rt-chev`（`5×5px` 右/下边框 `1.2px solid currentColor; opacity: 0.72;` 展开 `translateY(-1.5px) rotate(45deg)`，折叠 `translateY(-0.5px) rotate(-45deg)`，`transition: transform 0.3s ease`）。
- **推理树折叠壳** `.rt-trace`：`display: grid; grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;`（折叠态 `grid-template-rows: 0fr; opacity: 0; pointer-events: none;`）；内层 `.rt-trace-inner` `min-height: 0; overflow: hidden; padding-top: 14px;`。
- **主步骤组与轨道** `.rt-group`（`position: relative`）：
  - 非末组 `.rt-group.has-next::before`：`position: absolute; left: 5.25px; top: 16px; bottom: -16px; width: 1.5px; background: var(--rt-rail); z-index: 1; transition: background 0.4s ease;`；完成态（`.rt-card.is-won`）变为 `var(--rt-dot-won)`（`#3b6cf6`）。
  - 主步骤 `.rt-step`：`position: relative; padding: 6px 0 6px 24px; font-size: 13.5px; line-height: 20px;`；圆点 `.rt-dot`：`position: absolute; left: 2.5px; top: 12.5px; width: 7px; height: 7px; border-radius: 50%; z-index: 2; background: var(--rt-dot-active); transition: background 0.3s ease;`（历史步 `.is-past` 圆点 `var(--rt-dot-past)` 且文字 `opacity: 0.5`；完成态 `.is-won` 所有圆点 `var(--rt-dot-won)`、文字 `opacity: 1`）。
  - 行内 `<code>`：`font-family: var(--rt-mono); font-size: 0.9em; font-weight: 400; background: transparent;`。
  - 单步排除开关 `.rt-rc`：`display: inline-flex; align-items: center; gap: 6px; margin-left: 8px; font-size: 12px; line-height: 20px; color: var(--rt-subtle);`；展开时 `.rt-chev` 旋转 `translateY(1.5px) rotate(-135deg)` 指向上。
- **排除分支与圆弧 SVG** `.rt-try`：
  - 外层 `display: grid; grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease;`（收起态 `.is-gone`：`0fr; opacity: 0`）。
  - 内层 `.rt-tryin`：`position: relative; padding: 6px 0 6px 44px; font-size: 13.5px; line-height: 20px; color: var(--rt-text-try);`。
  - 圆弧连线 `.rt-branch-svg`：`position: absolute; left: 0; top: 0; width: 34px; height: 24px; overflow: visible;`（`viewBox="0 0 34 24"`），内含 `<path d="M 6 0 L 6 8 Q 6 16 14 16 L 26 16" fill="none" stroke="var(--rt-rail)" stroke-width="1.5" stroke-linecap="round"/>` 与 `<circle cx="30" cy="16" r="2.75" fill="currentColor"/>`（排除态 `.is-ruled` 变为 `var(--rt-dot-past)`）。同组有多条展开分支时，除最后一条外在 `.rt-tryin::before` 绘 `left: 5.25px; top: 0; bottom: 0; width: 1.5px; background: var(--rt-rail);` 衔接下一条。
  - 排除态文字块 `.rt-try-txt`：`opacity: 0.48`；假设名 `.rt-t`（`display: inline-block; position: relative`）在 `.is-thru` 态由 `::after` 绘 `top: 52%; height: 1px; background: var(--rt-strike)` 从左至右 `scaleX(0→1)` `0.45s`；下方原因 `.rt-reason`：`display: block; font-size: 12px; line-height: 18px; color: var(--rt-muted);`。
- **最终答案** `.rt-ans`：`margin: 20px 0 0; padding-left: 24px; font-size: 14.5px; line-height: 23.925px; color: var(--rt-text);`（逐词 `.rt-w` 以 `0.4s` 去模糊浮入，每词错峰 `28ms`）。
- **重播按钮** `.rt-replay`：`display: block; margin: 36px 0 0 auto; font: 500 12px/15px var(--rt-font); color: var(--rt-subtle);` 文案 `Replay`。

## 完整文案与 11.1s 时间线

1. **步骤 1**（`200ms`）：`Inspecting the usage badge`（`2 ruled out`）
   - 分支 1a（`1200ms` 出现，`2400ms` 排除，`3500ms` 收拢）：`Wrong billing cycle?` / `all seats share UTC monthly resets`
   - 分支 1b（`2700ms` 出现，`3900ms` 排除，`5000ms` 收拢）：`An enterprise override?` / `no custom limits were applied`
2. **步骤 2**（`5850ms`）：`The badge mounts before telemetry arrives`（`1 ruled out`）
   - 分支 2a（`6850ms` 出现，`8050ms` 排除，`9150ms` 收拢）：`A stale edge cache?` / `responses bypass CDN on every load`
3. **步骤 3**（`10000ms`）：`<code>formatUsage</code> turns null into 0%`
4. **完成**（`11100ms`）：`Thought for 11s · 3 ruled out`，蓝轨点亮，输出答案：
   `The badge mounts before the workspace metrics load, and <code>formatUsage</code> renders a missing total as 0%. Show a placeholder shimmer until data arrives, and retain the previous reading if the fetch fails.` + `Replay`。

## 交互、无障碍与 URL 参数

- 点击 `.rt-head` 展开/折叠整棵推理树；点击各步骤旁的 `2 ruled out` / `1 ruled out` 按钮可独立展开/折叠该步的排除假设；点击 `Replay` 重播全流程。所有按钮具备 `:focus-visible` 轮廓与同步 `aria-expanded`。
- `@media (prefers-reduced-motion: reduce)`：禁用扫光与位移动画，默认直接呈现完成态。
- URL 参数：`?state=thinking|done|collapsed`、`?ruled=open|closed`、`?theme=light|dark`、`?static=1`（冻结动画与过渡）。封面截图采用 `960×600`（缩放至 `1280×800`）与 `?state=done&ruled=open&theme=light&static=1`。

English summary: a single-file HTML AI reasoning path trace card (`Inter` 400/500 + `JetBrains Mono` 400 via Google Fonts, `.rt-*` / `--rt-*`, light `#f3f3f2`/`#ffffff` and dark `#111114`/`#18181d` themes). A `max-width: 600px` centered column inside a `max-width: 1392px` card (`padding: 40px 24px`) displays a right-aligned user prompt bubble (`Why does the quota badge show 0% for some teams?`), a collapsible `Thinking Ns` / `Thought for 11s · 3 ruled out` toggle header, and a 3-step vertical rail (`1.5px`, `7×7px` dots centered at `x=6px`) that animates over `11.1s`: exploring curved SVG branch hypotheses (`Wrong billing cycle?`, `An enterprise override?`, `A stale edge cache?`), striking them out with muted reasons, and collapsing them via `grid-template-rows` into per-step `2 ruled out` / `1 ruled out` disclosure toggles. On completion, the rail and dots turn `#3b6cf6`, the answer (`The badge mounts before the workspace metrics load, and formatUsage renders a missing total as 0%...`) streams in word-by-word, and a bottom-right `Replay` button restarts the sequence. Captured at `960×600` (`1280×800` PNG) with `?state=done&ruled=open&theme=light&static=1`.
