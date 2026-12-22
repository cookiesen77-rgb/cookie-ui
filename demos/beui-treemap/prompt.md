# 交互式矩形树图（Treemap）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion CDN），改写自 beUI Treemap（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个声明字重，确保加载完成。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`）。全部样式类名统一使用 `.trm-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--seg-bg: #f2f2f2`，`--seg-active-bg: #ffffff`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(23, 23, 23, 0.05)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--seg-bg: #1e1e1e`，`--seg-active-bg: #2c2c2c`，`--seg-active-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 中性示例数据集与均衡二分算法

采用 4 个行业、12 枚虚构资产代码在 Q1 / Q2 / Q3 三个季度的投资组合分布：
- **4 个行业分组（严格顺序、色值、白字 `#ffffff`）**：
  1. `technology` — `Technology`（`#3454b5`）：`["AQX", "VRN", "KLT"]`
  2. `healthcare` — `Healthcare`（`#087e6c`）：`["HLM", "ZND", "BVR"]`
  3. `finance` — `Finance`（`#7c3db5`）：`["FLX", "MRD", "TQN"]`
  4. `energy` — `Energy`（`#a35318`）：`["SLV", "GDR", "WVN"]`
- **三季度数值（单位 `$1,000`，按以上 12 项展平顺序）**：
  - `q1`（`Q1`，默认）：`[210, 190, 130, 128, 85, 45, 80, 95, 30, 74, 62, 44]`（总额 `$1,173,000`，`AQX` 占比 `17.9%`）
  - `q2`（`Q2`）：`[170, 220, 175, 108, 50, 60, 90, 75, 56, 68, 69, 34]`（总额 `$1,175,000`）
  - `q3`（`Q3`）：`[260, 205, 155, 100, 95, 46, 140, 150, 0, 40, 50, 25]`（总额 `$1,266,000`；`TQN` 归零淡出隐藏但保留在读屏数据表中）
- **金额格式**：`value.toLocaleString('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 })`（如 `$210K`、`$128K`、`$44K`）。
- **保序均衡二分分块算法（`layoutTreemap`）**：
  1. 过滤 `value > 0` 的兄弟节点 `positive`；为空则返回。
  2. 若 `positive.length === 1`：若为分组则递归划分其子节点填满 `(x, y, w, h)`；若为叶子则输出矩形 `{ x, y, width: w, height: h }`。
  3. 若多于 1 项：求 `total`，从 `cut = 1`、`subtotal = positive[0].value` 起遍历 `i = 1 .. positive.length - 2`，若 `Math.abs(subtotal + positive[i].value - total / 2) > Math.abs(subtotal - total / 2)` 则中止，否则 `cut = i + 1, subtotal += positive[i].value`。
  4. `fraction = subtotal / total`。若 `w >= h`，纵向切分 `split = w * fraction` → 左 `(x, y, split, h)`、右 `(x + split, y, w - split, h)`；否则横向切分 `split = h * fraction` → 上 `(x, y, w, split)`、下 `(x, y + split, w, h - split)`。

## 4. 页面布局与精确几何

- **居中舞台 `.trm-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg);`
- **主容器 `.trm-shell`**：`width: 100%; max-width: 672px; min-width: 0; display: flex; flex-direction: column;`
- **顶部栏 `.trm-header`**：`margin-bottom: 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧标题：`<h1>Portfolio allocation</h1>`（`margin: 0; font-size: 14px; font-weight: 500; line-height: 20px; color: var(--fg);`），副标题 `<p>Demo data</p>`（`margin: 4px 0 0; font-size: 12px; font-weight: 400; line-height: 16px; color: var(--muted-fg);`）。
  - 右侧分段切换 `.trm-tabs`（`role="tablist"`, `aria-label="Portfolio quarter"`）：`position: relative; display: inline-flex; align-items: center; padding: 3px; border-radius: 10px; background: var(--seg-bg); border: 1px solid var(--border);`
    - 滑动指示胶囊 `.trm-tab-pill`：`position: absolute; top: 3px; left: 0; height: calc(100% - 6px); border-radius: 7px; background: var(--seg-active-bg); box-shadow: var(--seg-active-shadow); pointer-events: none;`，由无过冲弹簧 `k=245, d=36, m=1.2` 驱动 `translateX` 与 `width`。
    - 3 枚按钮（`Q1` / `Q2` / `Q3`）：`height: 32px; padding: 0 12px; border: 0; border-radius: 7px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`，选中态 `color: var(--fg);`。
- **矩形树图绘区 `.trm-plot`**：
  - `position: relative; width: 100%; min-width: 0; height: 320px; border-radius: 8px; outline: none;`（`@media (max-width: 639px)` 高度 `288px`；在 `1280×800` 下实测 `672×320px`）。经 `ResizeObserver` 实测宽高传入 `layoutTreemap`。
  - 12 个常驻矩形块按钮 `.trm-tile`：
    - `position: absolute; overflow: hidden; border: 2px solid var(--bg); border-radius: 8px; text-align: left; color: #ffffff; cursor: pointer; outline: none; padding: 0;`
    - 内部高亮薄罩 `.trm-tile-veil`：`position: absolute; inset: 0; background: rgba(255, 255, 255, 0.12); pointer-events: none; opacity: 0;` 激活块为 `1`（`100ms cubic-bezier(0.16, 1, 0.3, 1)`）。
    - 内部文字容器 `.trm-tile-content`：`position: absolute; top: 12px; left: 12px; right: 12px; min-width: 0; pointer-events: none;`（`<640px` 为 `8px`）：
      - 阈值判断：`showLabel = width >= 52 && height >= 32`，`showValue = width >= 70 && height >= 56`。
      - 资产代码 `.trm-tile-label`：`display: block; font-size: 14px; font-weight: 500; line-height: 18px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`（`<640px` 为 `12px`）。
      - 金额数值 `.trm-tile-val`：`margin-top: 4px; display: block; font-family: var(--font-mono); font-size: 12px; line-height: 16px; opacity: 0.8; font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`（`<640px` 为 `11px`）。
    - 键盘聚焦 `:focus-visible`：`box-shadow: inset 0 0 0 2px #ffffff;`。
    - 值为 `0` 时退出淡出 `opacity: 0`（`100ms`）并置 `inert` 与 `pointer-events: none`；重现时 `180ms` 淡入。
- **底部行业图例 `.trm-legend`**：
  - `margin: 16px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: 12px; line-height: 16px;`
  - 4 项（`Technology` / `Healthcare` / `Finance` / `Energy`）：每项 `6×6px` 圆角行业色点 + `6px` 间距 + `var(--muted-fg)` 文案。
- **浮动信息卡 `.trm-tooltip`**：
  - `position: fixed; z-index: 40; pointer-events: none; width: max-content; max-width: 256px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--tooltip-bg); color: var(--fg); padding: 10px 12px; box-shadow: var(--tooltip-shadow); font-size: 12px; line-height: 16px;`
  - 锚定定位（键盘聚焦或 `?active=` 初始化时）：以块几何中心 `(anchorX = tileRect.left + tileRect.width / 2, anchorY = tileRect.top + tileRect.height / 2)` 为基准，`left = clamp(anchorX - tipW / 2, 8, vw - tipW - 8)`，`top = anchorY - 10 - tipH`（若 `< 8` 则向下翻转至 `anchorY + 10`）；指针悬停时跟随指针并在视口内钳位防裁切。
  - 内容（`display: flex; flex-direction: column; gap: 6px;`）：
    1. 行业名（如 `Technology`，`var(--muted-fg)`）
    2. 资产代码（如 `AQX`，`font-weight: 500; color: var(--fg);`）
    3. 等宽指标行（`font-family: var(--font-mono); font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; gap: 8px;`）：主金额（`$210K`，`font-weight: 500`，切换块时 `200ms` 逐位垂直滚动）+ `·`（`var(--muted-fg)`）+ 占比（`17.9%`，`var(--muted-fg)`，同步滚动）。
- **读屏数据表 `.trm-sr-only`**：隐藏 `<table>`，列 `Item` / `Value` / `Share` / `Details`，包含全部 12 项（含 Q3 中 0 值的 `TQN`）。

## 5. 弹簧物理与交互细节

1. **季度切换弹簧（`SPRING_LAYOUT`）**：`stiffness = 360, damping = 32, mass = 0.6`（4 子步积分，收敛即停 `rAF`），切换 Q1 / Q2 / Q3 时同步驱动所有可见块的 `x/y/width/height` 平滑形变，窗口缩放时 0ms 即时重排。
2. **分段胶囊弹簧（`SPRING_TABS`）**：`stiffness = 245, damping = 36, mass = 1.2`（无过冲滑动）。
3. **二维空间键盘漫游**：块采用漫游 `tabindex="0"`，`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` 按块中心坐标计算 `forward = (horizontal ? dx : dy) * dir` 与 `cross = Math.abs(horizontal ? dy : dx)`，在 `forward > 0.01` 候选中取 `score = forward + cross * 2` 最小者移动焦点；`Home`/`End` 跳首/尾可见块；`Escape` 隐藏浮卡；切季度若焦点块归零消失则自动迁焦至同组或首个可见替代块。
4. **`prefers-reduced-motion: reduce`**：跳过弹簧、透明过渡与数字滚动，直接落定终态。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?quarter=q1|q2|q3`：初始季度（默认 `q1`）。
- `?active=<tileId>`：预高亮指定块（如 `AQX`）并显示中心锚定浮卡。
- `?static=1`：跳过所有弹簧与滚动动画，首帧静止落定。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&quarter=q1&active=AQX`，浅色模式。
