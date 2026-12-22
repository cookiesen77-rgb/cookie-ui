# 单色相活跃度热力日历（Heat Calendar）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Heat Calendar（MIT License，Copyright (c) 2026 Saurabh Chauhan，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁止 `* Variable` 及禁用系统字体）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 初始化时调用 `document.fonts.load` 预热 4 个字重，并放置视觉隐藏预热节点确保全部 4 个字重加载。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本**仅解析 `?theme=light|dark`**，并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件）。全部样式类统一使用 `.hcal-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--hcal-accent: oklch(72% 0.18 195)`，`--hcal-empty: color-mix(in srgb, var(--fg) 6%, transparent)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--hcal-accent: oklch(80% 0.18 195)`，`--hcal-empty: color-mix(in srgb, var(--fg) 6%, transparent)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`

## 3. 确定性数据集与 UTC 日期计算

- 常量：`WEEKS = 16`，`MAX_COUNT = 14`，`UNIT = "commits"`，`DEFAULT_END = "2026-12-22"`（UTC 2026-12-22，星期二；可通过 `?end=YYYY-MM-DD` 覆盖）。
- 全 UTC 日期辅助函数：
  - `startOfDay(d)` 归零至 UTC 00:00:00.000；`addDays(d, n)` 按 UTC 加 `n` 天；
  - `mondayOf(d) = addDays(startOfDay(d), -((d.getUTCDay() + 6) % 7))`；
  - `start = addDays(mondayOf(end), -(WEEKS - 1) * 7)`（对 `2026-12-22` 为 `2026-09-07`）；
  - `dateOf(w, d) = addDays(start, w * 7 + d)`；`isFuture(w, d)` 为 `dateOf(w, d) > end`（末周 `w = 15` 仅渲染周一 `d = 0` 与周二 `d = 1`，周三至周日不渲染）。
- 确定性活跃度函数（周末略低）：
  ```js
  function demoLevel(week, day) {
    const s = Math.sin(week * 12.9898 + day * 78.233) * 43758.5453;
    const r = s - Math.floor(s);
    return day >= 5 ? Math.max(0, r - 0.55) * 1.4 : r;
  }
  ```
- 分桶与单色相着色：
  - `STEPS = [0, 24, 46, 70, 94]`
  - `level(w, d) = Math.max(0, Math.min(1, values[w][d]))`
  - `bucket(v) = Math.min(4, Math.floor(v * 5))`
  - `fill(b) = b === 0 ? 'var(--hcal-empty)' : 'color-mix(in srgb, var(--hcal-accent) ' + STEPS[b] + '%, transparent)'`
  - `count(v) = Math.round(v * MAX_COUNT)`
- 英文 UTC 日期格式（`Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ... })`）：
  - `day`: `{ weekday: 'short', month: 'short', day: 'numeric' }`
  - `month`: `{ month: 'short' }`
  - `range`: `{ month: 'short', day: 'numeric' }`（区间连接符为 ` – ` 即空格 + `\u2013` + 空格，如 `Sep 7 – Dec 22`、`Nov 3 – Nov 27`）
- 月份列标规则：每列取该列周一的月份，仅在 `w === 0` 或月份变化时标注；若 `cols[1]` 或 `cols[2]` 已有标签则隐藏 `cols[0]`（对 `2026-12-22` 在列 `w=0, 4, 8, 13` 显示 `Sep`、`Oct`、`Nov`、`Dec`）。

## 4. 页面布局与精确几何

- **居中舞台 `.hcal-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **主容器 `.hcal-root`**：`width: fit-content; max-width: 100%;`
- **热力网格 `.hcal-grid`**：
  - 几何常数：`CELL = 16`, `GAP = 4`, `PITCH = 20`, `MONTH_ROW = 12`。
  - `position: relative; display: grid; width: 316px; max-width: 100%; grid-template-columns: repeat(16, minmax(0, 1fr)); grid-template-rows: 12px repeat(7, auto); gap: 4px; user-select: none;`
  - **月份标签 `.hcal-month`**：置于 `grid-column: w + 1; grid-row: 1;`，`white-space: nowrap; font-size: 11px; line-height: 1; font-weight: 400; color: var(--muted-fg); transition: color 200ms;`；当 `hotMonth === c.m` 时高亮为 `var(--fg)`。
  - **日期格（第 2–8 行，Mon..Sun，跳过未来格）**：
    - 外容器 `.hcal-cell-wrap`：`position: relative; display: block; aspect-ratio: 1 / 1; width: 100%; grid-column: w + 1; grid-row: d + 2; transition: opacity 200ms;`；降透态（`step !== null && step !== b` 或存在区间且格序号 `w*7+d` 在 `[span.lo, span.hi]` 之外）设为 `opacity: 0.25`，层叠 `z-index: lift > 1 ? 3 - dist : 0`。
    - 命中按钮 `<button class="hcal-cell-btn" data-heat-cell="${w}-${d}">`：`position: absolute; inset: -2px; padding: 0; border: 0; border-radius: 5px; background: transparent; cursor: pointer; outline: none;`（覆盖半个 4px 间隙实现零死区），`aria-label="{count} commits on {date}"`、`aria-pressed={isEnd}`，`:active { transform: scale(0.9); }`、`:focus-visible { box-shadow: 0 0 0 2px var(--focus-ring); z-index: 6; }`。
    - 视觉块 `<span class="hcal-cell-tile">`：`pointer-events: none; position: absolute; inset: 2px; display: block; border-radius: 4px; background: fill(b); transition: box-shadow 150ms;`
      - 锚定/锁定端点（`isEnd`）：`box-shadow: 0 0 0 2px var(--bg), 0 0 0 3.5px var(--fg);`
      - 内部悬停描边 `.hcal-hover-ring`（仅 `on && !isEnd` 显示）：`position: absolute; inset: 0; border-radius: inherit; border: 1.5px solid color-mix(in srgb, var(--fg) 55%, transparent);`
- **悬浮读数胶囊 `.hcal-tooltip-pos` + `.hcal-tooltip`**（`role="tooltip"`，挂在 `.hcal-grid` 内）：
  - `.hcal-tooltip-pos`：`position: absolute; top: 0; left: 0; z-index: 30; pointer-events: none;`
  - `.hcal-tooltip`：`display: inline-flex; flex-wrap: nowrap; align-items: center; gap: 6px; white-space: nowrap; border-radius: 13px; border: 1px solid var(--border); background: var(--tooltip-bg); padding: 4px 12px; font-family: var(--font-sans); font-size: 12px; line-height: 16px; color: var(--fg); box-shadow: var(--tooltip-shadow);`
  - 锚定坐标：相对目标格外容器 `.hcal-cell-wrap` 水平居中，视口水平钳位 `[8, vw - tipW - 8]`；垂直位于格顶上方 `8px`（`wrapRect.top - 8 - tipRect.height`），顶部不足 `8px` 则翻至下方 `wrapRect.bottom + 8`，再转换为相对 `.hcal-grid` 的 `translate3d(localX, localY, 0)`。
  - 胶囊内三项（`gap: 6px`）：
    1. `.hcal-tip-count`（`display: inline-flex; align-items: baseline; gap: 4px; font-family: var(--font-mono); font-weight: 500; font-variant-numeric: tabular-nums;`）：逐位竖向滚动 `NumberTicker`（`height: 1.1em; line-height: 1.1em; width: 1ch; clip-path: inset(0); transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1)`，单格显示当日 `count`，区间显示 `spanTotal`）+ `commits`（对 `span=8-1,11-4` 为 `163 commits`）。
    2. `.hcal-tip-date`（`color: var(--muted-fg)`）：单日如 `Tue, Nov 3`，区间如 `Nov 3 – Nov 27`。
    3. `.hcal-tip-days`（`color: var(--muted-fg)`，仅 `days > 1` 显示）：如 `25 days`。
- **底部图例栏 `.hcal-legend`**：
  - `margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;`
  - 左侧 `.hcal-range-label`：`Sep 7 – Dec 22`（`12px`, `line-height: 16px`, `var(--muted-fg)`）。
  - 右侧 `.hcal-scale`：`display: inline-flex; align-items: center; gap: 4px;`：`less`（`12px`, `margin-right: 2px`, `var(--muted-fg)`）+ 5 枚 `<button class="hcal-swatch">`（`12×12px`, `border-radius: 3px`, `background: fill(i)`，激活态 `scale(1.25)`）+ `more`（`12px`, `margin-left: 2px`, `var(--muted-fg)`）。
- **隐藏读屏汇总表 `.hcal-sr-only`**：按周记录日期范围与提交总数。

## 5. 弹簧物理与交互细节

1. **`SPRING_PRESS`**：`stiffness = 500, damping = 30, mass = 0.6`（4 子步积分，收敛后立即停止 `requestAnimationFrame`）。
2. **两阶段动画**：初载（非 `?static=1` 且非减少动态）以 `(w + d) * 18ms` 延迟从 `scale(0.4), opacity: 0` 对角波弹入；`(16 + 7) * 18 + 500 = 914ms` 后进入 `settled = true`，细指针（`@media (hover: hover) and (pointer: fine)`）悬停时按切比雪夫距离 `dist` 触发 `LIFT = [1.3, 1.08, 1.03]` 邻居涟漪（延迟 `Math.min(dist, 3) * 30ms`）。
3. **三步区间框选**：第 1 次点击锚定起点并降透外部，移动悬停实时预览区间总提交数；第 2 次点击不同格锁定 `{ start, end }`（两端双环，浮卡固定于终点格）；第 3 次点击任意格、再点起点或按 `Escape` 清空。
4. **图例过滤与二维键盘漫游**：悬停/聚焦/点击图例 5 档色块过滤对应活跃度桶；网格按钮采用漫游 `tabindex="0"` 支持 `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`/`Escape`（自动跳过未来格）。
5. **`prefers-reduced-motion: reduce`**：跳过对角波、涟漪缩放、图例缩放与数字滚动。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过入场波与动画，首帧静止落定。
- `?end=YYYY-MM-DD`：覆盖默认截止日 `2026-12-22`。
- `?hover=w-d`：预悬停指定格。
- `?span=w1-d1,w2-d2`：预锁定区间（如 `8-1,11-4` 对应 `163 commits` · `Nov 3 – Nov 27` · `25 days`，月标 `Nov` 高亮）。
- `?step=0..4`：预激活图例强度过滤档位。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&span=8-1,11-4`，浅色模式。
