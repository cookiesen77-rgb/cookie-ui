# 智能体审批卡（Approval Card）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Approval Card（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/approval-card`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热，确保 4 个字重均真实 `loaded`。非等宽字体 `Inter` 开启 `tabular-nums` 时必须加注释 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）跟随系统深色、`html[data-theme="dark"]` 强制深色；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.apc-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--fg-80: rgba(23, 23, 23, 0.8)`，`--fg-04: rgba(23, 23, 23, 0.04)`
- `--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`，`--muted-fg-65: rgba(107, 107, 107, 0.72)`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`
- `--primary: #171717`，`--primary-fg: #fafafa`，`--primary-hover: rgba(23, 23, 23, 0.9)`
- `--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`，`--focus-ring: rgba(23, 23, 23, 0.24)`
- 状态色：amber `#b45309`（`rgba(245,158,11,0.1)` 底 / `0.3` 边）、blue `#2563eb`（`rgba(59,130,246,0.1)` / `0.3`）、emerald `#059669`（`rgba(16,185,129,0.1)` / `0.3`）、rose `#e11d48`（`rgba(244,63,94,0.1)` / `0.3`）

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--fg-80: rgba(242, 242, 242, 0.82)`，`--fg-04: rgba(242, 242, 242, 0.05)`
- `--card: #1c1c1c`，`--muted: #222222`，`--muted-fg: #949494`，`--muted-fg-65: rgba(148, 148, 148, 0.75)`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`
- `--primary: #f5f5f5`，`--primary-fg: #151515`，`--primary-hover: rgba(245, 245, 245, 0.9)`
- `--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.36)`，`--focus-ring: rgba(242, 242, 242, 0.28)`
- 状态色：amber `#fbbf24`、blue `#60a5fa`、emerald `#34d399`、rose `#fb7185`（背景与描边保持 10% / 30%）

## 3. 双模式内容与数据

顶部提供 `Questions`（默认）与 `Review` 双态分段胶囊切换：

1. **`Questions` 模式（3 步向导）**：
   - **Step 0 (`scope`)**：标题 `"How focused should the first release be?"`；3 项单选 `RadioGroup`：
     - `focused`：`"A focused starter set"` / `"Ship a few polished pieces first."`
     - `broad`：`"A broader collection"` / `"Cover more ground with lighter depth."`
     - `flagship`：`"One flagship experience"` / `"Pour everything into a single showcase."`
     - 下方自由输入框，placeholder `"Describe another scope…"`。点选单选清空自定义输入并在 `240ms` 后自动前进至下一步；输入自定义清空单选。
   - **Step 1 (`checks`, 多选)**：标题 `"Which checks should block publishing?"`，说明 `"Select every check the agent must pass before it can continue."`；3 项复选框：`types`（`"Type safety"`）、`accessibility`（`"Accessibility"`）、`registry`（`"Registry validation"`）。
   - **Step 2 (`preserve`)**：标题 `"Anything the agent should preserve?"`，无选项，仅自由输入框（placeholder `"Add a final constraint…"`）。
   - 末步点击 `"Submit response"` 进 `submitting`（`750ms`）后落定 `answered`，收起表单显示 `"Three responses sent to the agent."`。
2. **`Review` 模式（发布审批）**：
   - 标题 `"Publish the component update?"`，说明 `"The agent has prepared the release and is waiting for your decision."`。
   - `<dl>` 3 行明细：`Release` → `approval-card`（`--font-mono`）、`Checks` → `4 passed`、`Visibility` → `Public registry`。
   - 3 枚动作按钮：`Approve`（primary）、`Request changes`（secondary）、`Reject`（ghost，悬停 rose 色）。点击进 `submitting`（`700ms`）后落定对应态并显示 `"Publishing was approved."` / `"The agent will wait for revision notes."` / `"Publishing was declined."`。

## 4. 精确页面布局与几何

- **居中舞台 `.apc-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`< 480px`：`padding: 20px 14px;`）。
- **主外壳 `.apc-shell`**：`position: relative; width: 100%; max-width: 512px; min-height: 416px; padding-bottom: 38px; display: flex; flex-direction: column;`
- **顶部模式胶囊栏 `.apc-topbar`**：`margin-bottom: 14px; display: flex; align-items: center;`
  - 胶囊壳 `.apc-tabs`：`position: relative; display: inline-flex; align-items: center; gap: 3px; padding: 3px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`
  - 滑块 `.apc-tabs-thumb`：`top: 3px; bottom: 3px; border-radius: 9999px; background: var(--seg-thumb); box-shadow: var(--seg-shadow);`，由 `SPRING_TABS (k=245, d=36, m=1.2)` 驱动。
  - 按钮 `.apc-tab`：`height: 26px; padding: 0 12px; border: 0; border-radius: 9999px; background: transparent; font-size: 12px; font-weight: 500; color: var(--muted-fg);`（选中态 `color: var(--fg)`）。
- **`ClipResizeFrame` 卡片 `.apc-frame`**：
  - 双层 `1px` 边框：外层 `border-radius: 16px; padding: 1px; background: var(--border); font-size: 14px;`，内表面 `.apc-surface` `border-radius: 15px; background: var(--bg); overflow: hidden;`，内容层 `.apc-content` `padding: 16px;`。
  - 高度变动时不动画 `height`，而是用 `clip-path: inset(0 0 <gap>px 0 round 16px / 15px)` 沿底边平滑滑动（增高 `300ms EASE_OUT`，收缩 `240ms EASE_OUT`），结束后清除 `clip-path` 与锁定高度。
- **卡片内部**：
  - 主行 `.apc-row-main`：`display: flex; align-items: flex-start; gap: 12px;`
  - 左侧状态图标 `.apc-icon`：`20×20` 网格居中，内含 `16×16` 内联 SVG（`CircleHelp` / `MessageSquareText` / `LoaderCircle` / `Check` / `X`），通过 `IconSwap`（`scale 0.6→1`, `blur(2px)→0`, `SPRING_SWAP k=460, d=30, m=0.55`）切换；`?static=1` 或减少动态下 `LoaderCircle` 不旋转。
  - 右侧标题行：`display: flex; align-items: flex-start; gap: 12px;`；`<h3 class="apc-title">`（`font-size: 16px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em; flex: 1;`）切换时执行 `ActionSwapRollText`（`y: 90%→0%` + `blur(3px)→0` 进场 `SPRING_SWAP`，`y: 0%→-90%` 退场 `140ms EASE_OUT`）。
  - 右上提示：`Questions` 交互态显示 `1/3`（`font-size: 12px; line-height: 20px; font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */ color: var(--muted-fg-65);`）；`Review` 或落定态显示圆角状态徽章（`padding: 2px 8px; border-radius: 9999px; border: 1px solid; font-size: 11px; line-height: 16px; font-weight: 500;`）。
  - 选项区（`margin-top: 12px;`）：每行 `.apc-choice` `min-height: 36px; display: flex; align-items: flex-start; gap: 12px; padding: 6px; border-radius: 8px;`；单选圆环 `20×20` `border: 2px solid var(--border-strong)`（选中边框 `--primary`，内部圆点 `inset: 4px` 经 `SPRING_LAYOUT` 显现/移位）；复选框 `20×20` `border-radius: 6px`（勾选填 `--primary` 并以 `300ms EASE_OUT` 描边绘出对勾）；选项标题 `14px/20px font-weight: 500`，副文案 `13px/18px var(--muted-fg)`。
  - 自由输入框：外包 `padding: 2px`（有选项时 `margin-top: 6px`），`<input class="apc-input">` `width: 100%; height: 40px; border-radius: 9999px; border: 1px solid var(--border); padding: 0 16px; font-size: 14px;`。
  - 底部导航 `.apc-footer-nav`（`margin-top: 16px; display: flex; align-items: center; gap: 12px;`）：左侧 `32×32` 圆形 `ArrowLeft` ghost 按钮（第 1 步禁用）+ 3 枚 `6×6` `ProgressDots`（`gap: 6px`，当前步 `scale(1) opacity(1)`，已完成 `scale(0.75) opacity(1)`，未到 `scale(0.75) opacity(0.35)`）+ 右侧 `margin-left: auto` 的 `32×32` 圆形 `ArrowRight` primary 按钮（末步为 `"Submit response"` + `ArrowRight` 胶囊按钮；未作答时禁用）。
- **左下 `Replay` 按钮**：`position: absolute; bottom: 0; left: 0; height: 28px; padding: 0 10px; display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 9999px; background: transparent; font-size: 12px; font-weight: 500; color: var(--muted-fg);`，含 `12×12 RotateCcw` 图标。

## 5. 动效、键盘与无空转门禁

- 弹簧：`SPRING_PRESS (k=500, d=30, m=0.6)`、`SPRING_SWAP (k=460, d=30, m=0.55)`、`SPRING_LAYOUT (k=360, d=32, m=0.6)`、`SPRING_TABS (k=245, d=36, m=1.2)`；步进滑切 `QUESTION_VARIANTS`（进 `±10px 200ms EASE_OUT`，出 `∓8px 120ms EASE_OUT`）。
- 键盘：分段胶囊支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`；单选组支持方向键漫游与选择；输入框支持 `Enter`（判 `isComposing`）提交/下一步；全部控件有清晰 `:focus-visible` 焦点环。
- 静止态、收敛后、`?static=1` 及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?mode=questions|review`（默认 `questions`）、`?step=0|1|2`、`?pick=<comma-values>`、`?status=pending|submitting|approved|rejected|changes-requested|answered`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&mode=questions&step=0&pick=focused`，浅色模式。
