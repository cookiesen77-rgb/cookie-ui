# 垂直刻度预览导轨（Preview Rail）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Preview Rail（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/preview-rail`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400` / `500` / `600`）并调用 `document.fonts.load` 预热。
- 所有含 `font-variant-numeric: tabular-nums` 的 CSS 规则块内必须附 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 内 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（不读 `?scheme=`）并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.pvr-` 前缀，并含 `[hidden] { display: none !important; }`。

- **浅色**：`--bg: #f6f6f5`，`--surface: #ffffff`，`--card: #ffffff`，`--fg: #171717`，`--fg-secondary: #4a4a4a`，`--muted: #f2f2f1`，`--muted-fg: #666666`，`--tick-idle: #8c8c8c`，`--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`，`--pill-bg: #f2f2f0`，`--pill-border: rgba(23, 23, 23, 0.07)`，`--section-active-bg: rgba(23, 23, 23, 0.032)`，`--active-dot: #171717`，`--focus-solid: #171717`，`--shadow-shell: 0 1px 2px rgba(0, 0, 0, 0.03), 0 8px 24px -8px rgba(0, 0, 0, 0.06)`，`--shadow-card: 0 1px 2px rgba(0, 0, 0, 0.04), 0 10px 28px -6px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(23, 23, 23, 0.07)`
- **深色**：`--bg: #111111`，`--surface: #171717`，`--card: #1f1f1f`，`--fg: #f3f3f3`，`--fg-secondary: #b5b5b5`，`--muted: #262626`，`--muted-fg: #949494`，`--tick-idle: #737373`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`，`--pill-bg: #2a2a2a`，`--pill-border: rgba(255, 255, 255, 0.07)`，`--section-active-bg: rgba(255, 255, 255, 0.038)`，`--active-dot: #f3f3f3`，`--focus-solid: #f3f3f3`，`--shadow-shell: 0 1px 2px rgba(0, 0, 0, 0.35), 0 10px 28px -10px rgba(0, 0, 0, 0.5)`，`--shadow-card: 0 4px 12px rgba(0, 0, 0, 0.38), 0 16px 34px -6px rgba(0, 0, 0, 0.58), 0 0 0 1px rgba(255, 255, 255, 0.09)`

## 3. 文档与 6 个章节内容（零品牌名、零外链图片）

文档头（`.pvr-doc-head`）：
- Kicker（`11px/16px`, `500`, `0.06em`, uppercase, `--muted-fg`）：`RFC-04 · Design Specification`
- 标题 `<h1>`（`20px/26px`, `600`, `-0.02em`）：`Interface Foundations`
- 导语（`13px/20px`, `400`, `--muted-fg`）：`Core geometry, surface contrast, and motion rules for calm workspace interfaces.`

6 个章节（按顺序，每节在右侧预览卡片显示 1 行标题 + 1 行 muted 描述，在左侧文档区显示编号 + 标题 + 1 段正文）：
1. `overview` (`01`) — **Overview** | 卡片描述：`Spatial grammar and layout invariants`
   - 正文：`Workspaces stay legible when structural chrome recedes behind primary content. Every view aligns text blocks to at most three left edges and keeps group spacing at twice the internal rhythm.`
2. `surfaces` (`02`) — **Surfaces** | 卡片描述：`Tonal elevation and hairline borders`
   - 正文：`Light surfaces separate depth through layered low-opacity shadows and crisp hairlines. Dark surfaces replace shadow depth with deliberate luminance steps from canvas to elevated overlays.`
3. `typography` (`03`) — **Typography** | 卡片描述：`Optical scale and tabular alignment`
   - 正文：`Display headings tighten tracking slightly to stay cohesive, while body passages hold an even measure around fifty characters. Numeric counters and indices lock to tabular figures so live updates never jitter.`
4. `motion` (`04`) — **Motion** | 卡片描述：`Interruptible spring physics curves`
   - 正文：`Shared-layout transitions run on critically balanced springs so rapid pointer sweeps redirect mid-flight without resetting. Reduced-motion preferences collapse displacement while preserving clear state transitions.`
5. `controls` (`05`) — **Controls** | 卡片描述：`Focus rings and hit-target discipline`
   - 正文：`Compact indicators preserve generous hit areas without bloating visual geometry. Keyboard navigation mirrors pointer hover through roving focus, arrow traversal, and high-contrast focus rings.`
6. `tokens` (`06`) — **Tokens** | 卡片描述：`Semantic roles across light and dark`
   - 正文：`Components bind strictly to semantic surface, border, and foreground roles rather than raw palette stops. Theme switching resolves through three CSS layers with zero layout shift on first paint.`

## 4. 精确页面布局与几何

- **居中舞台 `.pvr-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); overflow-x: clip;`
- **工作区文档壳 `.pvr-shell`**：`position: relative; isolation: isolate; width: 100%; max-width: 720px; height: min(452px, calc(100vh - 48px)); min-height: 400px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface); box-shadow: var(--shadow-shell); overflow: hidden;`
- **文档滚动区 `.pvr-doc`**：`height: 100%; width: 100%; overflow-y: auto; overscroll-behavior: contain; padding: 28px 80px 56px 32px; scroll-padding-top: 24px;` 隐藏原生滚动条（`scrollbar-width: none`），上下边缘做 `18px` / `22px` 渐隐遮罩（`mask-image`）。内层 `.pvr-doc-inner` 在桌面端限宽 `max-width: 344px`，使展开后的右侧预览卡片与正文保持 `16px` 净距、互不遮挡。
  - 每个章节 `.pvr-section`：`padding: 12px 14px 12px 16px; border-radius: 10px;` 左侧 `left: 4px; top: 14px; bottom: 14px; width: 2px;` 指示竖线在 `data-active="true"` 时由 `opacity: 0; scaleY(0.4)` 切至 `opacity: 1; scaleY(1)`，容器背景切为 `--section-active-bg`。
  - 章节标题行 `.pvr-sec-head`：`gap: 8px`，编号 `11px/16px`（`500`，`tabular-nums` + `tnum-checked`），标题 `14px/20px`（`600`，`-0.01em`），正文 `13px/20px`（`400`，`--fg-secondary`）。
- **右侧垂直刻度导轨 `.pvr-rail-wrap`**：`position: absolute; top: 0; bottom: 0; right: 14px; z-index: 20; display: flex; align-items: center; pointer-events: none;`
  - 导轨 `<nav class="pvr-rail" aria-label="Section navigation">`：`display: grid; grid-template-rows: repeat(6, 24px); width: 36px; padding: 8px 0; pointer-events: auto;`
  - 每个刻度按钮 `.pvr-tick-btn`：`width: 36px; height: 24px; padding: 0 2px; justify-content: flex-end; align-items: center;`；内置刻度条 `.pvr-tick`：`width: 32px; height: 2px; border-radius: 999px; background: currentColor; transform-origin: right center;`。
  - 聚焦刻度按钮显示高对比 `:focus-visible` 焦点环（`0 0 0 2px var(--surface), 0 0 0 4px var(--focus-solid)`）。
- **悬浮预览卡片 `.pvr-panel`**：`position: absolute; right: 46px; top: 50%; width: 268px; border-radius: 16px; background: var(--card); box-shadow: var(--shadow-card); transform-origin: right center;`；右侧 `::after` 建 `14px` 不可见悬停桥接区防止移入卡面时断悬停。
  - 顶栏 `.pvr-panel-head`：`padding: 10px 16px 7px; border-bottom: 1px solid var(--border);` 左 `"Sections"`（`11px/16px`, `500`, uppercase, `0.04em`），右当前高亮进度 `"03 / 06"`（`11px/16px`, `500`, `tabular-nums` + `tnum-checked`）。
  - 列表 `.pvr-card-list`：`position: relative; display: flex; flex-direction: column; gap: 2px; padding: 6px;`
  - 共享滑动高亮胶囊 `.pvr-pill`：`position: absolute; left: 6px; right: 6px; top: 0; border-radius: 10px; background: var(--pill-bg); border: 1px solid var(--pill-border); z-index: 0;`
  - 列表项 `.pvr-card-item`：`padding: 7px 10px; gap: 2px; border-radius: 10px;` 首行含 `5×5px` 当前激活圆点 `.pvr-active-dot` + 标题（`13px/18px`, `500`）+ 右侧序号 `01`–`06`（`11px/16px`, `tabular-nums` + `tnum-checked`）；次行描述（`12px/16px`, `--muted-fg`, `padding-left: 11px`，单行省略）。
- **窄屏适配（`@media (max-width: 640px)`）**：舞台内边距 `16px 14px`，文档区 `padding: 20px 48px 44px 18px;`，`.pvr-doc-inner { max-width: 100%; }`，导轨 `right: 8px; width: 28px;`（刻度宽 `24px`），预览卡 `right: 36px; width: min(268px, calc(100vw - 88px));`，保证 390px 视口下零横向溢出。

## 5. 弹簧物理、交互与无障碍

- 统一使用 `SPRING_LAYOUT`（`stiffness: 360, damping: 32, mass: 0.6`）的固定时间步（`h = 0.004s`）驱动四组状态：
  1. **鱼眼刻度缩放**：按与高亮项索引距离 `dist = |i - highlightedIdx|` 计算目标 `scaleX`：`0 → 1.0`、`1 → 0.68`、`2 → 0.44`、`≥3 → 0.25`，高亮刻度切 `--fg`，其余 `--tick-idle`。
  2. **预览卡展开 / 收起**：`panelSpring` `0 ↔ 1` 映射 `opacity`、`translateX: (1 - p) * 14px`、`scale: 0.96 + 0.04 * p` 及过渡中轻度 `blur((1 - p) * 3.5px)`（收敛于 `1` 或 `0` 时严格 `filter: none`）。
  3. **高亮胶囊滑动**：`pillY` 与 `pillH` 追踪当前高亮项的 `offsetTop` / `offsetHeight`（首次由关闭打开时直接贴位，避免从顶部飞入）。
- **交互**：
  - 悬停刻度或预览卡片项展开预览并联动更新鱼眼刻度、高亮胶囊与右上角计数；移出留 `110ms` 防抖延时。
  - 点击或按 `Enter`/`Space` 选中章节：更新 `activeId`、`aria-current="location"`、文档左侧指示线并平滑滚动至该章节（`idx === 0` 滚至 `0`，其余滚至 `offsetTop - 150`），通过 `aria-live="polite"` 播报跳转结果。
  - 滚动文档容器时自动同步 `activeId`（编程滚动期间短时锁定防抖）。
  - 键盘导航：刻度导轨采用 roving `tabindex`，`:focus-visible` 展开预览，支持 `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End` 循环遍历与实时联动，`Escape` 或点击导轨外区域关闭预览面板。
  - 触屏点击刻度时首击固定展开预览、再点跳转或点外部收起。
  - 监听 `prefers-reduced-motion: reduce` 与 `cui:pause` / `cui:resume`；静止、弹簧收敛后及 `?static=1` 下严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1`（展开预览卡片）、`?active=<id>`（`overview|surfaces|typography|motion|controls|tokens`，默认 `overview`）、`?hover=<id>`（展开并高亮指定章节）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&open=1&active=typography`，浅色模式。
