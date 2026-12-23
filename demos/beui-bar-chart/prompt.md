# 分组与堆叠柱状图（Bar Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Bar Chart（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外系统字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 在页面内提供不可见预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热，保证 4 个字重均真实 `loaded`。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。全部样式类统一使用 `.brc-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.35)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性确定性数据集与坐标轴算法

- 6 个中性区域分类：`const REGIONS = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East", "Africa"];`
- Lehmer LCG 确定性数据生成（初始 `seed = 11`，点击 `New data` 更新 `seed = (seed * 48271) % 2147483647`）：
  ```js
  function makeSeries(seed) {
    let state = seed;
    const random = () => {
      state = (state * 16807) % 2147483647;
      return state / 2147483647;
    };
    const scale = [1, 0.85, 0.7, 0.4, 0.3, 0.2];
    const row = (base) => REGIONS.map((_, i) => Math.round(base * scale[i] * (0.55 + random())));
    return [
      { id: "subscriptions", name: "Subscriptions", color: "#2563eb", values: row(120) },
      { id: "services",      name: "Services",      color: "#38bdf8", values: row(70)  },
      { id: "marketplace",   name: "Marketplace",   color: "#0d9488", values: row(45)  },
    ];
  }
  ```
- `seed = 11` 精确数值（单位 `$valK`）：
  - `Subscriptions` (`#2563eb`)：`[66, 102, 72, 29, 51, 23]`
  - `Services` (`#38bdf8`)：`[75, 61, 50, 23, 16, 18]`
  - `Marketplace` (`#0d9488`)：`[31, 36, 36, 25, 13, 6]`
  - 各区合计：`[172, 199, 158, 77, 80, 47]`
- `niceDomain(values, { includeZero: true, count: 4 })`：
  - `niceStep(raw)`: `power = 10 ** Math.floor(Math.log10(raw))`, `f = raw / power`, `(f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * power`
  - `lo = Math.floor(min / step) * step`，`hi = Math.ceil(max / step) * step`，生成等步长刻度 `ticks`（`seed=11` 分组态 `max = 150`, `ticks = [0, 50, 100, 150]`；堆叠态 `max = 200`, `ticks = [0, 50, 100, 150, 200]`）。
- `labelStride(count, length, minGap)`：`Math.max(1, Math.ceil((count * minGap) / length))`（垂直 `minGap = 56`，水平 `minGap = 18`）。
- 格式化：`formatValue(v) = "$" + v + "K"`，`formatTick(v) = v === 0 ? "$0" : "$" + v + "K"`。
- 排序（`sort === "descending"`）：按可见序列合计降序，等值保持原顺序 `totals[b] - totals[a] || a - b`。

## 4. 页面布局与精确几何

- **居中舞台 `.brc-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)` 收至 `24px 12px`）。
- **主容器 `.brc-shell`**：`width: 100%; max-width: 768px; min-width: 0; display: flex; flex-direction: column; gap: 20px;`
- **顶部块 `.brc-header`**：`display: flex; flex-direction: column; gap: 12px;`
  - 标题：`<h1 class="brc-title">Revenue by region</h1>`（`margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg);`）、`<p class="brc-subtitle">Demo data, in thousands of dollars</p>`（`margin: 4px 0 0; font-size: 12px; line-height: 16px; font-weight: 400; color: var(--muted-fg);`）。
  - 控制栏 `.brc-controls`：`display: flex; flex-wrap: wrap; align-items: center; gap: 8px;`
    1. **Layout 分段胶囊**（`role="tablist"`, `aria-label="Layout"`：`Grouped` / `Stacked`）与 **Orientation 分段胶囊**（`role="tablist"`, `aria-label="Orientation"`：`Vertical` / `Horizontal`）：
       - 外壳 `.brc-tabs`：`position: relative; display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`
       - 滑块 `.brc-tabs-thumb`：`position: absolute; top: 4px; bottom: 4px; left: 0; border-radius: 9999px; background: var(--seg-thumb); box-shadow: var(--seg-shadow); pointer-events: none;`，由无过冲弹簧 `SPRING_TABS (k=245, d=36, m=1.2)` 驱动 `translateX` 与 `width`，并同步裁剪各按钮上层反色标签 `clip-path`。
       - 选项按钮 `.brc-tab`：`height: 28px; padding: 0 12px; border: 0; border-radius: 9999px; background: transparent; font-size: 13px; line-height: 18px; font-weight: 500; color: var(--muted-fg);`（被滑块覆盖的文字层呈 `var(--fg)`）。
    2. **Sort by total 切换按钮**（`aria-pressed="false|true"`）与 **New data 动作按钮**（`.brc-btn`）：`height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid transparent; background: transparent; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`；激活态 `background: var(--muted); color: var(--fg); border-color: var(--border);`；按压 `transform: scale(0.98)`。
- **图表区 `<section aria-label="Illustrative revenue by region" class="brc-chart">`**（`display: flex; flex-direction: column; gap: 12px; min-width: 0; user-select: none;`）：
  - **绘图常量**：`VALUE_AXIS = 44`，`PAD_TOP = 12`，`PAD_RIGHT = 12`，`PAD_BOTTOM = 0`，`LABEL_WIDTH = 96`（`<= 479px` 收至 `84`），`FILL = 0.7`，`GAP = 3`，`MAX_BAR = 32`，`MAX_STACK = 56`，`RADIUS = 4`，`NONE = 0.0001`。
  - **尺寸**：垂直模式高度 `288px`，`bandStart = 44`，`bandLength = width - 56`，`valueStart = 288`，`valueLength = 276`，`slot = bandLength / 6`；水平模式高度 `216px`（`6 × 36`），`bandStart = 0`，`bandLength = 216`，`valueStart = labelWidth`，`valueLength = width - labelWidth - 24`，`slot = 36`。
  - **柱宽与圆角**：`k = Math.max(1, visibleRows.length)`，`thickness = grouped ? Math.max(1, Math.min(32, (slot * 0.7 - (k - 1) * 3) / k)) : Math.max(1, Math.min(56, slot * 0.7))`，`groupThickness = grouped ? k * thickness + (k - 1) * 3 : thickness`，`radius = Math.min(4, thickness / 2)`。
  - **SVG 绘图层**：
    - `<clipPath>`：垂直 `x=0 y=-16 width=width height=valueStart+16`；水平 `x=valueStart y=0 width=width height=height`。
    - **网格线**：按 `tick` 值键控，`stroke="currentColor"`（`color: var(--muted-fg)`），`stroke-width="1"`，`stroke-opacity: tick === 0 ? 0.3 : 0.12`。
    - **检视高亮底带**：`<rect rx="4" fill="currentColor" opacity="0.05">`（`color: var(--fg)`），垂直 `x = bandStart + rank * slot, y = 12, width = slot, height = 276`；水平 `x = valueStart, y = rank * slot, width = valueLength + 12, height = slot`。
    - **柱体与独立防拉伸圆角帽**：每分类 `<g>` 按 `rank` 弹簧平移；每条可见柱由单位矩形主体（仅缩放 `scaleY`/`scaleX`）+ 独立圆角帽（`rx=radius`，宽/高为 `2*radius`，仅平移不缩放；堆叠模式仅最顶层可见段加帽）构成。隐藏序列缩回基线且 `opacity: 0`；悬停/聚焦某图例时其余序列降透至 `opacity: 0.25`（`150ms`）。
  - **刻度与分类标签**：
    - 值刻度标签：`font-family: var(--font-mono); font-size: 11px; line-height: 16px; color: var(--muted-fg); font-variant-numeric: tabular-nums;`（垂直放左槽 `width: 36px; text-align: right; transform: translateY(-50%)`；水平放底行 `transform: translateX(-50%)`）。
    - 分类标签：垂直放底行 `.brc-bottom-axis`（`margin-top: 8px; height: 16px;`），居中 `11px/16px --muted-fg`；水平放左列（`width: labelWidth; padding-right: 12px; font-size: 12px; text-align: right; line-height: 36px; color: var(--muted-fg);`）。
  - **交互探测层**：覆盖绘图区的隐藏 `<input type="range" min="0" max="5" step="1">`（`cursor: crosshair; opacity: 0;`），外包容器在 `:focus-visible` 时显示 `outline: 2px solid var(--focus-ring); outline-offset: 4px;`。
  - **悬浮明细卡 `.brc-tooltip`**（`role="tooltip"`, `position: fixed; top: 0; left: 0; z-index: 40; pointer-events: none;`）：
    - `min-width: 144px; max-width: min(256px, calc(100vw - 16px)); border-radius: 13px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 8px 12px; box-shadow: var(--tooltip-shadow);`
    - 锚定定位：指针模式跟随光标（`x = clientX - ttW / 2`，`y = clientY - ttH - 14`，上方不足翻至下方 `+18`）；键盘聚焦或 `?tooltip=1` 锚定于当前分类最长柱顶端：垂直 `anchorX = stageRect.left + bandStart + (rank + 0.5) * slot`，`anchorY = stageRect.top + valueStart - reachPx`，`x = anchorX - ttW / 2`，`y = anchorY - ttH - 10`（不足 `8px` 翻至下方 `+10`）；水平 `anchorX = stageRect.left + valueStart + reachPx`，`anchorY = stageRect.top + (rank + 0.5) * slot`，`x = anchorX - ttW / 2`，`y = anchorY - ttH - 12`；横纵均夹紧在视口内留 `8px` 边距，以 `translate3d(Math.round(x)px, Math.round(y)px, 0)` 定位。
    - 内容：分类标题（`12px/16px font-weight: 500; margin-bottom: 6px;`）、可见序列行（`display: grid; gap: 4px;`，每行 `display: flex; align-items: center; gap: 8px; font-size: 11px; line-height: 16px;`：`4×10px` 圆角竖色条 + 名称 `padding-right: 12px; color: var(--muted-fg)` + 右对齐 `JetBrains Mono` 200ms 滚动数值）；堆叠模式且可见序列 `> 1` 时底部加 `border-top: 1px solid var(--border); margin-top: 2px; padding-top: 6px;` 的 `Total` 汇总行（`font-weight: 500`）。
  - **底部图例 `.brc-legend`**：`display: flex; flex-wrap: wrap; align-items: center; gap: 4px; list-style: none; padding: 0; margin: 0;`，每枚 `<button aria-pressed="true|false">` 含 `min-height: 36px; padding: 0 8px; gap: 8px; font-size: 12px; color: var(--muted-fg);` 与 `10×10px` 圆环点（`border: 2px solid color`，启用时填充 `color`，隐藏时透明、按钮 `opacity: 0.5` 且文字删除线）。
  - **隐藏无障碍数据表 `.brc-sr-only`**：同步输出全部 6 区域 × 3 序列数据。

## 5. 弹簧物理、交互与降级

1. **`SPRING_LAYOUT` (`k=360, d=32, m=0.6`)**：4 子步积分，收敛即停 `rAF`（静止 500ms 内 `0` 空转），驱动柱体生长/伸缩/排序滑移、网格线/刻度标签滑移、高亮底带滑移。首次入场按列交错 `delay = Math.min(rank * 35, 400)` ms。
2. **`SPRING_TABS` (`k=245, d=36, m=1.2`)**：无过冲驱动两个分段胶囊滑块及双层 `clip-path` 标签同步。
3. **键盘与无障碍**：胶囊组支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`；绘图区滑块支持方向键/`Home`/`End`/`Escape`；图例按钮点击显隐序列并自动重算坐标轴刻度，悬停/聚焦高亮序列。
4. **`prefers-reduced-motion: reduce`**：跳过全部弹簧、交错与过渡，所有变化即时落定且零空转 `rAF`。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过全部入场与弹簧动画，首帧静止落定。
- `?layout=grouped|stacked`（默认 `grouped`）、`?orientation=vertical|horizontal`（默认 `vertical`）、`?sort=none|descending`（默认 `none`）、`?seed=<int>`（默认 `11`）、`?hide=<id1,id2>`。
- `?active=<regionNameOrIndex>`（如 `Europe` 或 `1`）、`?tooltip=1`（打开并锚定于柱顶）。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&active=Europe&tooltip=1`，浅色模式。
