# 流式文件差异卡片（File Diff）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / Shiki / 外部图标 CDN），改写自 beUI File Diff（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/file-diff`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面内置隐藏字体预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热，确保 4 个字重均真实 `loaded`。`font-variant-numeric: tabular-nums` 仅应用于 `var(--font-mono)` 元素（增删计数与双行号槽）。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类统一使用 `.fdf-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--fg-80: rgba(23, 23, 23, 0.8)`
- `--muted: #f2f2f2`，`--muted-80: rgba(242, 242, 242, 0.85)`
- `--muted-fg: #6b6b6b`，`--muted-fg-55: rgba(107, 107, 107, 0.58)`，`--muted-fg-45: rgba(107, 107, 107, 0.45)`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--tooltip-bg: #fcfcfc`，`--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`，`--focus-ring: #171717`
- 差异与语法高亮（对齐 `github-light-high-contrast`）：
  - `--add-fg: #059669`，`--add-bar: #10b981`，`--add-bg: rgba(16, 185, 129, 0.10)`
  - `--del-fg: #e11d48`，`--del-bar: #f43f5e`，`--del-bg: rgba(244, 63, 94, 0.10)`
  - `--syn-kw: #a0111f`，`--syn-fn: #622cbc`，`--syn-type: #0349b4`，`--syn-fg: #0e1116`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--fg-80: rgba(242, 242, 242, 0.82)`
- `--muted: #1e1e1e`，`--muted-80: rgba(30, 30, 30, 0.9)`
- `--muted-fg: #949494`，`--muted-fg-55: rgba(148, 148, 148, 0.58)`，`--muted-fg-45: rgba(148, 148, 148, 0.45)`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--tooltip-bg: #1c1c1c`，`--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`，`--focus-ring: #f2f2f2`
- 差异与语法高亮（对齐 `github-dark-high-contrast`）：
  - `--add-fg: #34d399`，`--add-bar: #10b981`，`--add-bg: rgba(16, 185, 129, 0.12)`
  - `--del-fg: #fb7185`，`--del-bar: #f43f5e`，`--del-bg: rgba(244, 63, 94, 0.12)`
  - `--syn-kw: #ff9492`，`--syn-fn: #dbb7ff`，`--syn-type: #addcff`，`--syn-fg: #f0f3f6`

## 3. 代码差异样本与轻量 TypeScript 词法高亮

- **默认样本 `runner`（`src/runner.ts`，5 行，`+2 −1`，DiffStat 3 绿 2 红）**：
  1. `old: 18, new: 18, context`: `export async function runTask() {`
  2. `old: 19, removed`: `  return execute(task);`
  3. `new: 19, added`: `  const result = await execute(task);`
  4. `new: 20, added`: `  return normalize(result);`
  5. `old: 20, new: 21, context`: `}`
- **切换样本 `cache`（`src/cache.ts`，11 行，`+6 −2`，DiffStat 4 绿 1 红，超出 `max-height: 168px` 演示流式平滑跟滚）**：
  1. `41 / 41 context`: `export function readCache(key: string) {`
  2. `42 / 42 context`: `  const entry = store.get(key);`
  3. `43 / —  removed`: `  if (!entry) return null;`
  4. `44 / —  removed`: `  return entry.value;`
  5. `—  / 43 added`: `  if (!entry || entry.expiresAt < Date.now()) {`
  6. `—  / 44 added`: `    store.delete(key);`
  7. `—  / 45 added`: `    return null;`
  8. `—  / 46 added`: `  }`
  9. `—  / 47 added`: `  touchEntry(key, entry);`
  10. `— / 48 added`: `  return entry.value;`
  11. `45 / 49 context`: `}`
- **轻量词法高亮**：关键字（`export`, `async`, `function`, `const`, `return`, `await`, `if`, `null`）着色 `--syn-kw`；函数名（紧跟 `(` 的标识符，如 `runTask`, `execute`, `normalize`, `readCache`, `get`, `now`, `delete`, `touchEntry`）着色 `--syn-fn`；类型与内置对象（`string`, `Date`）着色 `--syn-type`；其余着色 `--syn-fg`。
- **流式时间线**：正常加载或点击 `Replay` 时进入 `streaming` 展开态，第 `i` 行在 `180 + i * 360` ms 淡入（仅 `opacity 0→1`, `180ms EASE_OUT`）并实时刷新 `+N`、`−M`、5 格 DiffStat 与视口自动滚底；最后一行后 `+480ms` 切至 `complete`，状态图标变形为 `Check` 并自动收起（`collapseOnComplete`）。

## 4. 页面布局与精确几何

- **居中舞台 `.fdf-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)`：`padding: 20px 14px;`）。
- **主容器 `.fdf-shell`**：`position: relative; width: 100%; max-width: 512px; height: 276px; min-width: 0; display: flex; flex-direction: column;`
- **头部触发钮 `.fdf-trigger`**（`<button type="button" aria-expanded="..." aria-controls="...">`）：
  - `display: flex; align-items: center; gap: 8px; width: 100%; min-height: 36px; padding: 4px 0; border: 0; border-radius: 9999px; background: transparent; text-align: left;`
  - 内部依次：
    1. `FileCode2` 内联 SVG（`16×16`, `color: var(--muted-fg)`）
    2. 文件路径 `.fdf-file`（`flex: 1; min-width: 0; truncate; font-family: var(--font-mono); font-size: 12px; line-height: 16px; color: var(--fg-80);`）
    3. 统计组 `.fdf-stats`（`display: flex; align-items: center; gap: 8px; flex-shrink: 0;`）：`+N`（`--add-fg`）、`−M`（U+2212，`--del-fg`）、5 格 DiffStat（`gap: 2px`，5 个 `6×6px; border-radius: 2px; transition: background-color 200ms;`，绿格数 `Math.round((additions / total) * 5)` 用 `--add-bar`，余下用 `--del-bar`）
    4. 状态图标 `.fdf-status-icon`（`16×16`, `color: var(--muted-fg-55)`）：通过 `IconSwap`（`scale 0.6→1`, `blur(2px)→0`, `SPRING_SWAP: k=460, d=30, m=0.55`）在 `LoaderCircle`（`14×14`, `1s linear infinite` 旋转）与 `Check`（`14×14`）之间变形
    5. 折叠箭头 `.fdf-chevron`（`14×14` `ChevronDown`, `color: var(--muted-fg-45)`），经 `SPRING_SWAP` 旋转 `0deg ↔ 180deg`。
- **`AgentDisclosure` 折叠差异面板**：
  - `clip-path: inset(0 0 0% 0) ↔ inset(0 0 100% 0)`、`opacity 1 ↔ 0`、`translateY(0 ↔ -4px)`（开 `220ms EASE_OUT`，关 `140ms EASE_OUT`），收起后高度归 `0` 并设 `inert`。
  - 左缩进包装 `.fdf-panel-pad`：`padding-left: 24px; padding-top: 6px;`（`@media (max-width: 479px)` 收至 `padding-left: 12px;`）。
  - 代码卡片 `.fdf-card-surface`：`overflow: hidden; border-radius: 12px; background: var(--muted-80);`
  - 视口 `.fdf-viewport`：`max-height: 168px; overflow: auto; scrollbar-width: none; padding: 6px 0;`
  - 代码行 `.fdf-line`：`display: grid; grid-template-columns: 36px 36px 16px minmax(0, 1fr); min-width: max-content; font-family: var(--font-mono); font-size: 12px; line-height: 20px;`
    - 新增行 `.is-added`：`background: var(--add-bg); box-shadow: inset 2px 0 0 var(--add-bar);`
    - 删除行 `.is-removed`：`background: var(--del-bg); box-shadow: inset 2px 0 0 var(--del-bar);`
    - 4 列依次：旧行号（`padding-right: 8px; text-align: right; color: var(--muted-fg-45); tabular-nums;`）、新行号（同上）、符号（`text-align: center;`，`+` 用 `--add-fg`，`−` 用 `--del-fg`）、代码（`white-space: pre; padding: 0 12px 0 6px;`）。
  - **右上角悬浮复制按钮 `.fdf-copy-wrap`**（`position: absolute; top: 6px; right: 6px; opacity: 0; transition: opacity 150ms;`）：卡片 `:hover`、`:focus-within`、`.is-copied` 及 `@media (hover: none)` 下显示；按钮 `28×28px` 圆形描边白底（`border: 1px solid var(--border); background: var(--bg);`），内置 `IconSwap`（`Copy` ↔ `Check` `14×14`），点击写入剪贴板（含无 `navigator.clipboard` 安全降级）保持 `"Copied"` `1600ms`，按压经 `SPRING_PRESS (k=500, d=30, m=0.6)` 缩至 `0.95`；上方带圆角 `13px` 微型 Tooltip（`"Copy diff"` / `"Copied"`，`bottom: calc(100% + 6px); right: 0;`）。
- **左下操作栏 `.fdf-footer`**（`position: absolute; bottom: 0; left: 0; display: flex; align-items: center; gap: 6px;`）：
  - `Replay` 胶囊按钮（`padding: 4px 10px; gap: 6px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`，含 `12×12` `RotateCcw` 图标）
  - 样本切换胶囊按钮（显示另一文件名 `src/cache.ts` 或 `src/runner.ts`，`font-family: var(--font-mono); font-size: 11px;`）。

## 5. 弹簧物理、交互与降级

1. **`SPRING_SWAP (k=460, d=30, m=0.55)`** & **`SPRING_PRESS (k=500, d=30, m=0.6)`**：收敛即停 `rAF`（静止 500ms 内 `0` 空转）。
2. **键盘与减少动态**：触发钮、复制钮、底部按钮均具 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 下关闭旋转、位移与流式延时，直接呈完整态且 `0` 空转 `rAF`。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`、`?static=1`、`?sample=runner|cache`（默认 `runner`）、`?state=streaming|complete`、`?open=1|0`、`?copied=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&state=complete&open=1`，浅色模式。
