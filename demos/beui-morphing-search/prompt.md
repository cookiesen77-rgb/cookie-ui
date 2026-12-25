# 弹簧形变搜索面板（Morphing Search）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Morphing Search（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/morphing-search`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点 `.msr-font-warm`（覆盖 `400`/`500`/`600`）并调用 `document.fonts.load` 预热。
- 底部结果计数 `.msr-foot-count` 开启 `font-variant-numeric: tabular-nums;` 时，在同一 CSS 规则块内注明 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 匹配 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（不读 `?scheme=`）并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件，同步读取 `?static=1` 写 `data-static="1"`。所有类名统一使用 `.msr-` 前缀，并包含 `[hidden] { display: none !important; }`。

- **浅色主题**：
  - `--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
  - `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`
  - `--surface-trigger: rgba(252, 252, 252, 0.78)`，`--surface-panel: rgba(252, 252, 252, 0.90)`
  - `--row-active: rgba(23, 23, 23, 0.055)`，`--kbd-bg: rgba(23, 23, 23, 0.03)`，`--pill-bg: #f4f4f4`
  - `--dot-grid: rgba(23, 23, 23, 0.06)`，`--scrim: rgba(23, 23, 23, 0.035)`
  - `--focus-ring: rgba(23, 23, 23, 0.24)`，`--focus-solid: #171717`
  - `--shadow-trigger: 0 1px 2px rgba(23, 23, 23, 0.04), 0 4px 12px -4px rgba(23, 23, 23, 0.05)`
  - `--shadow-panel: 0 20px 44px -14px rgba(23, 23, 23, 0.14), 0 4px 12px -2px rgba(23, 23, 23, 0.05)`
- **深色主题**：
  - `--bg: #151515`，`--fg: #f2f2f2`，`--muted: #222222`，`--muted-fg: #949494`
  - `--border: rgba(255, 255, 255, 0.09)`，`--border-strong: rgba(255, 255, 255, 0.18)`
  - `--surface-trigger: rgba(24, 24, 24, 0.78)`，`--surface-panel: rgba(24, 24, 24, 0.88)`
  - `--row-active: rgba(255, 255, 255, 0.07)`，`--kbd-bg: rgba(255, 255, 255, 0.04)`，`--pill-bg: #202020`
  - `--dot-grid: rgba(255, 255, 255, 0.055)`，`--scrim: rgba(0, 0, 0, 0.28)`
  - `--focus-ring: rgba(242, 242, 242, 0.28)`，`--focus-solid: #f2f2f2`
  - `--shadow-trigger: 0 1px 2px rgba(0, 0, 0, 0.28), 0 4px 12px -4px rgba(0, 0, 0, 0.36)`
  - `--shadow-panel: 0 24px 48px -12px rgba(0, 0, 0, 0.62), 0 4px 14px -2px rgba(0, 0, 0, 0.38)`

## 3. 分类中性工作区条目与内联几何 SVG 图标

全部图标均为内联 SVG（`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"`，零外部图标）：
- `search`：`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`
- `close`：`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`
- `check`：`<path d="M5 12.5 9.5 17 19 7.5"/>`

7 个中性工作区条目分 3 组（`Pages`、`Commands`、`Assets`）：
1. **Pages / `design-tokens`** — `"Design tokens"` / `"Color, spacing, and typography primitives"` | keywords `palette, theme, variables, type, scale` | 图标 `tokens`（3 个 `7×7 rx=1.5` 圆角方格 + 右下 `circle cx=17.5 cy=17.5 r=3.5`）
2. **Pages / `component-library`** — `"Component library"` / `"Interactive primitives and motion recipes"` | keywords `ui, blocks, controls, motion, primitives` | 图标 `layers`（`<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>`）
3. **Pages / `release-changelog`** — `"Release changelog"` / `"Recent updates and migration notes"` | keywords `releases, history, version, notes` | 图标 `file`（折角文档 + 两条横线 `M9 13h6`, `M9 17h4`）
4. **Commands / `create-note`** — `"Create workspace note"` / `"Start a blank document in current folder"` | keywords `new, document, add, draft` | 右侧快捷键帽 `N` | 图标 `plusSquare`（`rect 18×18 rx=3` + 居中加号）
5. **Commands / `switch-theme`** — `"Switch color theme"` / `"Toggle between light and dark appearance"` | keywords `dark, light, mode, appearance` | 右侧快捷键帽 `T` | 图标 `contrast`（`circle r=8` + 右半填充弧）；选中时同步切换浅/深主题
6. **Assets / `vector-icons`** — `"Vector icon sheet"` / `"48 geometric icons on a 24px grid"` | keywords `svg, icons, vectors, graphics` | 图标 `grid`（4 个 `6.5×6.5 rx=1.5` 圆角方格）
7. **Assets / `spring-physics`** — `"Spring physics guide"` / `"Stiffness, damping, and easing presets"` | keywords `spring, animation, curve, damping` | 图标 `spring`（阻尼弹簧曲线 `<path d="M3 17c3.5 0 4-11 7.5-11 3 0 3.2 7 5.5 7 1.8 0 2.5-2.5 5-2.5"/>`）

## 4. 精确页面布局与几何

- **舞台 `.msr-stage`**：`min-height: 100vh; width: 100%; display: flex; flex-direction: column; align-items: center; padding: clamp(36px, calc(50vh - 206px), 170px) 16px 48px; background-color: var(--bg); background-image: radial-gradient(circle, var(--dot-grid) 1px, transparent 1px); background-size: 20px 20px; overflow-x: clip;`
- **紧凑触发锚点 `.msr-anchor`**：`position: relative; width: 288px; max-width: 100%; height: 48px;`
  - 触发按钮 `.msr-trigger`：`width: 100%; height: 100%; border-radius: 24px; background: var(--surface-trigger); backdrop-filter: blur(16px) saturate(140%); box-shadow: inset 0 0 0 1px var(--border), var(--shadow-trigger); cursor: text;`（悬停切 `--border-strong`，按下 `scale(0.985)`）。
  - 内部前景 `.msr-trigger-content`：`padding: 0 14px; gap: 10px;` 依次为 `16×16` Search SVG、`"Search…"`（`14px/20px`, `--muted-fg`）、`<kbd class="msr-kbd">⌘K</kbd>`（`height: 26px; min-width: 26px; padding: 0 7px; border-radius: 7px; border: 1px solid var(--border); background: var(--kbd-bg); font-size: 11px; font-weight: 500;`）。
- **状态与选中反馈槽 `.msr-status-slot`**：`margin-top: 16px; min-height: 32px;`；默认显示提示 `"Press ⌘K or / to search"`（`12px/18px`, `--muted-fg`）；选中条目后切换为胶囊反馈 `.msr-feedback`（`border-radius: 9999px; padding: 5px 8px 5px 10px; border: 1px solid var(--border); background: var(--pill-bg);`），包含 `16×16` 实心圆勾选、`Selected · <Title>`、分类弱字与可关闭 `×` 按钮；面板展开时柔和隐去。
- **共享表面与浮层对话面板（`.msr-overlay`）**：
  - 遮罩 `.msr-backdrop`：`position: fixed; inset: 0; background: var(--scrim);`
  - 共享磨砂壳 `.msr-shell`：`position: fixed; top: 0; left: 0; z-index: 10; background: var(--surface-panel); backdrop-filter: blur(20px) saturate(150%); box-shadow: inset 0 0 0 1px var(--border), var(--shadow-panel);`
  - 目标面板几何：`panelWidth = Math.max(triggerWidth, Math.min(448, viewportWidth - 32))`，水平居中（左右留 ≥16px 边距）；`listMaxH = Math.max(150, Math.min(330, viewportHeight - triggerTop - 98))`；总高度 `48 + listMaxH + 34`（在 `800×500` 视口下为 `448×412`，上下各留 `44px`，`Pages` 与 `Commands` 全部条目完整显示无裁切；底部可继续滚动时自动加 `20px` 边缘渐隐 `mask-image`）。
  - 顶栏 `.msr-head`：`height: 48px; padding: 0 14px; gap: 10px; border-bottom: 1px solid var(--border);`，含 `16×16` Search SVG、`<input role="combobox" placeholder="Search…">`（`14px/20px`）、输入非空时显示的清空按钮 `.msr-clear-btn`、以及右侧 `Esc` 按钮 `.msr-esc-btn`（`height: 26px; padding: 0 8px; border-radius: 7px; font-size: 11px;`）。
  - 列表区 `.msr-list`（`role="listbox"`）：`position: relative; flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 8px;`
    - 活动行胶囊滑块 `.msr-active-pill`：`position: absolute; left: 8px; right: 8px; top: 0; border-radius: 9999px; background: var(--row-active); pointer-events: none; z-index: 0;`
    - 分组标题 `.msr-group-label`：`padding: 6px 14px 4px; font-size: 11px; line-height: 14px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-fg);`（组间 `6px` 间隔）。
    - 结果行 `.msr-row`（`role="option"`）：`padding: 8px 14px; gap: 11px; border-radius: 9999px;`；左侧 `28×28` 圆形边框图标槽（内含 `15×15` SVG，活动行描边切 `--border-strong`、图标切 `--fg`）+ 中间双行文案（标题 `14px/18px font-weight: 500` + 描述 `12px/16px --muted-fg`）+ 右侧快捷键帽（有 `shortcut` 时）或活动行浮现的回车符 `↵`。
    - 空态 `.msr-empty`：无匹配时居中显示 `36×36` 圆形搜索图标、`"No results found"` 与 `"Try a different keyword or press Esc to close."`。
  - 底栏 `.msr-foot`：`height: 34px; padding: 0 14px; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted-fg);`，左侧键帽提示 `↑↓ Navigate` 与 `↵ Select`，右侧实时条数 `.msr-foot-count`（`7 items` / `N results` / `No matches`，开启 `tabular-nums` 并注 `tnum-checked`）。

## 5. 弹簧物理、实时模糊筛选与键盘无障碍

1. **共享表面弹簧形变**：`SEARCH_MORPH (stiffness=235, damping=24, mass=1.0)`（对应 beUI `duration: 0.58, bounce: 0.22`）连续插值 `.msr-shell` 的 `x / y / width / height / borderRadius`（`24px ↔ 16px`），支持中途任意打断反转；`.msr-dialog` 同步按 `320ms EASE_OUT`（`cubic-bezier(0.16, 1, 0.3, 1)`）展开 `clip-path: inset(...)`（展开收敛后置 `none`），列表内容以 `180ms EASE_OUT` 伴 `translateY(6px → 0)` 淡入。
2. **活动行弹簧滑移**：`.msr-active-pill` 由 `SPRING_LAYOUT (stiffness=360, damping=32, mass=0.6)` 在活动行间平滑滑动 `translateY` 与 `height`。指针悬停仅在光标真实位移后更新活动项，避免键盘滚动时误抢焦点。
3. **实时模糊筛选**：支持多词空格拆分，按子串匹配 `title / description / category / keywords` 或按单词内有序子序列匹配 `title / keywords`（忽略大小写），自动隐藏空分组并更新底部计数。
4. **完整快捷键与防误触**：
   - 全局 `⌘K` / `Ctrl+K` 开关面板，非输入框状态下按 `/` 唤起。
   - 面板内支持 `ArrowUp` / `ArrowDown` 循环导航、`Enter` 确认选中、`Escape` 关闭、`Tab` / `Shift+Tab` 焦点循环；所有键盘处理均检查 `e.isComposing || e.keyCode === 229`。
   - 外部遮罩点击带 `< 6px` 拖拽防误关校验；展开时主舞台设 `inert`，关闭后焦点恢复到原触发钮。
   - `prefers-reduced-motion: reduce` 与 `?static=1` 下跳过所有弹簧和过渡；静止、收敛及静态模式下严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1`、`?q=<query>`、`?active=<index>`（0 起始索引）。
- **封面验证参数**：视口 `800×500`（`dpr=1.6` 输出 `1280×800`），URL `?static=1&open=1&active=1`，浅色模式。
