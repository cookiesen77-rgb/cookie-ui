# 触感专注计时滑块与长按停止环（Tactile Focus Timer Slider）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标），参考 `21ar/open-ui` 条目 `Pomodoro Timer Slider Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0492/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`、`--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.sr-only` 六档字重预热节点与脚本启动 `document.fonts.load(...)`；非等宽字体开 `tabular-nums` 的规则体内加 `/* tnum-checked: verified clean separator spacing in Inter */`。

## 2. 颜色令牌（温润纸感浅色 / 暖炭深色）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 与 `?static=1`。类名前缀 `.pts-`。

**浅色 (`light`)**：
- `--bg: #EBE7DC`、`--surface: #FFFFFF`、`--surface-dial: #FFFFFF`、`--track-bg: #F5F2EA`、`--track-hover: #EFECE1`
- `--border: rgba(45, 39, 31, 0.09)`、`--fg: #1F1D1A`、`--fg-muted: #787268`
- `--tick: #DDD8CC`、`--tick-active: #A69D8E`、`--tick-major: #8C8272`
- `--accent: #B87248`、`--accent-hover: #A5623A`、`--accent-fg: #FFFFFF`
- `--stop-ring: #E05A47`、`--stop-track: rgba(224, 90, 71, 0.16)`、`--focus-ring: rgba(184, 114, 72, 0.42)`
- `--shadow-card: 0 2px 6px rgba(45, 39, 31, 0.05), 0 16px 36px -10px rgba(45, 39, 31, 0.12)`
- `--shadow-dial: 0 4px 16px rgba(45, 39, 31, 0.09), 0 1px 3px rgba(45, 39, 31, 0.06)`

**深色 (`dark`)**：
- `--bg: #141311`、`--surface: #1E1C19`、`--surface-dial: #272420`、`--track-bg: #292622`、`--track-hover: #322E29`
- `--border: rgba(245, 240, 232, 0.09)`、`--fg: #F5F2EB`、`--fg-muted: #9E968A`
- `--tick: #3B3730`、`--tick-active: #9B9080`、`--tick-major: #B8AD9B`
- `--accent: #CC8356`、`--accent-hover: #D99265`、`--accent-fg: #1A1410`
- `--stop-ring: #F06D5B`、`--stop-track: rgba(240, 109, 91, 0.20)`、`--focus-ring: rgba(204, 131, 86, 0.48)`
- `--shadow-card: 0 2px 8px rgba(0, 0, 0, 0.40), 0 20px 42px -12px rgba(0, 0, 0, 0.58)`
- `--shadow-dial: 0 6px 20px rgba(0, 0, 0, 0.42), 0 1px 2px rgba(0, 0, 0, 0.30)`

## 3. 页面布局与精确几何

- **居中舞台 `.pts-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.pts-card`**：`width: 100%; max-width: 356px; min-height: 316px; padding: 24px 24px 22px; border-radius: 28px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-card); display: flex; flex-direction: column; align-items: center; justify-content: space-between; user-select: none;`
- **Setup 视图（默认）**：
  1. **顶部读数区 `.pts-readout-area`**（`height: 92px; width: 100%; position: relative; display: flex; align-items: center; justify-content: center;`）：
     - 静止圆盘徽章 `.pts-dial`（`74×74`, `border-radius: 9999px; background: var(--surface-dial); box-shadow: var(--shadow-dial); border: 1px solid var(--border);`）：居中显示大字分钟数 `25`（`28px; font-weight: 700; line-height: 1.05; letter-spacing: -0.03em; tabular-nums;`）与下方 `min`（`10px; font-weight: 500; color: var(--fg-muted);`）。
     - 拖拽态模糊交叉淡入读数 `.pts-scrub-readout`（`data-scrubbing="true"` 时显露）：`JetBrains Mono` `34px; font-weight: 600;` 显示 `25:00`（每次跳档 `160ms` 轻度 `blur(3.2px)->0`），下方说明 `Set focus session · 5–60 min`（`12px`, `color: var(--fg-muted)`）；松手 `450ms` 后自动淡回圆盘徽章。
  2. **密集刻度触感滑块 `.pts-track-wrap`**（`width: 100%; margin: 10px 0 14px;`）：
     - 胶囊刻度槽 `.pts-track`（`height: 58px; border-radius: 9999px; background: var(--track-bg); border: 1px solid var(--border); padding: 0 22px; display: flex; align-items: center; justify-content: space-between; cursor: ew-resize; touch-action: none; role="slider" tabindex="0" aria-valuemin="5" aria-valuemax="60" aria-valuenow="25"`）：
       - 均匀生成 `37` 条竖刻度 `.pts-tick`（`width: 2px; height: 26px; border-radius: 9999px;`，每 6 条主刻度高 `30px`；进度左侧色深 `--tick-active`/`--tick-major`，右侧 `--tick`；当前命中刻度高 `34px` 且为 `--accent` 陶土色）。
       - 悬浮圆形触感推钮 `.pts-thumb`（`36×36`, `background: var(--surface-dial); box-shadow: var(--shadow-dial);`，中央 `2.5×13px` 陶土竖条），拖拽或键盘聚焦时显现，弹簧 `k=360, d=28` 跟手。
     - 槽下方预设行 `.pts-presets`（`padding: 6px 10px 0; justify-content: space-between;`）：`5m` / `25m`（默认激活高亮 `--accent` + `--track-bg` 胶囊底）/ `60m`。
  3. **开始按钮 `.pts-start-btn`**：`width: 172px; height: 46px; border-radius: 9999px; background: var(--accent); color: var(--accent-fg); font-size: 15px; font-weight: 600;`，文案 `Start Focus`，按压 `scale(0.96)`。
- **Running 专注视图（点击 `Start Focus` 或 `?mode=running`）**：
  - 居中圆角计时盒 `.pts-clock-box`（`max-width: 286px; padding: 22px 20px 20px; border-radius: 24px; background: var(--track-bg); border: 1px solid var(--border); position: relative;`）：
    - 外缘叠加贴边圆角矩形 SVG 红色长按进度框 `.pts-stop-svg`（`pathLength="100"`, `stroke: var(--stop-ring)`, `stroke-width: 3.5`），顶栏含 `16×16` 迷你停止进度环 + `Hold to Stop Focus`，中央为 `JetBrains Mono 52px` 倒计时 `25:00`。
  - 下方操作栏 `.pts-run-actions`：`Hold to Stop` 主胶囊 + `Pause` / `Resume` 副按钮。按住计时盒、长按钮或 `Space`/`Enter` 满 `1100ms` 填满红环并重置回 Setup；提前松手红环在 `210ms` 内平滑退回 0%。

## 4. 静止、键盘与性能约束

- 滑块支持拖拽、点击、预设切换及 `ArrowLeft`/`ArrowRight`（`±5`，`Shift` `±1`）、`Home`/`End`、`Enter`。
- 初始静止态、`?static=1`（含 `?mode=running&static=1`）及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF` 与 `0` 定时器。

## 5. URL 参数与封面验证

- `?minutes=<5..60>`（默认 `25`）、`?mode=setup|running`、`?hold=<0..1>`、`?scrub=0|1`、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?minutes=25&static=1`，浅色模式。
