# 折线与面积图（Line Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Line Chart（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/charts/line-chart`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面内置隐藏字体预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热，确保 4 个字重均真实 `loaded`。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类统一使用 `.lnc-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--primary: #171717`，`--primary-fg: #fafafa`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--primary: #f5f5f5`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.35)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性确定性数据集、样条插值与坐标轴算法

- 12 个月份分类：`const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];`
- 确定性 Lehmer LCG（初始 `seed = 7`；点击 `New data` 或 `Reload` 结束时更新 `seed = (seed * 48271) % 2147483647`）：
  ```js
  function makeSeries(seed) {
    let state = seed;
    const random = () => {
      state = (state * 16807) % 2147483647;
      return state / 2147483647;
    };
    const walk = (start, drift) => {
      let value = start;
      return MONTHS.map(() => {
        value = Math.max(4, value + drift + (random() - 0.45) * 9);
        return Math.round(value * 10) / 10;
      });
    };
    return [
      { id: "this-year", name: "This year", color: "#2563eb", values: walk(38, 2.4) },
      { id: "last-year", name: "Last year", color: "#a1a1aa", values: walk(32, 1.2) },
      { id: "target",    name: "Target",    color: "#0d9488", values: MONTHS.map((_, i) => 36 + i * 2.5) },
    ];
  }
  ```
- `seed = 7` 精确数值（单位 `$valK`）：
  - `This year` (`#2563eb`)：`[36.4, 43.0, 43.9, 44.2, 49.1, 52.2, 53.6, 58.7, 63.8, 67.1, 71.6, 75.6]`
  - `Last year` (`#a1a1aa`)：`[36.5, 35.8, 36.3, 39.9, 43.3, 40.9, 44.2, 45.6, 51.1, 55.5, 53.7, 55.5]`
  - `Target` (`#0d9488`)：`[36.0, 38.5, 41.0, 43.5, 46.0, 48.5, 51.0, 53.5, 56.0, 58.5, 61.0, 63.5]`
- `niceDomain(values, { includeZero: variant === "area", count: 4 })`：
  - `niceStep(raw)`: `power = 10 ** Math.floor(Math.log10(raw))`, `f = raw / power`, `(f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * power`
  - `seed = 7` `area` 模式：`{ min: 0, max: 80, ticks: [0, 20, 40, 60, 80] }`；`line` 模式：`{ min: 30, max: 80, ticks: [30, 40, 50, 60, 70, 80] }`。
- **Fritsch–Carlson 单调三次样条**：对相邻点切线做单调限幅，控制点 `dx = (b.x - a.x) / 3`，避免局部虚假过冲；`areaPath` 将曲线闭合至 `baseline = y(Math.min(domain.max, Math.max(domain.min, 0)))`。
- `labelStride(12, plotWidth, 64)`：`Math.max(1, Math.ceil((12 * 64) / plotWidth))`，仅展示 `(11 - i) % stride === 0` 的月份标签，保证 `Dec` 始终显示。
- 格式化：`formatValue(v) = "$" + v.toFixed(1) + "K"`，`formatTick(v) = v === 0 ? "$0" : "$" + v + "K"`。

## 4. 页面布局与精确几何

- **居中舞台 `.lnc-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)` 收至 `24px 12px`）。
- **主容器 `.lnc-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 20px;`
- **顶部栏 `.lnc-header`**：`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧：`<h1 class="lnc-title">Monthly revenue</h1>`（`margin: 0; font-size: 14px; line-height: 20px; font-weight: 500;`）、`<p class="lnc-subtitle">Demo data, in thousands of dollars</p>`（`margin: 4px 0 0; font-size: 12px; line-height: 16px; color: var(--muted-fg);`）。
  - 右侧 `.lnc-controls`（`display: flex; flex-wrap: wrap; align-items: center; gap: 8px;`）：
    1. **Chart style 分段胶囊**（`role="tablist"`, `aria-label="Chart style"`：`Line` / `Area`，默认 `Area`）：外壳 `padding: 4px; gap: 4px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`；滑块 `.lnc-tabs-thumb`（`background: var(--seg-thumb); box-shadow: var(--seg-shadow);`）由无过冲弹簧 `SPRING_TABS (k=245, d=36, m=1.2)` 驱动 `translateX` 与 `width` 并同步双层 `clip-path` 反色标签；按钮 `height: 28px; padding: 0 14px; font-size: 13px; line-height: 18px; font-weight: 500; color: var(--muted-fg);`（滑块覆盖层 `var(--fg)`）。
    2. **`New data` 与 `Reload` 幽灵按钮**：`height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid transparent; background: transparent; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`，悬停 `background: var(--muted); color: var(--fg);`，按压 `scale(0.98)`，`loading` 时禁用。
- **图表区 `<section aria-label="Illustrative monthly revenue" class="lnc-chart">`**（`display: flex; flex-direction: column; gap: 12px; min-width: 0; user-select: none;`）：
  - **绘图常量**：`AXIS = 44`，`PAD = { top: 12, right: 16, bottom: 8 }`，`HEIGHT = 288`，`STROKE_WIDTH = 2`，`PILL_CLEAR = 40`，`RECEDE = 0.6`，`PLACEHOLDER_SAMPLES = 16`。
  - `plotWidth = Math.max(0, width - 60)`，`innerHeight = 268`；`x(i) = 44 + (i / 11) * plotWidth`；`y(v) = 12 + ((domain.max - v) / (domain.max - domain.min || 1)) * 268`。
  - **SVG 绘图层**（`width × 288`, `overflow: visible`）：
    - **入场裁切 `<clipPath>`**：`scaleX: 0 -> 1`（`originX: 0`，`700ms cubic-bezier(0.16, 1, 0.3, 1)`，延迟 `120ms`；`?static=1` 或减少动态下直接为 `1`）。
    - **组合 `<mask>`**：底层水平渐隐渐变（`x1=44`, `x2=44+plotWidth`，`fade = Math.min(32, plotWidth * 0.08) / plotWidth`，两端淡至透明）+ 上层右侧淡退黑矩形（`x = crossX`，宽 `width`，检视时 `opacity = 0.6`，否则 `0`，随 `SPRING_LAYOUT` 滑移）。
    - **水平网格线**：`x1=44` 至 `x2=44+plotWidth`，`stroke="currentColor"`（`color: var(--muted-fg)`），`stroke-opacity: tick === 0 ? 0.3 : 0.12`，随 `SPRING_LAYOUT` 滑移。
    - **曲线与面积**：每条序列 12 个采样点与 `baseline` 均由 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 驱动（窗口 `resize` 直接 snap）；`area` 模式每条序列配垂直渐变填充（顶部 `fillOpacity = 0.14`，单序列时 `0.28`，底部 `0`）；折线 `stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`；隐藏序列 `opacity: 0`，悬停/聚焦图例时其余序列降至 `opacity: 0.2`（`180ms`）。
    - **Loading 占位态**（点击 `Reload` 进入 `1800ms` 加载，结束后更新 `seed` 并重新描边入场）：16 点正弦缓升波（底线 `0.22`，上覆游走亮带遮罩 `1.6s ease-in-out` 循环），居中浮现 `TextShimmer` 文案 `"Loading data"`（`12px`）。
    - **检视十字准线与光晕数据点**：垂直渐变线（`y1=12`, `y2=280`，`var(--fg)` `0% 0 → 25% 0.35 → 75% 0.35 → 100% 0`）；可见序列交点绘外晕 `r=10 opacity=0.18` 与实心点 `r=4 stroke=var(--bg) stroke-width=2`，随 `SPRING_LAYOUT` 滑移。
  - **Y 轴刻度标签**：左槽 `width: 36px; text-align: right; font-family: var(--font-mono); font-size: 11px; line-height: 16px; color: var(--muted-fg); font-variant-numeric: tabular-nums; transform: translateY(-50%);`。
  - **X 轴底栏**（`margin-top: 8px; height: 20px; position: relative;`）：普通标签 `top: 2px; 11px/16px --muted-fg; translateX(-50%)`，距 `crossX < 40px` 时淡隐至 `0`；活动月份胶囊 `top: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); padding: 2px 8px; font-size: 11px; line-height: 16px; font-weight: 500; translateX(-50%)`，切换月份时按左右方向经 `SPRING_SWAP (k=460, d=30, m=0.55)` 竖向滚换。
  - **交互探测层 `.lnc-overlay`**（`left: 44px; right: 16px; top: 12px; bottom: 8px;`）：隐藏 `<input type="range" min="0" max="11" step="1">`（`cursor: crosshair; opacity: 0;`），外容器 `:has(:focus-visible)` 呈 `2px solid var(--focus-ring)`。
  - **尾随弹簧悬浮卡 `.lnc-tooltip`**（挂于 `.lnc-overlay` 内，`position: absolute; top: 0; left: 0; z-index: 10; pointer-events: none;`）：
    - 由更柔和的 `FOLLOW (k=260, d=28, m=0.7)` 弹簧尾随（触屏拖拽直跟 `0ms`）；
    - `GAP = 16`，`BLEED = { left: 40, right: 12 }`，锚定当前月最高可见值 `py`：右侧放得下（`px + 16 + w <= W + 12`）放右侧，否则左侧（`px - 16 - w >= -40`），极窄屏切至 `above` / `below`，Y 轴夹紧 `[-8, H + 8 - h]`；
    - 外观：`width: 224px; max-width: calc(100vw - 32px); border-radius: 13px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); padding: 8px 12px; box-shadow: var(--tooltip-shadow);`；月份标题 `12px/16px font-weight: 500; margin-bottom: 8px;`，序列行 `display: grid; gap: 6px;`，每行 `4×10px` 竖色条 + 名称 `--muted-fg` + 右对齐 `JetBrains Mono` `200ms` 滚动数值。
  - **底部图例 `.lnc-legend`**：`display: flex; flex-wrap: wrap; align-items: center; gap: 4px;`，按钮 `min-height: 36px; padding: 0 8px; gap: 8px; font-size: 12px; color: var(--muted-fg);`，`10×10px` 圆环点（`border: 2px solid color`，隐藏时透明+`opacity: 0.5`+文字删除线）。
  - **无障碍数据表**：使用 `<div class="lnc-sr-only"><table>...</table></div>`（避免 390px 溢出）。

## 5. 弹簧物理、交互与降级

1. **`SPRING_LAYOUT (k=360, d=32, m=0.6)`**：收敛即停 `rAF`（静止 500ms 内 `0` 空转），驱动 36 个采样点与基线形变、网格线与刻度滑移、十字准线与光晕点滑移、活动月份胶囊滑移。
2. **`FOLLOW (k=260, d=28, m=0.7)`**：驱动悬浮详情卡柔和尾随。
3. **`SPRING_TABS (k=245, d=36, m=1.2)`** & **`SPRING_SWAP (k=460, d=30, m=0.55)`**：驱动 `Line/Area` 胶囊滑块与月份胶囊文字竖向滚换。
4. **`prefers-reduced-motion: reduce`**：跳过描边入场、弹簧、滚换与游走亮带，所有更新即时落定且零空转 `rAF`。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`、`?static=1`、`?variant=area|line`（默认 `area`）、`?seed=<int>`（默认 `7`）、`?hide=<id1,id2>`、`?active=<monthOrIndex>`（如 `Aug` 或 `7`）、`?tooltip=1`、`?status=ready|loading`。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&active=Aug&tooltip=1`，浅色模式。
