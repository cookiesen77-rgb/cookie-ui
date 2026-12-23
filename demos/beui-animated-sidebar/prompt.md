# 动效可折叠侧边栏（Animated Sidebar）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Animated Sidebar（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/animated-sidebar`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。工作区与人员采用中性虚构数据，全部图标内联 SVG 自绘（**严禁使用四角闪星图标**）。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `Plus Jakarta Sans`：`wght@500;600`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-display: 'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif;`
- 内置隐藏字体预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热。非等宽字体开启 `tabular-nums` 时加注 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.asb-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-70: rgba(242, 242, 242, 0.72)`，`--muted-60: rgba(242, 242, 242, 0.62)`
- `--muted-fg: #6b6b6b`，`--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`，`--focus-solid: #171717`，`--backdrop: rgba(0, 0, 0, 0.4)`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #222222`，`--muted-70: rgba(38, 38, 38, 0.75)`，`--muted-60: rgba(38, 38, 38, 0.62)`
- `--muted-fg: #949494`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`，`--focus-solid: #f2f2f2`，`--backdrop: rgba(0, 0, 0, 0.55)`

## 3. 中性工作区结构与文案

- **侧栏头部**：`28×28` 圆形 `--muted` 品牌徽章（内含 `16×16 Command` SVG）+ `"Northstar"` 按钮及 `ChevronsUpDown` 图标；移动端右侧显示关闭按钮 `X`。
- **顶部快捷菜单组（无组标题）**：
  - `Search`（放大镜 SVG）
  - `Assistant`（内联几何同心菱环+圆心节点 SVG，禁用四角闪星）
  - `Inbox`（收件箱 SVG + 右侧弱化数字徽标 `4`）
- **`WORKSPACES` 组**（7 项主导航，含 3 个可展开子菜单）：
  1. `People`（圆头像图标）→ 子项：`All people`、`Recent activity`、`Segments`
  2. `Companies`（建筑图标）
  3. `Opportunities`（靶心图标）→ 子项：`Pipeline`、`Forecast`、`Closed deals`
  4. `Tasks`（任务清单图标）
  5. `Notes`（笔记本图标）
  6. `Workflows`（流程节点图标）→ 子项：`Automations`、`Runs`、`Templates`
  7. `Dashboard`（四宫格图标）
- **侧栏底部用户卡**：`36×36` 圆形头像（固定 `#d5ff66` 底、`#172000` 文字 `NL`）+ `"Nora Lin"` / `"nora@northstar.example"` + `ChevronRight`。
- **主内容区 `.asb-main`**：
  - 顶栏（`height: 64px; padding: 0 16px; border-bottom: 1px solid var(--border); gap: 12px;`）：`40×40` 圆形 `PanelLeft` 触发钮 + `1×20px` 竖分割线 + 当前视图标题。
  - 主体（`padding: 28px; display: flex; flex-direction: column; justify-content: space-between;`）：顶部日期 `"Wednesday, July 29"`（`12px/16px font-weight: 500 var(--muted-fg)`）、主标题 `"Good morning, Nora."`（`--font-display`, `24px/32px`, `font-weight: 500`, `letter-spacing: -0.02em`, `margin-top: 8px`）、副文案 `"Your workspace stays in place while the navigation folds down to a focused icon rail."`（`14px/24px var(--muted-fg), max-width: 448px, margin-top: 8px`）。
  - 底部状态条（`border-top: 1px solid var(--border); padding-top: 16px; display: flex; align-items: flex-end; justify-content: space-between;`）：左侧 `"ACTIVE VIEW"`（`11px uppercase tracking 0.16em`）与当前视图名称（`14px font-weight: 500`），右侧 `"Press ⌘B to toggle"`（`12px var(--muted-fg)`，窄屏可隐藏）。

## 4. 精确页面布局与几何

- **居中舞台 `.asb-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px; background: var(--bg); overflow-x: clip;`（`< 768px`：`padding: 12px;`）。
- **工作区外框 `.asb-frame`**：`position: relative; width: 100%; max-width: 1120px; height: 680px; display: flex; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: var(--bg);`（`< 768px`：`height: min(680px, calc(100vh - 24px)); min-height: 500px;`）。
- **桌面侧栏 `.asb-sidebar`**：展开宽 `256px`，折叠图标轨宽 `68px`，右边框 `1px solid var(--border)`；右缘附 `16px` 宽隐形 `.asb-rail` 切合热区（悬停显中线，点击切换收合）。
  - 头部 `padding: 12px 12px 8px`，品牌行 `min-height: 44px; padding: 0 8px; gap: 12px;`。
  - 滚动导航区 `.asb-nav-scroll`：`padding: 4px 8px 8px; gap: 8px;`；组容器 `padding: 6px 4px;`；组标签 `height: 28px; margin-bottom: 4px; padding: 0 8px; font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.14em; color: var(--muted-fg);`。
  - 主菜单按钮 `.asb-menu-btn`：`min-height: 36px; width: 100%; padding: 0 12px; gap: 10px; border-radius: 9999px; font-size: 14px; font-weight: 500; color: var(--muted-fg);`（激活或悬停 `--fg`）；图标槽 `20×20` 内含 `16×16` SVG；右侧箭头槽 `16×16` 内含 `14×14 ChevronRight`（展开旋转 `90deg`）。
  - 子菜单 `.asb-sub`：`margin: 4px 0 0 20px; padding-left: 12px; border-left: 1px solid var(--border); gap: 2px;`；子按钮 `.asb-sub-btn`：`min-height: 32px; padding: 0 12px; gap: 8px; border-radius: 9999px; font-size: 12px; color: var(--muted-fg);`（前导 `4×4` 实心圆点，选中态 `background: var(--muted-70); color: var(--fg); font-weight: 500;`）。
  - 底部 `padding: 12px`，用户卡按钮 `min-height: 44px; padding: 4px; gap: 12px; border-radius: 9999px;`。

## 5. 物理弹簧、手风琴与移动抽屉

1. **临界阻尼侧栏形变**：`SIDEBAR_MORPH_TRANSITION (k=380, d=35, m=0.75)` 驱动宽度在 `256px ↔ 68px` 间无过冲形变；收起时文字左移 `-4px` 淡出（`120ms EASE_OUT`），展开延迟 `80ms` 后 `200ms EASE_OUT` 淡入；收起时自动合拢子菜单并隐藏组标题；**在图标轨态点击含子菜单的父项时，自动展开侧栏并展开其子菜单**。
2. **共享悬停与选中胶囊**：每组列表配独立 `SharedLayoutBg` 悬停/聚焦胶囊（`height: 36px; background: var(--muted-70);`，离开时带 `blur(6px)` 淡出）；全局共享选中胶囊（`background: var(--muted)`）经 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 在主菜单行间平滑滑移（当子项被选中时，其所属父行保持激活态并承接选中胶囊）。
3. **子菜单裁切错峰 + 兄弟 FLIP**：单展开手风琴；子菜单以 `clip-path: inset(0 0 100% 0 round 8px) → inset(0 0 0% 0 round 8px)`（`200ms` 开 / `140ms` 关，`EASE_OUT`）揭示，子项 `45ms` 错峰（`y: -6px, blur(3px)→0`）；下方兄弟项由 FLIP + `SPRING_LAYOUT` 平滑让位。
4. **移动抽屉（`< 768px`）与快捷键**：点顶栏触发钮滑出 `288px`（`max-width: 88vw`）抽屉（`360ms EASE_DRAWER`）与暗色遮罩，支持 `Esc` 关闭、焦点管理、选叶子项自动收起；全局 `⌘B` / `Ctrl+B`（判 `isComposing`）切换侧栏；静止、收敛、`?static=1` 与减少动态严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1|0`（默认 `1`）、`?openMobile=1|0`、`?section=People|Opportunities|Workflows`、`?active=<label>`（默认 `People`）。
- **封面验证参数**：视口 `1280×800`（`@1x`），URL `?static=1&open=1&section=People&active=Recent%20activity`，浅色模式。
