# 光学唱片磁吸换碟播放器（Optical Disc Magnetic Swap Player）

原生单文件 HTML/CSS/JS 实现（零外部 JS/CSS CDN、零外链图片/图标），参考 `21ar/open-ui` 条目 `Disc Drag Onto Player Swap`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0734/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名、真实艺人或专辑名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，带 `&display=swap`，禁 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`（专用于 `04:18` 等曲目时长显示，天然等宽避免冒号撑开）
- 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 页面含 `.sr-only` 预热节点覆盖全部 6 个字重，并在脚本中调用 `document.fonts.load(...)` 确保全部 `loaded`。

## 2. 颜色令牌（浅 / 深双主题）

按 `:root, html[data-theme="light"]`（默认浅色）、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`（自动深色）、`html[data-theme="dark"]`（强制深色）三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 及 `?static=1`（严禁读取其他主题查询参数）。所有类名前缀统一使用 `.dps-`，变量名仅使用语义化短名（`--bg`、`--deck-bg`、`--fg` 等）。

**浅色主题 (`light`)**：
- `--bg: #F0F2F5`、`--deck-bg: #FFFFFF`、`--well-bg: #E9ECF1`、`--tray-bg: #F4F6F8`
- `--btn-bg: #EEF1F5`、`--btn-hover: #E2E6ED`、`--btn-active-bg: #111827`、`--btn-active-fg: #FFFFFF`
- `--border: rgba(15, 23, 42, 0.10)`、`--fg: #111827`、`--fg-muted: #525B6B`、`--well-fg: #FFFFFF`
- `--focus-ring: rgba(2, 132, 199, 0.45)`、`--ambient-opacity: 0.24`
- `--shadow-deck: 0 2px 6px rgba(15, 23, 42, 0.06), 0 18px 40px -12px rgba(15, 23, 42, 0.16)`
- `--shadow-well: inset 0 2px 8px rgba(15, 23, 42, 0.14)`
- `--shadow-disc: 0 10px 24px rgba(15, 23, 42, 0.24), 0 2px 6px rgba(15, 23, 42, 0.16)`
- `--shadow-mini: 0 2px 6px rgba(15, 23, 42, 0.18)`

**深色主题 (`dark`)**：
- `--bg: #0B0C0E`、`--deck-bg: #16181C`、`--well-bg: #0F1114`、`--tray-bg: #1A1C21`
- `--btn-bg: #23262D`、`--btn-hover: #2D313B`、`--btn-active-bg: #F3F4F6`、`--btn-active-fg: #111827`
- `--border: rgba(255, 255, 255, 0.09)`、`--fg: #F3F4F6`、`--fg-muted: #9CA3AF`、`--well-fg: #F8FAFC`
- `--focus-ring: rgba(56, 189, 248, 0.50)`、`--ambient-opacity: 0.34`
- `--shadow-deck: 0 2px 8px rgba(0, 0, 0, 0.48), 0 20px 44px -12px rgba(0, 0, 0, 0.65)`
- `--shadow-well: inset 0 2px 10px rgba(0, 0, 0, 0.55)`
- `--shadow-disc: 0 12px 28px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.40)`
- `--shadow-mini: 0 3px 8px rgba(0, 0, 0, 0.45)`

## 3. 原创 5 张虚构光学唱片数据集

全部 5 张唱片零外链图，采用 12 段 `conic-gradient(from 0deg, c0 0deg, c1 34deg, c2 64deg, c3 88deg, c1 118deg, c4 156deg, c0 184deg, c2 222deg, c3 254deg, c1 286deg, c4 326deg, c0 360deg)` 模拟拉丝光学高光，叠加同心微音轨纹路与内联几何 SVG 封面徽标（`viewBox="0 0 28 28"`）：
0. **`Silver`** — `Glass Meridian` / `Kora Vane` / `03:42` / `accent: #6D7684` / `colors: [#2F343D, #D9DFE8, #6D7684, #F4F7FA, #3B414D]` / `sleeveBg: [#2A2F38, #596272]` / SVG：3 道错位同心半圆弧
1. **`Cerulean`（默认加载）** — `Tidal Drift` / `Soren Hale` / `04:18` / `accent: #0284C7` / `colors: [#0B1F4B, #0284C7, #38BDF8, #1D4ED8, #064E74]` / `sleeveBg: [#082454, #0284C7]` / SVG：折射菱形棱镜（`polygon points="14,5 22.5,14 14,23 5.5,14"` 加十字轴线）
2. **`Violet`** — `Nocturne Pulse` / `Mina Solis` / `03:55` / `accent: #7C3AED` / `colors: [#1E1548, #6D28D9, #A78BFA, #312E81, #4C1D95]` / `sleeveBg: [#231651, #6D28D9]` / SVG：双交叉倾斜椭圆星环与中心实圆
3. **`Emerald`** — `Moss Telemetry` / `Lukas Vermeer` / `05:04` / `accent: #059669` / `colors: [#072E24, #059669, #6EE7B7, #065F46, #10B981]` / `sleeveBg: [#06372A, #059669]` / SVG：阶梯几何小方格矩阵
4. **`Amber`** — `Solaris Tape` / `Nadia Okafor` / `04:29` / `accent: #D97706` / `colors: [#422006, #D97706, #FDE68A, #92400E, #F59E0B]` / `sleeveBg: [#4A2307, #D97706]` / SVG：8 向放射日晷短线与中心圆

## 4. 页面布局与精确几何（总高 370px，适配 `640×400` 封面无裁切）

- **居中舞台 `.dps-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 10px 16px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **唱机外壳 `.dps-player`**：`width: 100%; max-width: 344px; padding: 12px; border-radius: 26px; background: var(--deck-bg); border: 1px solid var(--border); box-shadow: var(--shadow-deck); display: flex; flex-direction: column; gap: 10px; user-select: none;`
- **凹陷唱盘井 `.dps-well`**：`position: relative; width: 100%; height: 220px; border-radius: 18px; background: var(--well-bg); border: 1px solid var(--border); overflow: hidden; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-well);`
  - 磁吸靠近态 `[data-drop-ready="true"]`：`border-color: var(--drop-accent); box-shadow: var(--shadow-well), inset 0 0 0 1.5px var(--drop-accent);`
  - **环境光晕 `.dps-ambient`**：`228px × 228px` 径向渐变 `radial-gradient(circle, var(--disc-accent) 0%, transparent 68%)`，`opacity: var(--ambient-opacity)`。
  - **主唱盘栈 `.dps-platter-stack`**：`position: relative; width: 180px; height: 180px; margin-top: -6px;` 内嵌光学盘 `.dps-disc`（conic 拉丝盘面 + 低透明几何蚀刻 + 微音轨 `repeating-radial-gradient` + `27.8%` 中央主轴环与 `44%` 中心轴孔）。默认 `?static=1` 倾角固定 `18deg`。
  - **底角元信息层 `.dps-meta-bar`**（`/* theme: fixed */` 深色渐隐底 `linear-gradient(to top, rgba(9,11,15,0.82) 0%, rgba(9,11,15,0.56) 36%, rgba(9,11,15,0.22) 68%, transparent 100%)`，`padding: 20px 12px 10px`）：左放曲目名 `.dps-track`（`13px`, `600`, `#FFFFFF`）与创作者 `.dps-artist`（`11px`, `400`, `rgba(255,255,255,0.82)`），右放 `28px × 28px` 圆角 `7px` 几何封面徽标 `.dps-sleeve`。
- **播放控制栏 `.dps-controls`**（高 `32px`，`display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 2px;`）：
  - 左：等宽时长 `.dps-time`（`JetBrains Mono`, `11px`, `500`, `min-width: 44px`，如 `04:18`）。
  - 中：三联钮 `.dps-transport`（`gap: 6px`）：`Prev`（`32×32`）、`Play/Pause` 主胶囊（`40×32`，实底 `--btn-active-bg` / `--btn-active-fg`，播放三角光学右移 `translateX(1px)`）、`Next`（`32×32`）。
  - 右：状态提示 `.dps-hint`（`11px`, `500`, `min-width: 72px`, 右对齐：静止/暂停显示 `Paused`、播放显示 `Spinning`、磁吸靠近显示 `Drop to swap`）。
- **5 碟可拖拽托盘 `.dps-tray`**：`display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; padding: 7px 8px 6px; border-radius: 16px; background: var(--tray-bg); border: 1px solid var(--border);`
  - 每个碟位 `.dps-slot`（`<button type="button">`、`touch-action: none; cursor: grab;`）：包含 `42×42` 外框 `.dps-mini-wrap`（当前碟 `aria-pressed="true"` 加 `box-shadow: 0 0 0 2px var(--disc-accent)`）内嵌 `38×38` 迷你光学唱片（各转 `18 + idx * 28` 度）+ 右下 `14×14` 几何徽章 + 下方 `10px` 短标签（`Silver` / `Cerulean` / `Violet` / `Emerald` / `Amber`）。

## 5. 磁吸拖拽换碟、弹簧与 0 空转 `rAF`

1. **跟手拖拽与磁吸替换**：按住托盘 `.dps-slot` 位移 `> 5px` 生成 `58×58` 悬浮跟随碟 `.dps-drag-ghost`（`scale(1.12)`，原槽 `opacity: 0.38`）；拖入 `.dps-well` 矩形扩展 12px 磁吸区时，唱盘井高亮 `data-drop-ready="true"` 且主唱盘微膨至 `scale(1.04)`。松手后悬浮碟飞向主轴缩隐，旧唱盘弹簧弹出（`scale 1 -> 0.72`, `translateY(14px)`, `opacity 1 -> 0`），新唱盘自 `scale(0.68)` 经弹簧 `k=290, d=21, m=0.78` 弹入满尺寸并接续以 `24 deg/s` 旋转，元数据交叉淡滑切换；井外松手则悬浮碟弹簧飞回原槽。
2. **单击与键盘**：位移 `<= 5px` 点击托盘碟触发小碟飞入换碟；支持 `Prev/Next`、`Play/Pause` 及键盘 `Space`、`ArrowLeft`/`ArrowRight`、`1–5`。
3. **单 `rAF` 严格 0 空转**：当所有弹簧/飞碟收敛且（`!playing || isStatic || prefersReduced || visibilityState === 'hidden'`）时立即停止调度 `rAF`；`?static=1`、暂停态与减少动态下均严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（强制暂停于 `18deg`，显示 `Paused` 与播放三角，0 空转 `rAF`）、`?disc=<0..4|silver|cerulean|violet|emerald|amber>`（默认 `1` 即 `Cerulean`）、`?paused=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1`，浅色模式。
