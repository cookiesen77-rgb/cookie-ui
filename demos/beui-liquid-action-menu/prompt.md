# 液态元球动作菜单（Liquid Action Menu）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Liquid Action Menu（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，并用 `:root[data-theme="dark"]` 覆盖（由 `<head>` 内联脚本解析 `?theme=light|dark`）。全部样式类名统一使用 `.lam-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #0b0b0b`，`--muted: #f5f5f5`，`--muted-fg: #636363`
- `--primary: #171717`，`--primary-fg: #fafafa`
- `--border: rgba(11, 11, 11, 0.08)`，`--border-strong: rgba(11, 11, 11, 0.14)`
- `--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #1c1c1c`，`--muted-fg: #8c8c8c`
- `--primary: #f5f5f5`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.14)`
- `--focus-ring: #f5f5f5`

## 3. 页面布局、精确几何与中性动作

- 居中舞台 `.lam-stage`：`position: relative; min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg); font-family: var(--font-sans); overflow: hidden;`
- 居中画框 `.lam-canvas`：`position: relative; width: 100%; max-width: 520px; height: 368px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 16px;`
- 顶部状态提示 `.lam-status`（`aria-live="polite"`）：`position: absolute; top: 6px; left: 0; right: 0; margin: 0; text-align: center; font-size: 16px; line-height: 22px; font-weight: 400; color: var(--muted-fg);`，默认文案 `Pick an action`。
- **菜单根节点 `.lam-root`**：`position: relative; isolation: isolate; display: inline-flex; flex-direction: column; align-items: flex-end; gap: 12px; pointer-events: none;`
- **液态元球滤镜层 `.lam-goo`**（`aria-hidden="true"`）：
  - `position: absolute; inset: -32px; z-index: -1; pointer-events: none; filter: url(#lam-goo-filter);`（`GOO_PAD = 32` 避免高斯模糊边缘被裁切）。
  - 内联隐藏 `<svg width="0" height="0">` 定义滤镜 `#lam-goo-filter`（`x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"`）：
    - `<feGaussianBlur id="lam-blur" in="SourceGraphic" stdDeviation="5" result="blur" />`
    - `<feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="goo" />`
    - `<feComposite in="SourceGraphic" in2="goo" operator="atop" />`
  - 内部放置 1 枚 `.lam-disc`（与触发钮完全重合的圆形液态母体，`border-radius: 9999px; background: var(--primary);`）及 4 枚 `.lam-blob`（`position: absolute; inset: 0; visibility: hidden;`）。
- **圆形触发钮 `.lam-trigger`**（DOM 排在列表之前确保 Tab 顺序，视觉借 `order: 2` 位于列表下方）：
  - `pointer-events: auto; position: relative; order: 2; width: 56px; height: 56px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 9999px; background: var(--primary); color: var(--primary-fg); cursor: pointer; outline: none;`
  - `:focus-visible`：`box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--focus-ring);`
  - 内部 `22×22` 加号 SVG（`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `<path d="M5 12h14"/><path d="M12 5v14"/>`），展开态经 `300ms cubic-bezier(0.16, 1, 0.3, 1)` 旋转 `45deg` 成为 `×`（`prefers-reduced-motion: reduce` 下改切换静态 `×` SVG）。
- **动作列表 `.lam-list`**（`order: 1`，右对齐 `align-items: flex-end`，`gap: 12px`，常驻布局以便 `ResizeObserver` 测量，收起态挂 `inert` 且 `pointer-events: none`，展开态移去 `inert` 且 `pointer-events: auto`）：
  - 4 枚动作胶囊 `.lam-pill`（自上而下，右对齐堆叠在触发钮正上方）：
    - `position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 22px; border: 0; border-radius: 9999px; background: transparent; color: var(--fg); font-family: var(--font-sans); font-size: 17px; line-height: 24px; font-weight: 400; white-space: nowrap; cursor: pointer; outline: none;`
    - `:focus-visible`：`box-shadow: 0 0 0 2px var(--focus-ring);`
    - 双层背景容器（按压果冻缩放外层 `.lam-press-layer` 与落定果冻缩放内层 `.lam-surface-layer` 相乘，图标与文字不缩放不变形）：
      - `.lam-surface-layer`：`position: absolute; inset: 0; border-radius: 9999px; border: 1px solid var(--border-strong); background: var(--bg); transition: background-color 150ms cubic-bezier(0.16, 1, 0.3, 1);`，细指针悬停切 `background: var(--muted)`。
  - **4 项中性动作、回执文案与 `16×16` 线性 SVG 路径**（`stroke-width="1.75"`）：
    1. `Import asset`（选中回执 `Asset queued`）：`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>`
    2. `New draft`（选中回执 `Draft created`）：`<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>`
    3. `Copy link`（选中回执 `Link copied`）：`<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>`
    4. `Quick capture`（选中回执 `Capture ready`）：`<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>`

## 4. 精确液态元球与果冻物理公式

每枚胶囊拥有线性进度 `p ∈ [0, 1]`（单程 `DURATION = 0.65s`，收起沿完全相同的轨迹倒放；错峰步长 `STAGGER = 0.05s`；中途点击立刻以剩余比例反向，零等待）：
- **错峰顺序**：展开时最远项（`Import asset`）先分离；收起时最近项（`Quick capture`）先回缩，但若刚刚点击选中某项，该选中项排在最后回缩以便读清选择。
- **阶段曲线与形变参数**：
  - `RISE_EASE = cubicBezier(0.5, 0, 0.15, 1)`，`RISE = 0.36`，`SPREAD = 0.32`，`SPREAD_END = 0.53`
  - `rise = RISE_EASE(clamp01(p / 0.36))`，`spread = 1 - (1 - clamp01((p - 0.32) / 0.21)) ** 3`
  - 越位弹跳：`bounceAt(p) = 7 * sin(PI * clamp01((p - 0.29) / 0.23))`
  - 体积守恒果冻余振：`x = clamp01((p - 0.5) / 0.5)`，`jellyAt(p) = 0.17 * sin(3 * PI * x) * (1 - x) ** 1.6`，宽乘 `1 + jelly`、高乘 `1 - jelly * 0.7`
  - 高速拉伸与着陆压扁：`DROP_W = 0.42`, `DROP_H = 0.62`, `STRETCH = 9`, `LAND = 3`，用 `clip-path: inset(top right bottom left round r)` 裁切 `.lam-blob`（坐标计入 `GOO_PAD = 32`）
  - 颜色渐变与显隐：`tint = clamp01(spread / phases(0.51).spread)`，`backgroundColor = color-mix(in oklab, var(--bg) ${tint*100}%, var(--primary))`；`p <= 0.0005` 或 `p >= 0.999` 时设 `visibility: hidden` 避免静止时染脏胶囊描边
- **动态滤镜与母体胀缩**：
  - `moving = max_i sin(PI * p_i)` → `#lam-blur` 的 `stdDeviation = 5 + 2.5 * moving`（运动时增稠拉丝，静止回归 `5` 不粘连）
  - `leaving = max_i (p_i > 0.001 && rise_i < 0.35 ? sin(PI * rise_i / 0.35) : 0)` → `.lam-disc` 缩放 `1 + 0.1 * leaving`
- **胶囊内容模糊入场**：
  - 胶囊按钮整体透明度 `p ∈ [0.51, 0.58]` 映射 `0 → 1`
  - 图标透明度与模糊 `p ∈ [0.53, 0.65]`（`blur(4px) → none`）
  - 标签透明度与模糊 `p ∈ [0.56, 0.70]`（`blur(4px) → none`）
- **胶囊按压果冻弹簧（`JELLY_PRESS`）**：`stiffness = 650, damping = 13, mass = 0.6`，`pointerdown` 将 `.lam-press-layer` 压至 `scale(1.06, 0.88)`，抬起弹回 `scale(1, 1)` 带弹性余振，文字不形变。

## 5. 键盘、关闭机制、减少动态与 URL 参数

- 点击触发钮严格「开 → 关」切换；点击外部静默收起；`Escape` 收起并归还焦点至触发钮；展开态内支持 `ArrowUp`/`ArrowDown` 循环聚焦胶囊与标准 `Tab`。
- `prefers-reduced-motion: reduce`：移除 SVG goo 滤镜、液滴、果冻缩放与文字模糊，改为 `150ms` 纯透明度切换并切换触发钮静态加号/关闭图标。
- URL 参数：`?theme=light|dark`、`?open=1`、`?static=1`（立即落定终态 `p = 1`）、`?t=<秒>`（按 `p_i = clamp01((t - i * 0.05) / 0.65)` 确定性冻结中间液态元球帧）、`?status=<文案>`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?open=1&static=1`，浅色模式。
