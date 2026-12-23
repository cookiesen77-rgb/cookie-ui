# 错峰波浪进度投票（Poll Vote）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Poll Vote（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/micro-interactions/poll-vote`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。
- 百分比与总票数开 `font-variant-numeric: tabular-nums` 时在同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.plv-` 前缀，并含 `[hidden] { display: none !important; }`。

- **浅色**：`--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-60: rgba(242, 242, 242, 0.62)`，`--muted-fg: #6b6b6b`，`--muted-fg-50: rgba(107, 107, 107, 0.5)`，`--border: rgba(23, 23, 23, 0.08)`，`--primary: #171717`，`--primary-fg: #fafafa`，`--primary-15: rgba(23, 23, 23, 0.12)`，`--primary-40: rgba(23, 23, 23, 0.4)`，`--focus-solid: #171717`
- **深色**：`--bg: #151515`，`--fg: #f2f2f2`，`--muted: #222222`，`--muted-60: rgba(34, 34, 34, 0.62)`，`--muted-fg: #949494`，`--muted-fg-50: rgba(148, 148, 148, 0.55)`，`--border: rgba(255, 255, 255, 0.08)`，`--primary: #f5f5f5`，`--primary-fg: #151515`，`--primary-15: rgba(245, 245, 245, 0.15)`，`--primary-40: rgba(245, 245, 245, 0.42)`，`--focus-solid: #f2f2f2`

## 3. 投票选项与计票规则

3 个选项（基础总票 `100`）：
1. `springs` — `"Springs"` | 基础票数 `42`
2. `curves` — `"Easing curves"` | 基础票数 `27`
3. `both` — `"Both, it depends"` | 基础票数 `31`

- 未投票态：`total = 100`，所有进度条 `scaleX(0)`，百分比隐藏，底部显示 `"100 votes"` 且隐藏 `Reset`。
- 已投票态：`total = 101`，选中项票数 `+1`，每项百分比 `Math.round((votes / 101) * 100)`（如投 `springs`：`Springs` `43%`、`Easing curves` `27%`、`Both, it depends` `31%`，底部 `"101 votes"` + `"Reset"`）。

## 4. 精确页面布局与几何

- **居中舞台 `.plv-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **投票组 `<fieldset class="plv-poll" aria-label="Poll">`**（去默认边框与内边距）：`width: 100%; max-width: 288px; min-width: 0; display: flex; flex-direction: column; gap: 8px;`
- **选项胶囊按钮 `.plv-option`**（`type="button"`, `aria-pressed="true|false"`）：
  - `position: relative; isolation: isolate; display: flex; height: 40px; width: 100%; align-items: center; justify-content: space-between; gap: 12px; overflow: hidden; border-radius: 9999px; border: 1px solid var(--border); background: transparent; padding: 0 12px; font-size: 14px; line-height: 20px; color: var(--fg); cursor: pointer;`
  - 选中态：`border-color: var(--primary-40); font-weight: 500;`；未选中按下 `scale(0.98)`。
  - **进度底条 `.plv-bar`**：`position: absolute; inset: 0; z-index: -1; transform-origin: left center; pointer-events: none;`（选中行 `var(--primary-15)`，其余 `var(--muted)`）。
  - **左区 `.plv-lead`**：`display: flex; min-width: 0; align-items: center; gap: 10px;`
    - 单选圆环 `.plv-mark`：`width: 16px; height: 16px; flex-shrink: 0; border-radius: 9999px; border: 1px solid var(--muted-fg-50); display: grid; place-items: center;`；选中时边框切 `--primary`，内部 `.plv-mark-fill`（`inset: -1px; background: var(--primary);`）由 `SPRING_PRESS (k=500, d=30, m=0.6)` 弹放 `scale 0→1`，内嵌 `10×10` SVG（`stroke-width: 3.5`, `color: var(--primary-fg)`）路径 `M5 12.5l4.5 4.5L19 7.5` 延迟 `80ms` 后在 `260ms EASE_OUT` 描边绘出。
    - 文本 `.plv-label`：单行截断。
  - **百分比 `.plv-pct`**：`flex-shrink: 0; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */`（选中行 `--primary`，其余 `--muted-fg`）；投票时由 `opacity: 0; translateX(6px)` 经 `200ms EASE_OUT` 滑入并由 `700ms EASE_OUT` 计数至目标值。
- **底栏 `.plv-footer`**：`display: flex; align-items: center; justify-content: space-between; padding: 0 4px; min-height: 20px; font-size: 12px; line-height: 16px; color: var(--muted-fg);`
  - 左侧总票数 `.plv-total`（`tabular-nums` + `/* tnum-checked: Inter spacing verified */`）+ 右侧轻量 `"Reset"` 按钮（`padding: 2px 6px; margin-right: -4px; border-radius: 6px;`，仅已投票时显示）+ `aria-live="polite"` 读屏播报。

## 5. 错峰波浪、退场、键盘与音效

- **首次投票（`null → id`）**：所选行 `delay = 0` 领跑，其余行按 `order = index < chosenIndex ? index + 1 : index` 以 `60ms` 节拍错峰经 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 展开进度条并滑入计数。
- **改票（`idA → idB`）**：全部进度条 `delay = 0` 同步 `SPRING_LAYOUT` 滑移至新比例，数字同步滚至新值。
- **重置清空（`Reset`）**：进度条经 `220ms EASE_IN` 快速排空，百分比 `140ms EASE_IN` 淡出，总票回 `100 votes`。
- 交互后懒初始化 Web Audio 合成轻脆拨盘卡扣声（`select`）；支持键盘聚焦与 `:focus-visible`；收敛后、`?static=1` 与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?value=springs|curves|both|none`（默认 `none`）。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&value=springs`，浅色模式。
