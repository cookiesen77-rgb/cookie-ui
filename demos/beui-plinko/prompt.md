# 物理弹珠钉板（Interactive Physics Plinko Peg Board）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Plinko（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并用 `:root[data-theme="dark"]` 覆盖（由 `<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.plk-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #0b0b0b`，`--muted: #f2f2f2`，`--muted-hover: #e8e8e8`，`--muted-fg: #636363`
- `--primary: #171717`，`--primary-fg: #fafafa`
- `--slot-active: rgba(23, 23, 23, 0.18)`，`--tab-surface: #fcfcfc`
- `--border: rgba(11, 11, 11, 0.08)`，`--border-strong: rgba(11, 11, 11, 0.14)`
- `--tooltip-bg: #171717`，`--tooltip-fg: #fafafa`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #222222`，`--muted-hover: #2c2c2c`，`--muted-fg: #8c8c8c`
- `--primary: #f5f5f5`，`--primary-fg: #151515`
- `--slot-active: rgba(245, 245, 245, 0.20)`，`--tab-surface: #2b2b2b`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.14)`
- `--tooltip-bg: #f5f5f5`，`--tooltip-fg: #151515`，`--focus-ring: #f5f5f5`

## 3. 页面布局与精确几何

- 居中舞台 `.plk-stage`：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans);`
- 主容器 `.plk-shell`：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 14px;`
- **行数分段胶囊 `.plk-tabs`**（`role="tablist"`, `aria-label="Board rows"`）：
  - `position: relative; display: inline-flex; align-items: center; padding: 3px; border-radius: 9999px; background: var(--muted); border: 1px solid var(--border);`
  - 滑移选中胶囊 `.plk-tab-pill`：`position: absolute; top: 3px; bottom: 3px; left: 0; border-radius: 9999px; background: var(--tab-surface); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08); pointer-events: none;`，切换时经弹簧 `SPRING_LAYOUT`（`stiffness = 360, damping = 32, mass = 0.6`）滑移 `translateX` 与 `width`。
  - 3 枚选项 `.plk-tab`（`8 rows`、`12 rows` 默认选中、`16 rows`）：`position: relative; z-index: 1; height: 28px; padding: 0 12px; border: 0; border-radius: 9999px; background: transparent; color: var(--muted-fg); font-size: 13px; line-height: 18px; font-weight: 500; cursor: pointer;`，选中态 `color: var(--fg)`。
- **计分行 `.plk-score`**：
  - `margin: 0; font-size: 14px; line-height: 20px; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums digits only */`
  - 内容格式：`Points <strong class="plk-score-val">0</strong> · <span>0 drops</span>`（单数写 `1 drop`，`.plk-score-val` 为 `font-weight: 500; color: var(--fg);`）。
- **钉板区 `.plk-board-section`**（`<section aria-label="Plinko board">`，`width: 100%; display: flex; flex-direction: column; align-items: center; gap: 14px;`）：
  - **SVG 钉板 `.plk-board`**（`aria-hidden="true"`, `width: 100%; height: auto; display: block; overflow: visible;`）：
    - 精确 SVG 单位常数：`GAP = 32`, `ROW = 30`, `PEG = 3.5`, `BALL = 7`, `TOP = 48`, `SLOT = 34`。
    - `boardWidth = (rows + 2) * 32`，`boardHeight = 48 + rows * 30 + 34`，`viewBox="0 0 ${boardWidth} ${boardHeight}"`。
    - 尺寸上限：`max-width: min(100%, ${Math.min(Math.round(boardWidth * 1.15), 520)}px)`（12 行时 `boardWidth = 448, boardHeight = 442`, `max-width: min(100%, 515px)`；16 行时 `520px`；8 行时 `368px`）。
    - **三角形钉阵**：`r = 0 .. rows - 1`，每行 `r + 3` 枚钉（`i = 0 .. r + 2`），编号 `id = "${r}-${i - 1}"`，圆心 `cx = boardWidth / 2 + (i - 1 - r / 2) * 32`、`cy = 48 + r * 30`、半径 `3.5`、`fill: var(--fg)`、`opacity: 0.4`、`transform-box: fill-box; transform-origin: center;`。
    - **几何分值落槽**（`plinkoSlots(rows)`，`center = 1, edge = 100, half = rows / 2`，`val = center * (edge / center) ** (Math.abs(s - half) / half)`，落于 `[1, 10)` 取 `Math.round(val)`，其余 `Number(val.toPrecision(1))`）：
      - 12 行（13 槽）：`[100, 50, 20, 10, 5, 2, 1, 2, 5, 10, 20, 50, 100]`
      - 8 行（9 槽）：`[100, 30, 10, 3, 1, 3, 10, 30, 100]`
      - 16 行（17 槽）：`[100, 60, 30, 20, 10, 6, 3, 2, 1, 2, 3, 6, 10, 20, 30, 60, 100]`
      - 每槽 `sx = boardWidth / 2 + (s - rows / 2) * 32 - 16`，`sy = 48 + rows * 30`：
        - 底槽 `<rect>`：`x = sx + 2, y = sy, width = 28, height = 30, rx = 6`，默认 `fill: var(--muted)`，末次命中槽（`data-active="true"`）切 `fill: var(--slot-active)`。
        - 脉冲叠加 `<rect>`：同几何，`fill: var(--primary); opacity: 0;`。
        - 分值 `<text>`：`x = sx + 16, y = sy + 15, text-anchor="middle", dominant-baseline="central"`，`font-size = Math.min(9, 24 / (String(label).length * 0.6))`，`font-weight: 500`, `fill: var(--fg)`，`font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums integer slot values */`。
    - **弹珠层 `<g class="plk-balls">`**：每颗弹珠 `<circle cx="0" cy="0" r="7" fill="var(--primary)">`，由 `transform: translate(x, y) scale(s)` 定位。
  - **底部控制栏 `.plk-controls`**（`display: flex; align-items: center; justify-content: center; gap: 8px;`）：
    - 主按钮 `.plk-btn-primary`：`Drop ball`，`height: 36px; padding: 0 18px; border: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); font-size: 14px; line-height: 20px; font-weight: 500; cursor: pointer;`，按压经 `SPRING_PRESS`（`k=500, d=30, m=0.6`）缩至 `0.96`；同时在飞弹珠达上限 `12` 颗时设 `aria-disabled="true"`（保焦点不丢，`opacity: 0.5; cursor: not-allowed;`）。
    - 两枚 `36×36px` 圆形开关钮 `.plk-btn-icon`（`border: 1px solid var(--border); border-radius: 9999px; background: var(--muted);`，开启态 `color: var(--fg)`、关闭态 `color: var(--muted-fg)`，悬停 `background: var(--muted-hover)`，各配上方纯 CSS Tooltip `bottom: calc(100% + 8px)`）：
      1. `Peg flash`（默认 `aria-pressed="true"`，`prefers-reduced-motion: reduce` 下隐藏）：闪电 SVG `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>`（关闭态带斜线）
      2. `Sound`（默认 `aria-pressed="false"`）：静音扬声器 SVG `<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>`（开启态带两道声波弧）
    - 屏幕阅读器播报 `<p class="plk-sr-only" aria-live="polite">`。

## 4. 分段重力抛跳轨迹、钉子闪光与 3 模态 Web Audio 音效

- **分段轨道**：`contactY(row) = 48 + row * 30 - 3.5 - 7 = 37.5 + row * 30`。
  - 弹珠从 `(boardWidth / 2, 7)` 以 `0.22s` 下落至第 0 排顶钉，随后每排随机左/右弹跳：先以 `HOP_TIME = 0.09s` 按 `RISE = cubicBezier(0, 0.55, 0.45, 1)` 向上弹高 `HOP_HEIGHT = 7` 并横移 `±8`（`GAP / 4`），再以 `DROP_TIME = 0.16s` 按 `EASE_IN = cubicBezier(0.55, 0, 1, 0.45)` 加速落至下排钉；最终落入 `y = 48 + rows * 30 - 4`。
  - 进场 `0.15s`（`EASE_OUT = cubicBezier(0.16, 1, 0.3, 1)`）由 `scale(0.9), opacity: 0` 淡入；落槽后 `0.12s` 下沉 `4px` 淡出。
- **钉子闪光与落槽脉冲**：每触一枚钉触发 `300ms` 弹闪（前 `30%` 由 `scale(1) → 1.8`、`opacity 0.4 → 1.0`，后 `70%` 回落）；落槽叠加层由 `opacity: 0.9 → 0`（`300ms EASE_OUT`）并更新 `lastSlot`、`Points` 与 `drops`。
- **Web Audio 机械棘轮音效**：用户开启 Sound 后惰性创建 `AudioContext`，合成 `16ms` 单声道点击缓存（3 组非谐阻尼正弦 `980Hz/3.8ms/0.5`、`1820Hz/2.4ms/0.3`、`3160Hz/1.15ms/0.12` + 差分高通瞬态噪声，归一化至 `0.9`，总增益 `0.055`），分设撞钉与落槽双通道；落槽回放速率 `0.55 + 0.4 * (Math.abs(slot - rows / 2) / (rows / 2))`（中心槽低沉、边缘稀有高分槽更清亮）。

## 5. 键盘、减少动态与确定性 URL 参数

- 行数 Tab 支持 `ArrowLeft`/`ArrowRight`/`Home`/`End` 漫游切换并清空在飞弹珠；焦点在空白处按 `Space` 可快速落珠；全部按钮与 Tab 配 `2px` `--focus-ring`。
- `prefers-reduced-motion: reduce`：隐藏 `Peg flash` 按钮，点击 `Drop ball` 立即结算随机二项分布落槽并脉冲高亮。
- URL 参数：`?theme=light|dark`、`?rows=8|12|16`、`?demo=1`、`?static=1`。
- **确定性示范状态（`?demo=1&static=1`，默认 12 行）**：
  - 计分行显示 `Points 35 · 4 drops`，槽位下标 `2`（数值 `20`）标记为 `data-active="true"`（底色 `--slot-active`）。
  - 钉板上定格 2 颗在飞弹珠与 2 枚刚被撞击的闪光钉（对 12 行：`rowA = 3, kA = 2`、`rowB = 8, kB = 3`）：
    - 弹珠 A 位于 `(boardWidth / 2 + (2 - 1.5) * 32 + 8, contactY(3) - 7)`（即 `(248, 120.5)`），对应钉 `3-2` 处于 `scale(1.65); opacity: 0.92;`。
    - 弹珠 B 位于 `(boardWidth / 2 + (3 - 4) * 32 - 4, contactY(8) - 3)`（即 `(188, 274.5)`），对应钉 `7-3` 处于 `scale(1.32); opacity: 0.72;`。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?demo=1&static=1`，浅色模式。
