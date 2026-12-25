# 交互式淘汰赛对阵图（Animated Knockout Bracket）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Knockout Bracket（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/knockout-bracket`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--kbr-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--kbr-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点 `.kbr-font-warm`（覆盖 `Inter` `400`/`500`/`600`/`700` 与 `JetBrains Mono` `400`/`500`）并调用 `document.fonts.load` 预热。
- 所有含 `font-variant-numeric: tabular-nums` 的 CSS 规则块内同步注明 `/* tnum-checked: Inter spacing verified */`。

## 2. 类名前缀与浅/深三层主题

所有 CSS 类名使用 `.kbr-` 前缀，所有自定义属性使用 `--kbr-` 前缀，包含 `[hidden] { display: none !important; }`。
三层主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（禁止 `?scheme=`）并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。

- **浅色令牌**：
  - `--kbr-bg: #fafafa`，`--kbr-viewport-bg: #f5f5f7`，`--kbr-dot: rgba(20, 20, 22, 0.065)`
  - `--kbr-surface: #ffffff`，`--kbr-surface-subtle: #f1f1f4`，`--kbr-surface-hover: #f6f6f8`
  - `--kbr-fg: #141416`，`--kbr-fg-secondary: #52525b`，`--kbr-fg-muted: #6c6c75`
  - `--kbr-border: rgba(20, 20, 22, 0.09)`，`--kbr-border-strong: rgba(20, 20, 22, 0.16)`，`--kbr-connector: rgba(20, 20, 22, 0.18)`
  - `--kbr-pill-bg: #ffffff`，`--kbr-pill-shadow: 0 1px 2px rgba(20, 20, 22, 0.08), 0 0 0 1px rgba(20, 20, 22, 0.04)`
  - `--kbr-card-shadow: 0 1px 2px rgba(15, 15, 20, 0.04), 0 4px 14px rgba(15, 15, 20, 0.035)`
  - 冠军暖金：`--kbr-gold: #c4800d`，`--kbr-gold-text: #9e6204`，`--kbr-gold-bg: rgba(217, 148, 22, 0.10)`，`--kbr-gold-row: rgba(217, 148, 22, 0.11)`，`--kbr-gold-border: rgba(196, 128, 13, 0.44)`，`--kbr-gold-glow: rgba(217, 148, 22, 0.24)`
  - 其余俱乐部钴蓝：`--kbr-cobalt: #2563eb`，`--kbr-cobalt-text: #1d4ed8`，`--kbr-cobalt-bg: rgba(37, 99, 235, 0.09)`，`--kbr-cobalt-row: rgba(37, 99, 235, 0.10)`，`--kbr-cobalt-border: rgba(37, 99, 235, 0.42)`，`--kbr-cobalt-glow: rgba(37, 99, 235, 0.22)`
  - `--kbr-focus: #141416`，`--kbr-dim-opacity: 0.28`
- **深色令牌**：
  - `--kbr-bg: #111113`，`--kbr-viewport-bg: #0c0c0e`，`--kbr-dot: rgba(255, 255, 255, 0.055)`
  - `--kbr-surface: #18181c`，`--kbr-surface-subtle: #232329`，`--kbr-surface-hover: #26262d`
  - `--kbr-fg: #f4f4f5`，`--kbr-fg-secondary: #a8a8b3`，`--kbr-fg-muted: #8a8a96`
  - `--kbr-border: rgba(255, 255, 255, 0.09)`，`--kbr-border-strong: rgba(255, 255, 255, 0.16)`，`--kbr-connector: rgba(255, 255, 255, 0.20)`
  - `--kbr-pill-bg: #2a2a31`，`--kbr-pill-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.07)`
  - 冠军暖金：`--kbr-gold: #eab308`，`--kbr-gold-text: #facc15`，`--kbr-gold-bg: rgba(234, 179, 8, 0.13)`，`--kbr-gold-row: rgba(234, 179, 8, 0.14)`，`--kbr-gold-border: rgba(234, 179, 8, 0.48)`，`--kbr-gold-glow: rgba(234, 179, 8, 0.30)`
  - 其余俱乐部钴蓝：`--kbr-cobalt: #60a5fa`，`--kbr-cobalt-text: #93c5fd`，`--kbr-cobalt-bg: rgba(96, 165, 250, 0.13)`，`--kbr-cobalt-row: rgba(96, 165, 250, 0.14)`，`--kbr-cobalt-border: rgba(96, 165, 250, 0.46)`，`--kbr-cobalt-glow: rgba(96, 165, 250, 0.28)`
  - `--kbr-focus: #f4f4f5`

## 3. 8 支虚构工作室俱乐部与赛程比分（零外部图片）

每支俱乐部配 1 枚独立的 `24×24` 极简几何内联 SVG 队徽（浅/深两套高对比主题色）：
1. `solaria` — **Solaria**（浅 `#d4880f` / 深 `#f5b82e`）：实心太阳圆核 + 虚线外环 + 四向射线
2. `vektor` — **Vektor**（浅 `#355ce0` / 深 `#6e92ff`）：双层右向折线箭头
3. `meridian` — **Meridian**（浅 `#0d9274` / 深 `#2dd4aa`）：经纬圆环 + 椭圆经线 + 赤道横线
4. `kestrel` — **Kestrel**（浅 `#d44638` / 深 `#f87166`）：外描边菱翼 + 内实心菱形
5. `aether` — **Aether**（浅 `#0a84b0` / 深 `#38bdf8`）：相交双轨道圆环 + 中心圆点
6. `northstar` — **Northstar**（浅 `#6746f5` / 深 `#a18aff`）：实心四角星 + 中空圆芯
7. `helios` — **Helios**（浅 `#d45d16` / 深 `#fb923c`）：半圆旭日 + 两条地平横线
8. `obsidian` — **Obsidian**（浅 `#3f4654` / 深 `#9ca5b5`）：六边形棱晶外框 + 内切面线条

单败淘汰赛程（4 栏：Quarterfinals → Semifinals → Final → Champion）：
- **Quarterfinals**（`4 MATCHES`）：
  - `qf-1`（`Fri, 10 Oct · 18:00`，`FT`）：**Solaria** `3` vs Vektor `1` → 胜 **Solaria**
  - `qf-2`（`Fri, 10 Oct · 20:30`，`FT (P)`）：**Meridian** `1 (4)` vs Kestrel `1 (2)` → 胜 **Meridian**
  - `qf-3`（`Sat, 11 Oct · 18:00`，`FT`）：**Aether** `2` vs Northstar `0` → 胜 **Aether**
  - `qf-4`（`Sat, 11 Oct · 20:30`，`FT`）：Helios `1` vs **Obsidian** `2` → 胜 **Obsidian**
- **Semifinals**（`2 MATCHES`）：
  - `sf-1`（`Tue, 14 Oct · 19:00`，`FT`）：**Solaria** `2` vs Meridian `1` → 胜 **Solaria**
  - `sf-2`（`Wed, 15 Oct · 19:00`，`FT (P)`）：Aether `2 (3)` vs **Obsidian** `2 (5)` → 胜 **Obsidian**
- **Final**（`TITLE MATCH`）：
  - `f-1`（`Sun, 19 Oct · 20:00`，`FT`）：**Solaria** `3` vs Obsidian `2` → 胜 **Solaria**
- **Champion**（`2026 CUP`）：
  - 冠军底座卡：**Solaria**，奖杯 SVG + `"CHAMPION"` 眉标 + `34×34` 队徽容器 + `"Solaria"`（`16px/700`）+ 等宽战绩 `"3W–0L · 8–4 (+4 GD)"`。

## 4. 精确舞台布局与对阵几何

全屏应用外壳 `.kbr-shell`（`height: 100dvh; display: flex; flex-direction: column; overflow: hidden;`）：
1. **顶栏 `.kbr-topbar`**：`min-height: 54px; padding: 9px 20px;`，桌面三列网格 `grid-template-columns: 1fr auto 1fr`（`≤820px` 折行流式排布，390px 零横向溢出）：
   - 左：`28×28` 对阵图线框图标 + `<h1>` `"Knockout Bracket"`（`14px/600`）+ `"8 CLUBS · SINGLE ELIM"`（`11px` JetBrains Mono）。
   - 中：分段轮次胶囊 `.kbr-rounds`（`Overview` / `Quarters` / `Semis` / `Final`），内置滑块 `.kbr-pill-indicator` 经 `SPRING_LAYOUT` 滑移。
   - 右：当前聚焦俱乐部胶囊 `.kbr-focus-chip`（点击清除聚焦）+ 缩放控制组 `.kbr-zoom-group`（`−` / `100%` 重置 / `+`）。
2. **交互画布视口 `.kbr-viewport`**：`flex: 1; min-height: 0; overflow: hidden; touch-action: none;`，浅灰底配 `20px` 点阵（`radial-gradient`）。
   - 世界坐标 `.kbr-world`：`952 × 494`（`transform-origin: 0 0`），经 `translate3d(tx, ty, 0) scale(s)` 驱动：
     - `CARD_W = 204`，`CARD_H = 98`，`CHAMP_W = 192`，`CHAMP_H = 136`，`GAP_X = 44`，`CHAMP_GAP_X = 36`，`GAP_Y = 16`，`ROW_STEP = 114`，`TOP_Y = 42`，`CORNER_R = 10`。
     - 4 列 `left`：`12`（QF）、`260`（SF）、`508`（Final）、`748`（Champion）。
     - 每列顶部 `y = 4px` 放置栏标题（大写 `11px/600`）+ 右侧等宽场次标签（`10px` JetBrains Mono）。
     - 纵坐标中心：`qf` 为 `91, 205, 319, 433`；`sf` 为相邻两场中点 `148, 376`；`final` 为 `262`；`champion` 为 `262`。
     - 比赛卡 `.kbr-match`：`border-radius: 14px; padding: 10px 12px;`，顶行日期（`11px`）+ 右侧 `FT` / `FT (P)` 胶囊（`10px` mono）；下方两行可聚焦按钮 `.kbr-team-row`（`height: 26px`），含 `18×18` 队徽、队名（`13px/500`）、右对齐等宽比分（点球括号左距 `3px`）、右侧 `6px` 槽内 `5×7` 胜者左向实心三角 `M5 0 0 3.5 5 7Z`。
   - **SVG 圆角正交连线层 `.kbr-connectors`**（`viewBox="0 0 952 494"`）：
     - 每条有向晋级枝干从上游卡右中点 `(xStart, yf)` 经 `xMid = xStart + 22`、`r = 10` 二次贝塞尔圆角折至下游卡左中点 `(xEnd, yc)`：`M xStart yf H (xMid-r) Q xMid yf xMid (yf±r) V (yc∓r) Q xMid yc (xMid+r) yc H xEnd`；决赛至冠军为水平直连 `M 712 262 H 748`。
     - 底层 `.kbr-branch-base`（`1.5px` 中性线）+ 顶层高亮 `.kbr-branch-active`（`2.25px` 暖金/钴蓝 + 柔光 `drop-shadow`）及 `r = 2.5` 端点圆点。
3. **底栏 `.kbr-footer`**：`height: 38px; padding: 0 20px;`，左显示当前聚焦俱乐部完整晋级战绩（如 `Solaria · Champion — W 3–1 vs Vektor → W 2–1 vs Meridian → W 3–2 vs Obsidian`），右显示快捷键提示键帽（`1–4 Rounds`、`← → Step`、`0 Reset`、`Drag · Scroll zoom`）。
4. **读屏无障碍**：隐藏 `.kbr-sr-only` 语义化赛程 `<table>` 与 `aria-live="polite"` 状态播报区。

## 5. 弹簧视口、路径高亮与交互细节

- **路径高亮**：悬停（`@media (hover: hover) and (pointer: fine)`）或点击任意俱乐部行、比赛卡或冠军卡，点亮该俱乐部参与的所有比赛卡与晋级枝干（冠军 `Solaria` 用暖金，其余俱乐部用钴蓝），同时将其余无关卡片与枝干压暗至 `opacity: 0.28`；点击空白画布、再次点击同一俱乐部或点顶栏清除胶囊恢复全亮。
- **弹簧视口与轮次切换**：点击 `Overview` / `Quarters` / `Semis` / `Final` 或按 `1–4` / `ArrowLeft` / `ArrowRight` / `0`，视口 `(tx, ty, scale)` 与轮次指示胶囊以 `SPRING_LAYOUT (stiffness: 360, damping: 32, mass: 0.6)` 丝滑平移缩放对准目标轮次；支持指针拖拽平移（立即中断弹簧）、以光标为锚点的滚轮缩放（`0.34×–2.2×`）、`+`/`-` 缩放与 `Escape` 清除高亮。
- **零空转与降级**：弹簧收敛后立刻 `cancelAnimationFrame` 置空句柄；在 `?static=1` 或 `prefers-reduced-motion: reduce` 下所有变换同步到位，严格 **0 空转 `rAF`**。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?round=all|qf|sf|final`（默认 `all`）、`?focus=<team-id>|none`（默认 `solaria`）。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1&round=all&focus=solaria`，浅色模式。
