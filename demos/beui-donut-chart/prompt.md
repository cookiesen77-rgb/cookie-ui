# 圆角分段环形图（Donut Chart）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Donut Chart（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外系统字体）：
- `Inter`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 在页面内提供不可见预热节点（覆盖 `400` 与 `500` 字重）并调用 `document.fonts.load` 预热。中心金额与图例数值规则开启 `font-variant-numeric: tabular-nums; /* tnum-checked: Inter comma spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。全部样式类统一使用 `.dnt-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`，`--focus-ring: #f2f2f2`

## 3. 中性数据集与圆弧精确几何

- 4 个中性套餐月营收分段（总计 `$115,150`）：
  1. `{ id: "team",       name: "Team",       value: 42900, color: "#2563eb" }`（`37.3%`, `$42,900`）
  2. `{ id: "business",   name: "Business",   value: 31250, color: "#38bdf8" }`（`27.1%`, `$31,250`）
  3. `{ id: "enterprise", name: "Enterprise", value: 22600, color: "#0d9488" }`（`19.6%`, `$22,600`）
  4. `{ id: "starter",    name: "Starter",    value: 18400, color: "#fbbf24" }`（`16.0%`, `$18,400`）
- 金额格式化：`value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })`，占比 `(share * 100).toFixed(1) + "%"`。
- 精确圆角圆弧模型（`viewBox="0 0 200 200"`, `CENTER = 100`, `THICKNESS = 22`, `GAP_DEG = 3`, `RADIUS = 100 - 22 / 2 - 8 = 81`）：
  - `capDegrees = ((THICKNESS / 2) / RADIUS) * (180 / Math.PI)`（≈ `7.780565°`）
  - `inset = single ? 0 : GAP_DEG / 2 + capDegrees`（≈ `9.280565°`）
  - 极坐标点（顺时针自 12 点钟 `0°`）：`x = 100 + 81 * Math.sin(deg * Math.PI / 180)`，`y = 100 - 81 * Math.cos(deg * Math.PI / 180)`。
  - 每段圆弧从 `start = cursor + inset` 到 `end = Math.max(start + 0.01, cursor + sweep - inset)`：
    `M x1 y1 A 81 81 0 ${end - start > 180 ? 1 : 0} 1 x2 y2`

## 4. 页面布局与精确几何

- **居中舞台 `.dnt-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)`：`padding: 20px 16px;`）。
- **主容器 `.dnt-shell`**：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column; gap: 12px;`
- **主网格 `.dnt-grid`**：`display: grid; align-items: center; gap: 24px; grid-template-columns: 1fr;`；`@media (min-width: 640px)`：`grid-template-columns: minmax(0, 240px) 1fr;`。
- **左列环形图 `.dnt-plot`**：`position: relative; margin: 0 auto; aspect-ratio: 1 / 1; width: 100%; max-width: 256px;`（`@media (min-width: 640px)`：`max-width: 240px;`）。
  - `<svg viewBox="0 0 200 200" role="img" aria-label="Monthly revenue by plan" class="dnt-svg">`（`width: 100%; height: 100%; display: block; overflow: visible;`）
  - 背景轨道圆：`<circle cx="100" cy="100" r="81" fill="none" stroke="var(--muted)" stroke-width="22" opacity="0.6" />`
  - 可视分段组 `<g id="dnt-ring-group">`（绕环心 `100, 100`）：
    - 首次入场（非 `?static=1` 且非减少动态）：整体从 `rotate(-90deg) scale(0.88) opacity(0)` 经 `900ms EASE_OUT` 扫入至 `rotate(0) scale(1) opacity(1)`，各段错峰 `150ms + index * 60ms` 淡入（`400ms EASE_OUT`）。
    - 每段 `<path fill="none" stroke=seg.color stroke-width="22" stroke-linecap="round" pointer-events="none" aria-hidden="true">`：
      - 聚焦段绕 `(100, 100)` 弹出至 `scale(1.05)`（通过 `translate(100 100) scale(s) translate(-100 -100)`，由 **`SPRING_LAYOUT (k=360, d=32, m=0.6)`** 驱动）；其余兄弟段降透至 `opacity: 0.3`（`400ms EASE_OUT`）。
  - **静态命中弧层 `<g id="dnt-hits-group">`**：同路径 `d`，`fill="none" stroke="transparent" stroke-width="30" stroke-linecap="round" cursor="pointer"`；绝不缩放，防止悬停弹出时指针滑离引发抖动。
- **中心读数叠加 `.dnt-center`**（`pointer-events: none; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center;`）：
  - 内容盒 `.dnt-center-box`：`position: relative; max-width: 56%; min-width: 0;`（`aria-live="polite"`）
  - 主金额 `.dnt-center-val`：`margin: 0; font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.025em; color: var(--fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter comma spacing verified */`
    - 内嵌 **`DigitSwap`**：按位固定槽（数字位 `width: 1ch; text-align: center;`，标点自然宽，不可见占位保留基线，`height: 1.1em; line-height: 1.1em; clip-path: inset(0)`）。数值增大向上滚（`+45% → 0 → -45%`）、减小向下滚（`-45% → 0 → +45%`），`180ms EASE_OUT` + `6ms` 字间错峰；减少动态改 `120ms` 原地淡换；`?static=1` 直接静态渲染。
  - 副说明 `.dnt-center-caption-wrap`：`position: relative; margin-top: 4px; height: 16px; overflow: hidden;`
    - 切换时旧说明 `0 → -100%` 滑出、新说明 `100% → 0` 滑入（`220ms EASE_OUT`）。
    - 无聚焦段：`Monthly revenue`（`12px/16px --muted-fg`）。
    - 有聚焦段：`8×8px` 圆形色点 + `gap: 6px` + `{name} · {(share*100).toFixed(1)}%`（如 `Team · 37.3%`，`white-space: nowrap; font-size: 12px; line-height: 16px; color: var(--muted-fg);`）。
- **右列图例 `.dnt-legend`**：`list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; min-width: 0;`
  - 每行 `<button type="button" class="dnt-row" aria-pressed="true|false">`：
    - `width: 100%; border: 0; border-radius: 12px; padding: 8px 12px; text-align: left; background: transparent; font-family: var(--font-sans); color: var(--fg); cursor: pointer;`
    - 聚焦态（`.is-active`）：`background: var(--muted);`；非激活细指针悬停：`background: color-mix(in srgb, var(--muted) 60%, transparent);`
    - 选中筛选态（`.is-selected`）：`box-shadow: inset 0 0 0 1px var(--border-strong);`
    - `:focus-visible`：`outline: 2px solid var(--focus-ring); outline-offset: 2px;`
    - 顶行 `.dnt-row-head`：`display: flex; align-items: center; gap: 12px;`
      1. `10×10px` 圆形色点
      2. 套餐名 `.dnt-row-name`：`flex: 1; min-width: 0; truncate; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg);`
      3. 右侧数值 `.dnt-row-nums`：`flex-shrink: 0; text-align: right; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; /* tnum-checked: Inter comma spacing verified */` → 占比（`font-weight: 500; color: var(--fg);`）+ 金额（`margin-left: 8px; font-weight: 400; color: var(--muted-fg);`）
    - 占比条 `.dnt-bar-track`：`display: block; margin-top: 8px; margin-left: 22px; height: 4px; border-radius: 9999px; background: var(--muted); overflow: hidden;`
      - 填充 `.dnt-bar-fill`：`width: 100%; height: 100%; border-radius: 9999px; transform-origin: left center; background: seg.color;`（入场由 `SPRING_LAYOUT` 延迟 `200ms + index * 60ms` 展开至 `scaleX(seg.share)`）。
- **底部筛选状态栏 `.dnt-status`**（`<p aria-live="polite">`）：`margin: 0; padding: 0 4px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`，选中时显示 `Filtering by {name}`，未选中显示 `Select a plan to filter`。

## 5. 交互状态机与降级

- 细指针悬停静态命中弧或图例行、或键盘聚焦图例行同步驱动 `active`（环段弹簧弹出 + 中心 `DigitSwap` 按增减方向滚字 + 副说明滑换 + 图例行高亮）；点击图例行或环段切换 `selected` 筛选态。
- 图例支持 `ArrowDown` / `ArrowUp` 循环焦点漫游、`Home` / `End` 跳首尾、`Escape` 清除 `active` 与 `selected`。
- 所有弹簧与补间收敛后立即停止 `rAF`（静止 500ms 内 `0` 空转）；`prefers-reduced-motion: reduce` 跳过扫入、弹簧与位移，改为即时或 120ms 淡换。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有扫入、错峰与弹簧动画，首帧静止落定。
- `?active=team|business|enterprise|starter`：预聚焦对应环段（环段 `scale(1.05)` 弹出、兄弟段 `opacity: 0.3`、中心显示该段金额与说明、对应图例行 `var(--muted)` 背景）。
- `?selected=team|business|enterprise|starter`：预选中对应筛选套餐（图例行内描边 `1px var(--border-strong)`、底部显示 `Filtering by {name}`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&active=team&selected=team`，浅色模式。
