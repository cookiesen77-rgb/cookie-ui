# 智能体运行活动流（Agent Activity）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Agent Activity（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/agent-activity`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。全部示例品牌与域名均为中性虚构数据。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面内置隐藏字体预热节点（覆盖 4 个字重）并调用 `document.fonts.load` 预热，确保 4 个字重均真实 `loaded`。若在非等宽字体（Inter）规则开 `tabular-nums`，必须附加 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类统一使用 `.aga-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--fg-90: rgba(23, 23, 23, 0.9)`，`--fg-60: rgba(23, 23, 23, 0.6)`，`--fg-12: rgba(23, 23, 23, 0.12)`
- `--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-80: rgba(242, 242, 242, 0.85)`
- `--muted-fg: #6b6b6b`，`--muted-fg-70: rgba(107, 107, 107, 0.72)`，`--muted-fg-55: rgba(107, 107, 107, 0.58)`
- `--border: rgba(23, 23, 23, 0.08)`，`--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`，`--focus-ring: #171717`
- `--add-bar: #10b981`，`--del-bar: #f43f5e`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--fg-90: rgba(242, 242, 242, 0.9)`，`--fg-60: rgba(242, 242, 242, 0.62)`，`--fg-12: rgba(242, 242, 242, 0.14)`
- `--card: #1c1c1c`，`--muted: #1e1e1e`，`--muted-80: rgba(30, 30, 30, 0.9)`
- `--muted-fg: #949494`，`--muted-fg-70: rgba(148, 148, 148, 0.75)`，`--muted-fg-55: rgba(148, 148, 148, 0.58)`
- `--border: rgba(255, 255, 255, 0.08)`，`--seg-thumb: #2a2a2a`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.35)`，`--focus-ring: #f2f2f2`
- `--add-bar: #10b981`，`--del-bar: #f43f5e`

## 3. 五种活动模式与中性虚构数据

提供顶部 5 态分段胶囊切换：`Mixed`（默认）、`Steps`、`Search`、`Tools`、`Text`。

1. **`mixed`（6 项混合流，进行中 `"Working through it…"`，完成 `"Completed 6 steps"`，`maxHeight: 244`）**：
   - Frame 0 (`0ms`)：`step`（`active`）`"Reading the launch brief"`
   - Frame 1 (`850ms`)：第 1 步转 `complete`，追加 `search`（`query: "independent tea roasters in Kyoto"`, `results: []`）
   - Frame 2 (`1900ms`)：检索项填充 3 条中性结果 + `moreCount: 5`（`"+5 more"`）：
     - `"Kiri Tea House"` / `"kiriteahouse.example"`
     - `"Sora Roastery"` / `"soraroastery.example"`
     - `"Mori Leaf Co."` / `"morileaf.example"`
   - Frame 3 (`2950ms`)：追加 `tool`（`action: "read"`, `target: "campaign-notes.md"`）
   - Frame 4 (`4000ms`)：追加 `tool`（`action: "edit"`, `target: "launch-plan.ts"`, `additions: 42`, `deletions: 8`）、`tool`（`action: "run"`, `target: "pnpm test launch"`）、`step`（`complete`, `"Checking the final campaign plan"`）
   - Complete (`4900ms`)：切至 `complete` 并自动收起（`collapseOnComplete`）。
2. **`steps`（4 步步骤流，进行中 `"Thinking…"`，完成 `"Thought for 4s"`，`maxHeight: 244`）**：
   - `"Reading the product brief"`、`"Mapping the interaction patterns"`、`"Connecting the loading and completion states"`（右侧 `meta: "3 states"`）、`"Verifying the final behavior"`；`850ms` 起每 `800ms` 步进，`3300ms` 全完成，`4200ms` 收起。
3. **`search`（网页检索流，进行中 `"Searching the web…"`，完成 `"Searched the web"`，`maxHeight: 244`）**：
   - 查询 `"accessible animation patterns for web apps"`；4 条带内联几何图标的中性结果（`650ms + idx * 650ms` 依次进入，到齐显示 `"+7 more"`，`3900ms` 完成）：
     - `"Web Motion Guide"` / `"docs.webcraft.example"`
     - `"Open Source Patterns"` / `"git.codehub.example"`
     - `"Interface Handbook"` / `"wiki.uiatlas.example"`
     - `"Edge Runtime Docs"` / `"docs.prismhost.example"`
4. **`tools`（3 项工具流，进行中 `"Running tools…"`，完成 `"Ran 3 tools"`，`maxHeight: 244`）**：
   - `550ms` `Read` `"campaign-notes.md"`、`1400ms` `Edit` `"launch-plan.ts"` `+42 −8`、`2250ms` `Run` `"pnpm test launch"`，`3600ms` 完成。
5. **`text`（流式推理，进行中 `"Thinking…"`，完成 `"Thought for 7s"`，`maxHeight: 180`）**：
   - 8 句推理段落按 `90 chars/s` 经 `rAF` 匀速流式释出，完成后停顿 `500ms` 收起；运行期间内容超 `180px` 时由 `SPRING_LAYOUT` 驱动 `translateY(Math.min(0, 180 - contentHeight))` 平滑上推。

## 4. 页面布局与精确几何

- **居中舞台 `.aga-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`@media (max-width: 479px)`：`padding: 20px 14px;`）。
- **主容器 `.aga-shell`**：`position: relative; width: 100%; max-width: 560px; height: 344px; min-width: 0; display: flex; flex-direction: column;`
- **顶部模式胶囊栏 `.aga-topbar`**：`margin-bottom: 14px; display: flex; align-items: center; min-width: 0;`
  - 外壳 `.aga-tabs`：`position: relative; display: inline-flex; align-items: center; gap: 3px; padding: 3px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border);`（外包可横滚容器防止 390px 溢出）。
  - 滑块 `.aga-tabs-thumb`：`top: 3px; bottom: 3px; border-radius: 9999px; background: var(--seg-thumb); box-shadow: var(--seg-shadow);`，由 `SPRING_TABS (k=245, d=36, m=1.2)` 驱动并同步双层 `clip-path` 反色文字。
  - 选项按钮 `.aga-tab`：`height: 26px; padding: 0 11px; border: 0; border-radius: 9999px; background: transparent; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`（被滑块覆盖层呈 `var(--fg)`）。
- **活动主体 `.aga-root`**（`width: 100%; font-size: 14px; line-height: 20px; min-width: 0;`）：
  - **运行态标题**（`role="status"`, `height: 28px`）：内嵌 `ThinkingShimmer`（`font-weight: 500; background: linear-gradient(110deg, var(--muted-fg) 30%, var(--fg) 50%, var(--muted-fg) 70%); background-size: 200% 100%; background-clip: text; color: transparent; animation: aga-shimmer 1.8s linear infinite;`；`?static=1` 或减少动态时停动画呈静态 `--muted-fg`）。
  - **完成态折叠按钮 `.aga-trigger`**（`height: 28px; display: inline-flex; align-items: center; gap: 6px; padding: 0; border: 0; border-radius: 9999px; background: transparent; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--muted-fg);`）：右侧 `14×14` `ChevronDown` 随展开态经 `SPRING_SWAP (k=460, d=30, m=0.55)` 旋转 `0deg ↔ 180deg`。
  - **`AgentDisclosure` 折叠层**：以 `clip-path`（`inset(0 0 0% 0)` ↔ `inset(0 0 100% 0)`）、`opacity`（`1 ↔ 0`）与 `translateY`（`0 ↔ -4px`）展开（`220ms EASE_OUT`）与收起（`140ms EASE_OUT`），收起完成后高度置 `0` 并加 `inert`。
  - **视口 `.aga-viewport`**（`padding-right: 4px; scrollbar-width: none;`）：高度 `244px`（`text` 为 `180px`）；`working` 态固定高度 `overflow-y: hidden`、列表 `translateY(streamOffset)` 平滑上推并加顶部渐隐 `linear-gradient(to bottom, transparent, black 12px)`；`complete` 展开态 `overflow-y: auto`、`translateY(0)`，若内容超出高度则加双端渐隐 `linear-gradient(to bottom, transparent, black 12px, black calc(100% - 12px), transparent)`。
  - **活动行列表 `.aga-list`**（`padding: 6px 0; display: flex; flex-direction: column; gap: 2px;`）：
    - **StepRow**：`min-height: 28px; display: flex; align-items: flex-start; gap: 10px; padding: 4px 6px;`；左侧 `16×16` 图标槽以 `IconSwap`（`scale 0.6→1`, `blur(2px)→0`, `SPRING_SWAP`）切换脉动圆点（`12px` 外环 `1.5s` 脉动 + `6px` 实心核）与 `Check`（`16×16`, `stroke-width="1.8"`）；正文 `--fg-90`，可选 `meta` `--muted-fg-55`。
    - **SearchRow**：查询行 `min-height: 28px; gap: 10px; padding: 4px 6px; color: var(--muted-fg);` 含 `16×16` `Search` 图标；结果列 `padding-left: 16px; gap: 2px;`，每行 `min-height: 26px; display: flex; align-items: center; gap: 8px; padding: 3px 6px;`（`20×20` 图标盒内含 `12×12` `Globe2` 图标 + `font-weight: 500; color: var(--fg-90)` 标题 + `--muted-fg-55` 域名）；底部 `"+5 more"` `padding: 2px 6px 2px 32px; font-size: 13px; line-height: 18px; color: var(--muted-fg-55);`。
    - **ToolRow**：`min-height: 30px; display: flex; align-items: center; gap: 10px; padding: 2px 6px;`；`16×16` 动作图标（`read` FileText / `edit` PencilLine / `run` SquareTerminal）+ 动词 `font-weight: 500; color: var(--fg-90)` + `flex: 1; min-width: 0; truncate; border-radius: 9999px; background: var(--muted-80); padding: 3px 10px; font-family: var(--font-mono); font-size: 12px; color: var(--muted-fg-70);` 胶囊目标 + 可选 diff 统计（`font-family: var(--font-mono); font-size: 13px; font-variant-numeric: tabular-nums; display: flex; gap: 8px;`，`+42` 用 `--add-bar`，`−8`（U+2212）用 `--del-bar`）。
    - **TextRow**：`padding: 4px 6px; line-height: 20px; color: var(--muted-fg);`。
- **左下 `Replay` 按钮**：`position: absolute; bottom: 0; left: 0; display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border: 0; border-radius: 9999px; background: transparent; font-size: 12px; font-weight: 500; color: var(--muted-fg);`，含 `12×12` `RotateCcw` 图标，悬停 `background: var(--muted); color: var(--fg);`，按压 `scale(0.97)`。

## 5. 弹簧物理、交互与降级

1. **`SPRING_LAYOUT (k=360, d=32, m=0.6)`**：驱动新条目滑入与运行期视口 `streamOffset` 上推，收敛即停 `rAF`（静止 500ms 内 `0` 空转）。
2. **`SPRING_SWAP (k=460, d=30, m=0.55)`** & **`SPRING_TABS (k=245, d=36, m=1.2)`**：驱动状态图标 `IconSwap`、折叠箭头旋转与模式分段胶囊。
3. **键盘与减少动态**：胶囊支持 `ArrowLeft`/`ArrowRight`/`Home`/`End`；触发钮支持 `Enter`/`Space` 折叠展开；`prefers-reduced-motion: reduce` 下跳过流式动画与位移，直接落定完成展开态且 `0` 空转 `rAF`。

## 6. URL 定格参数与封面验证

- `?theme=light|dark`、`?static=1`、`?mode=mixed|steps|search|tools|text`（默认 `mixed`）、`?state=working|complete`、`?open=1|0`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&mode=mixed&state=complete&open=1`，浅色模式。
