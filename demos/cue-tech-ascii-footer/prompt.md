# Prompt

> 技法参考 Cue 组件 Ascii Wordmark Footer Ripple（https://www.cuedesign.space/?c=cue349），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：极简大圆角产品页脚卡片，包含品牌简介 + 4 列导航链接、带版权与平滑浅/深主题太阳月亮开关的底栏，以及贴底撑满全宽的 2D Canvas 巨幅 ASCII 字符字标 **`Vesper`**——鼠标掠过或点击字标时激发多圈环形字符密度波纹（改变字符阶梯、明暗对比与微幅纵移），底缘叠加 4 层分段 `backdrop-filter` 渐进式柔焦，让巨幅字标柔和融于卡片底部。

## 字体、颜色与浅/深双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600;800` 与 `JetBrains+Mono:wght@500`（在页面中放一个 visually hidden 的 `.af-primer` 同时渲染 `Inter 800` 与 `JetBrains Mono 500`，确保首屏两款字体均真实 `loaded`）。
- 界面字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`；Canvas ASCII 字体：`500 <fontPx>px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`；`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高 / 字距：
  - 品牌名 `.af-brand b`：`17px / normal / 600 / letter-spacing: -0.01em`（`-0.17px`）。
  - 品牌简介 `.af-brand p`：`14px / 1.55 (21.7px) / 400`，`margin-top: 10px; max-width: 260px;`。
  - 列标题 `.af-col h4`：`13px / normal / 500`，`margin-bottom: 14px;`。
  - 列链接 `.af-col a`：`14px / normal / 400`，`margin-bottom: 10px;`。
  - 底栏文字与链接 `.af-bot`：`13px / normal / 400`。
- CSS 变量（严禁使用禁用前缀，统一用 `--page` / `--card` / `--card-border` / `--fg` / `--muted` / `--line` / `--pill` / `--pill-border` / `--knob` / `--icon` / `--accent`）：
  - 浅色主题（默认，`:root`）：`--page: #e9e9eb`、`--card: #fbfbfb`、`--card-border: rgba(0,0,0,0.07)`、`--fg: #111111`、`--muted: #85858c`、`--line: #eeeef0`、`--pill: #ececef`、`--pill-border: rgba(0,0,0,0.05)`、`--knob: #ffffff`、`--icon: #5c5c64`、`--accent: #4f6ef7`。
  - 深色主题（`html.is-dark` 或初始遵循 `prefers-color-scheme: dark`）：`--page: #1a1a1d`、`--card: #0e0e10`、`--card-border: rgba(255,255,255,0.06)`、`--fg: #f2f2f4`、`--muted: #8a8a93`、`--line: #1f1f23`、`--pill: #1d1d21`、`--pill-border: rgba(255,255,255,0.06)`、`--knob: #2f2f35`、`--icon: #d4d4dc`。
  - 过渡：外层背景 `0.9s ease`、卡片背景/描边 `1s cubic-bezier(0.4,0,0.2,1)`、文本与线 `0.8s cubic-bezier(0.4,0,0.2,1)`；链接悬停变 `var(--fg)`；`:focus-visible` 为 `outline: 2px solid var(--accent); outline-offset: 2px;`。

## 布局与精确几何（`1280×800` 封面、`1440×900` 与 `390×844` 零溢出）

- 页面外层 `.af-backdrop`：`min-height: 100dvh; width: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding: 40px 32px 32px; background: var(--page); box-sizing: border-box;`
- 页脚大卡片 `footer.af-foot`：`position: relative; max-width: 1280px; width: 100%; margin: 0 auto; background: var(--card); border: 1px solid var(--card-border); border-radius: 28px; padding: 44px 44px 0; overflow: hidden; isolation: isolate;`
- 顶部导航区 `.af-top`：`display: grid; grid-template-columns: 1.3fr repeat(4, 1fr); gap: 32px;`
  - 品牌列：`Vesper` + `Quiet tools for crews that ship. Draft, test and release in one calm space.`
  - 4 个导航列（同顺序与文案）：
    1. `Platform`：`Features`、`Plans`、`Releases`、`Timeline`
    2. `Studio`：`Story`、`Hiring`、`Media`
    3. `Library`：`Manual`、`Playbooks`、`Forum`
    4. `Policies`：`Security`、`Terms`
- 底栏 `.af-bot`：`display: flex; justify-content: space-between; align-items: center; gap: 16px; border-top: 1px solid var(--line); padding-top: 14px; margin-top: 36px;`
  - 左：`© 2026 Vesper Inc`
  - 右 `.af-r`（`display: flex; align-items: center; gap: 22px;`）：`Blog`、`Source`、`Status`、`Back to top ↑`（按钮样式无背景边框）+ 主题切换开关 `.af-tg`（`58×32px; border-radius: 999px; background: var(--pill); border: 1px solid var(--pill-border);`）。
  - 开关圆钮 `.af-knob`：`position: absolute; top: 2px; left: 2px; width: 26px; height: 26px; border-radius: 50%; background: var(--knob); display: grid; place-items: center; transition: transform 0.55s cubic-bezier(0.34, 1.3, 0.5, 1), background-color 0.8s ease;`，深色态 `translateX(26px)`。内叠两枚 `15×15` 自绘 SVG（太阳与月亮，`grid-area: 1 / 1; stroke: var(--icon); stroke-width: 1.8; fill: none`），切换时执行 `opacity 0.35s` 与 `rotate(±90deg) scale(0.5)` 过渡。
- 巨幅 ASCII 字标容器 `.af-mark`：`position: relative; margin: 6px -44px 0;`
  - `<canvas role="img" aria-label="Vesper" tabindex="0">`：`display: block; width: 100%; touch-action: pan-y;`，CSS 高度动态设为 `Math.round(width * 0.32)`（如宽 `1278px` 时高 `409px`，宽 `1214px` 时高 `388px`，宽 `364px` 时高 `116px`），绘制缓冲乘 `Math.min(devicePixelRatio || 1, 2)`。
- **4 层底部渐进毛玻璃 `.af-pb`**：`position: absolute; left: 0; right: 0; bottom: 0; height: 40%; pointer-events: none;`，内含 4 个 `position: absolute; inset: 0;` 子层（同时写 `-webkit-` 前缀）：
  1. `backdrop-filter: blur(1px)`，`mask-image: linear-gradient(transparent 0%, #000 25%, #000 50%, transparent 75%)`
  2. `backdrop-filter: blur(2.5px)`，`mask-image: linear-gradient(transparent 25%, #000 50%, #000 75%, transparent 100%)`
  3. `backdrop-filter: blur(6px)`，`mask-image: linear-gradient(transparent 50%, #000 75%)`
  4. `backdrop-filter: blur(9px)`，`mask-image: linear-gradient(transparent 70%, #000 100%)`
- **窄屏断点 `@media (max-width: 760px)`**（覆盖 `390×844` 零溢出）：`.af-backdrop { padding: 20px 12px 12px; }`；`.af-foot { padding: 28px 22px 0; border-radius: 22px; }`；`.af-top { grid-template-columns: 1fr 1fr; gap: 26px; }` 且 `.af-brand { grid-column: 1 / -1; }`；`.af-bot { flex-direction: column; align-items: flex-start; }`；`.af-r { gap: 16px; flex-wrap: wrap; }`；`.af-mark { margin: 6px -22px 0; }`。

## 2D Canvas ASCII 采样、波纹物理与 URL 参数

- **离屏字形采样**：`document.fonts.ready` 后在同尺寸离屏 Canvas 用 `800` 字重 `Inter` 绘制 **`Vesper`**（字距 `-0.03em`，总宽缩放至 `cssW * 0.895` 居中，大写字高纵向拉伸至 `cssH * 0.84`，基线落在 `cssH * 0.965`）。按网格步长 `t = clamp((cssW - 364)/(1278 - 364), 0, 1)`、`cellX = 4.6 + t * 2.2`、`cellY = 6.0 + t * 2.8`（字号 `cellY * 0.92`）做中心+四角加权 alpha 采样，映射到 10 级密度字符坡 ` .:-=+*#%@`。
- **字符波纹渲染**：浅色墨色 `rgb(21,21,24)`（静止上限不透明度 `0.27`，波峰增益 `+0.64`），深色墨色 `rgb(242,242,244)`（静止上限 `0.20`，波峰增益 `+0.58`），主题切换时以 `0.85s` cubic ease-in-out 平滑插值。鼠标移动/点击或键盘 `Enter`/`Space` 聚焦画布时推入环形波纹 `{ x, y, t0, amp, speed, band, life }`，单元格按距离波前的衰减余弦扰动字符索引、透明度与微幅纵移，波纹结束后自动停止 rAF 循环。
- **交互与降级**：点击开关或按 `T` 键切换浅/深主题；`Back to top ↑` 平滑回顶并激发画布中心涟漪；`prefers-reduced-motion: reduce` 禁用所有过渡与连续波纹动画。
- **URL 定格参数**：`?theme=light|dark`、`?ripple=1`（按 `s = max(0.55, cssW/1278)` 在 `(36%,46%)`、`(45%,49%)`、`(58%,53%)`、`(66%,55%)` 注入 4 枚定格波纹环）、`?static=1`（跳过过渡并定格当前帧）。封面截取采用 `1280×800` + `?theme=light&ripple=1&static=1`。

English summary: a rounded product footer card (`Inter` 400/500/600/800 + `JetBrains Mono` 500) anchored to the bottom of a `#e9e9eb` (light) / `#1a1a1d` (dark) backdrop (`padding: 40px 32px 32px`, card `max-width: 1280px; border-radius: 28px; padding: 44px 44px 0; background: #fbfbfb` light / `#0e0e10` dark). Top grid (`1.3fr repeat(4, 1fr); gap: 32px`) holds brand `Vesper` + 2-line tagline and 4 navigation columns (`Platform`, `Studio`, `Library`, `Policies`), above a hairline bottom row (`© 2026 Vesper Inc`, `Blog`, `Source`, `Status`, `Back to top ↑`, and a `58×32px` animated sun/moon theme toggle pill, also toggled with `T`). Below sits a full-bleed 2D Canvas (`margin: 6px -44px 0; height = round(width * 0.32)`) rendering `Vesper` as a dense `JetBrains Mono 500` ASCII matrix (` .:-=+*#%@`) sampled from an `Inter 800` offscreen glyph (`width 89.5%`, cap height `84%`, baseline `96.5%`) with interactive pointer-triggered concentric ASCII density ripples and a 4-layer stepped `backdrop-filter` (`1px / 2.5px / 6px / 9px`) progressive bottom blur (`height: 40%`). Responsive 2-column reflow at `≤760px` (`390×844` zero overflow), `prefers-reduced-motion` support, and `?theme=light&ripple=1&static=1` captured at `1280×800`.
