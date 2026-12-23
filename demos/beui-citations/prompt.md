# 智能体引用来源列表（Citations）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Citations（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/citations`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。全部来源均为中性 `.example` 虚构域名与内联几何 SVG。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。凡在 `Inter` 上开启 `tabular-nums` 的规则均附加 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.cit-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--fg-90: rgba(23, 23, 23, 0.9)`，`--fg-80: rgba(23, 23, 23, 0.8)`
- `--fg-12: rgba(23, 23, 23, 0.12)`，`--fg-07: rgba(23, 23, 23, 0.07)`，`--fg-06: rgba(23, 23, 23, 0.06)`，`--fg-05: rgba(23, 23, 23, 0.05)`，`--fg-04: rgba(23, 23, 23, 0.04)`
- `--muted: #f2f2f2`，`--muted-fg: #6b6b6b`，`--muted-fg-60: rgba(107, 107, 107, 0.65)`，`--muted-fg-50: rgba(107, 107, 107, 0.5)`，`--focus-solid: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--fg-90: rgba(242, 242, 242, 0.9)`，`--fg-80: rgba(242, 242, 242, 0.82)`
- `--fg-12: rgba(242, 242, 242, 0.14)`，`--fg-07: rgba(242, 242, 242, 0.08)`，`--fg-06: rgba(242, 242, 242, 0.07)`，`--fg-05: rgba(242, 242, 242, 0.06)`，`--fg-04: rgba(242, 242, 242, 0.05)`
- `--muted: #222222`，`--muted-fg: #949494`，`--muted-fg-60: rgba(148, 148, 148, 0.68)`，`--muted-fg-50: rgba(148, 148, 148, 0.55)`，`--focus-solid: #f2f2f2`

## 3. 正文与中性来源数据

- **正文段落**：
  `Use layout-aware motion for newly appended results [1] and preserve accessible disclosure behavior [2] as the list grows, keeping exits shorter than entrances [3].`
  其中 `[1]`、`[2]`、`[3]` 为行内可点击引用角标链接，分别指向 `motion`、`wai`、`guidelines`（`aria-label` 分别为 `"View citation 1"`、`"View citation 2"`、`"Citation 3: Motion guidelines"`）。
- **3 条中性来源**：
  1. `id: "motion"` — 标题 `"Motion documentation"`，副标 `"docs.kinetix.example"`，外链 `"https://docs.kinetix.example/motion"`，左侧 `14×14` 内联 `Globe2` SVG，右侧显示 `ExternalLink` 图标。
  2. `id: "wai"` — 标题 `"Accessibility patterns"`，副标 `"patterns.a11yhub.example"`，外链 `"https://patterns.a11yhub.example/disclosure"`，左侧 `14×14` 内联 `Globe2` SVG，右侧显示 `ExternalLink` 图标。
  3. `id: "guidelines"` — 标题 `"Motion guidelines"`，副标 `"Design handbook · PDF"`，无外链（纯 `<div>` 行，无 `ExternalLink`），左侧 `14×14` 内联 `FileText` SVG。

## 4. 精确页面布局与几何

- **居中舞台 `.cit-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`< 480px`：`padding: 20px 14px;`）。
- **主容器 `.cit-shell`**：`position: relative; width: 100%; max-width: 512px; min-height: 280px; padding-bottom: 36px; display: flex; flex-direction: column;`
- **正文 `.cit-prose`**：`margin: 0; font-size: 14px; line-height: 24px; color: var(--fg-90);`
  - **行内角标 `.cit-marker`**：`display: inline-flex; min-width: 16px; height: 16px; transform: translateY(-2px); margin: 0 2px; padding: 0 5px; align-items: center; justify-content: center; border-radius: 9999px; background: var(--fg-07); font-size: 11px; font-weight: 500; line-height: 1; font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */ color: var(--muted-fg); text-decoration: none;`（悬停或 `.is-active` 呈 `background: var(--fg-12); color: var(--fg);`）。
- **来源区块 `.cit-block`**（`margin-top: 16px; width: 100%;`）：
  - **折叠按钮 `.cit-trigger`**：`display: inline-flex; min-height: 32px; align-items: center; gap: 8px; margin-left: -4px; padding: 0 6px; border: 0; border-radius: 9999px; background: transparent; font-size: 14px; font-weight: 500; color: var(--muted-fg);`（悬停 `--fg`）。
    - 依次排布：`16×16 BookOpenText` SVG + `"Sources"` + 数量胶囊 `.cit-count`（`border-radius: 9999px; background: var(--fg-06); padding: 2px 6px; font-size: 11px; line-height: 14px; font-weight: 500; font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */`）+ `14×14 ChevronDown`（随展开经 `SPRING_SWAP (k=460, d=30, m=0.55)` 旋转 `0deg ↔ 180deg`）。
  - **`AgentDisclosure` 折叠层 `.cit-disclosure`**（`margin-top: 4px; overflow: hidden;`）：
    - 展开：`clip-path: inset(0 0 100% 0) → inset(0 0 0% 0)`、`opacity: 0→1`、`translateY(-4px→0)`（`220ms EASE_OUT`）；收起：`140ms EASE_OUT`，收起结束后置 `height: 0`、`inert` 与 `aria-hidden="true"`。
  - **来源列表 `.cit-list`**（`display: grid; gap: 2px;`）：
    - 每条 `.cit-row`：`display: flex; align-items: center; gap: 8px; border-radius: 8px; padding: 6px; text-decoration: none; transition: background-color 200ms;`
    - 悬停 `background: var(--fg-04);`；高亮态 `.is-highlighted` `background: var(--fg-07);` 且标题呈 `var(--fg)`。
    - 左侧 `20×20` 图标盒（`color: var(--muted-fg)`）+ 中间弹性区（`display: flex; flex: 1; min-width: 0; flex-wrap: wrap; align-items: baseline; gap: 2px 8px;`：标题 `14px/20px font-weight: 500 color: var(--fg-80)` + 域名 `12px/16px color: var(--muted-fg-60)`）+ 右侧（`display: flex; align-items: center; gap: 6px;`：`20×20` 圆形序数徽标 `background: var(--fg-05); font-size: 11px; font-weight: 500; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */` + 有 URL 时附 `14×14 ExternalLink` SVG）。
- **左下 `Replay` 按钮**：`position: absolute; bottom: 0; left: 0; height: 28px; padding: 0 10px; display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 9999px; background: transparent; font-size: 12px; font-weight: 500; color: var(--muted-fg);`，含 `12×12 RotateCcw` 图标。

## 5. 渐进追加、联动高亮与降级

- **渐进追加**：常规加载（非 `?static=1`、非减少动态）默认展开，从 `0` 条起分别于 `500ms`、`1200ms`、`1900ms` 依次追加第 1/2/3 条；每条以 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 从 `y: +6px` 滑入并 `180ms EASE_OUT` 淡入，计数同步更新。
- **角标联动**：点击任意 `[1]`/`[2]`/`[3]` 角标时阻止默认跳转，若列表折叠则自动展开，立即点亮对应行（`.is-highlighted`）与对应角标（`.is-active`），并将目标行平滑滚入可见区；点击 `Replay` 重播追加动画并清除高亮。
- **减少动态与零空转**：`prefers-reduced-motion: reduce` 或 `?static=1` 直接展示最终状态；收敛与静止态严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1|0`（默认 `1`）、`?visible=0|1|2|3`（`?static=1` 默认 `3`）、`?highlight=motion|wai|guidelines`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&open=1&highlight=wai`，浅色模式。
