# 虚拟化数据表格与就地编辑网格（Table）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / TanStack Virtual / Framer Motion / 外部图标 CDN），改写自 beUI Table（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/table`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。
- 凡非等宽字体（`Inter`）开 `font-variant-numeric: tabular-nums` 必须在同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.tbl-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-60: rgba(242, 242, 242, 0.62)`，`--muted-50: rgba(242, 242, 242, 0.5)`，`--muted-fg: #6b6b6b`，`--muted-fg-50: rgba(107, 107, 107, 0.5)`，`--muted-fg-60: rgba(107, 107, 107, 0.6)`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-60: rgba(23, 23, 23, 0.06)`，`--border-strong: rgba(23, 23, 23, 0.16)`
- `--primary: #171717`，`--primary-fg: #fafafa`，`--focus-solid: #171717`，`--seg-thumb: #ffffff`，`--seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.08)`
- 状态胶囊色：`active`（`color: #059669; background: rgba(16, 185, 129, 0.12)`）、`invited`（`color: #d97706; background: rgba(245, 158, 11, 0.12)`）、`suspended`（`color: #e11d48; background: rgba(244, 63, 94, 0.1)`）

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #222222`，`--muted-60: rgba(34, 34, 34, 0.62)`，`--muted-50: rgba(34, 34, 34, 0.5)`，`--muted-fg: #949494`，`--muted-fg-50: rgba(148, 148, 148, 0.55)`，`--muted-fg-60: rgba(148, 148, 148, 0.62)`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-60: rgba(255, 255, 255, 0.06)`，`--border-strong: rgba(255, 255, 255, 0.16)`
- `--primary: #f5f5f5`，`--primary-fg: #151515`，`--focus-solid: #f2f2f2`，`--seg-thumb: #282828`，`--seg-shadow: 0 1px 3px rgba(0, 0, 0, 0.36)`
- 状态胶囊色：`active`（`#34d399` / `rgba(16, 185, 129, 0.15)`）、`invited`（`#fbbf24` / `rgba(245, 158, 11, 0.15)`）、`suspended`（`#fb7185` / `rgba(244, 63, 94, 0.14)`）

## 3. 中性数据集（确定性，零真实品牌域名）

### Dataset 模式（默认，10,000 行虚拟滚动）
- 字典：
  - `FIRST = ["Ava", "Leo", "Mia", "Kai", "Zoe", "Eli", "Noa", "Ren", "Ivy", "Jude"]`
  - `LAST = ["Cole", "Frost", "Vale", "Reyes", "Okafor", "Sato", "Lund", "Marsh", "Bose", "Quinn"]`
  - `ROLES = ["Owner", "Admin", "Member", "Viewer"]`
  - `STATUSES = ["active", "invited", "suspended"]`
- 生成第 `i` 行（`0 <= i < 10000`）：
  - `id: String(i)`
  - `name: "${FIRST[i % 10]} ${LAST[(i * 7) % 10]}"`
  - `email: "${first.toLowerCase()}.${last.toLowerCase()}${i}@northstar.example"`
  - `role: ROLES[(i * 3) % 4]`
  - `status: STATUSES[(i * 5) % 3]`
  - `mrr: 12 + ((i * 37) % 488)`（金额 `$12 – $499`）
- 初始默认排序：`mrr` 降序（`desc`，同值保持原下标顺序），前 7 行依次为：
  1. `Leo Marsh` / `leo.marsh211@northstar.example` / `Admin` / `Suspended` / `$499`
  2. `Jude Reyes` / `jude.reyes699@northstar.example` / `Admin` / `Active` / `$499`
  3. `Ren Quinn` / `ren.quinn1187@northstar.example` / `Admin` / `Invited` / `$499`
  4. `Eli Sato` / `eli.sato1675@northstar.example` / `Admin` / `Suspended` / `$499`
  5. `Kai Frost` / `kai.frost2163@northstar.example` / `Admin` / `Active` / `$499`
  6. `Leo Marsh` / `leo.marsh2651@northstar.example` / `Admin` / `Invited` / `$499`
  7. `Jude Reyes` / `jude.reyes3139@northstar.example` / `Admin` / `Suspended` / `$499`
- 5 列：勾选列（`48px`）+ `Name`（可排序，`width: 24%` / 最小 floor `200px`，`font-weight: 500`）+ `Email`（`width: 34%` / floor `260px`）+ `Role`（可排序，`120px`）+ `Status`（`130px`，圆角胶囊状态徽标 `padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 500; text-transform: capitalize;`）+ `MRR`（可排序，右对齐 `110px`，`tabular-nums` + `/* tnum-checked: Inter spacing verified */`）+ 末尾空填充 `<col>`。

### Editable 模式（4 行就地编辑）
- 初始 4 行：`r1`（`Ava Cole` / `Owner` / `Design`）、`r2`（`Leo Frost` / `Admin` / `Growth`）、`r3`（`Mia Vale` / `Member` / `Design`）、`r4`（`Kai Reyes` / `Member` / `Platform`）；3 列 `Name` / `Role`（`180px`）/ `Team`（`180px`）。
- 单元格与表头均为就地 `<input>`；悬停表头在顶边中点浮出 `24×8px` 胶囊手柄（加 `inset 0 1px 0 var(--primary)` 列顶高亮），悬停行在左边中点浮出 `8×24px` 竖胶囊手柄；点击弹出 `188px` 宽 `SPRING_PANEL (k=420, d=40, m=0.5)` 菜单（`Insert before` / `Insert after` / 红色 `Delete column` 或 `Delete row`）；删空后显示空态 `"Insert first row"` 按钮。

## 4. 精确页面布局与几何

- **居中舞台 `.tbl-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`< 640px` 缩至 `20px 14px`）。
- **外框 `.tbl-shell`**：`width: 100%; max-width: 1000px; min-width: 0; display: flex; flex-direction: column; gap: 10px;`
- **顶栏 `.tbl-topbar`**：`display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 0 4px;`
  - 左侧元信息 `.tbl-meta`：`display: flex; align-items: center; gap: 12px; font-size: 12px; line-height: 16px; color: var(--muted-fg); font-variant-numeric: tabular-nums; /* tnum-checked: Inter spacing verified */`（显示 `10,000 rows`，有选中时跟深色粗体 `2 selected`）。
  - 右侧模式分段胶囊 `.tbl-seg`：`padding: 3px; border-radius: 9999px; background: var(--card); border: 1px solid var(--border); display: inline-flex; position: relative; gap: 2px;`；内含 `Dataset` 与 `Editable` 两个按钮（`height: 26px; padding: 0 12px; font-size: 12px; font-weight: 500;`）和由 `SPRING_TABS (k=245, d=36, m=1.2)` 驱动的白色/深灰滑块 `.tbl-seg-thumb`。
- **表格框 `.tbl-frame`**：`width: 100%; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: var(--bg); font-size: 14px;`
- **滚动容器 `.tbl-scroll`**：`width: 100%; height: 420px; overflow: auto;`（`<table>` 设 `table-layout: fixed; border-collapse: collapse; min-width: max(100%, 868px);`，窄屏 `390px` 仅在容器内横滚，文档零溢出）。
- **表头 `thead tr`**：`height: 52px`，单元格 `position: sticky; top: 0; z-index: 10; background: var(--muted); border-bottom: 1px solid var(--border); font-weight: 500; color: var(--muted-fg); padding: 0;`。
  - 列头结构：左侧 `24px` 宽 `GripVertical` 拖拽重排手柄（`cursor: grab; touch-action: none;`，拖拽时内容 `scale(1.04) opacity(0.5)` 并在落点边显 `2px` `--primary` 插入线）+ 中间排序按钮（带 `14×14 ChevronUp` SVG，降序转 `180°`，未激活 `opacity: 0.35`，激活文字转 `--fg`）+ 右边缘 `6px` 宽列宽缩放手柄（`cursor: col-resize; touch-action: none;`，最小列宽 `64px`，首拖时冻结全部列像素宽并切 `width: max-content`）。
- **虚拟化表体 `tbody`**：行高 `52px`（Editable `48px`），上下占位行 `<tr aria-hidden="true">` 撑起完整滚动高度；行底边 `1px solid var(--border-60)`，选中行 `data-selected="true"` 铺 `var(--muted-60)`；复选框 `20×20` 圆角 `6px` 边框 `2px`，勾选绘制 `12×12` 白色对勾 `M5 13l4 4L19 7`，表头部分选中时 `aria-checked="mixed"` 绘制水平短横 `M6 12h12`。

## 5. 交互、性能与无障碍

- 支持点击表头 3 态排序（`asc → desc → none`）、勾选单行/全选/半选、指针拖拽缩放列宽与拖拽重排列顺序、模式切换及 Editable 模式单元格与列名编辑和行列插入删除。
- 弹簧均用纯 JS `4ms` 子步长积分，收敛后立即停止 `rAF`；页面静止、`?static=1` 与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；完整键盘操作与 `:focus-visible`、`isComposing` 保护、`@media (hover: hover) and (pointer: fine)` 悬停门控。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?mode=dataset|editable`、`?sort=<key>:<asc|desc>|none`、`?select=<comma-indices>`（按当前排序后显示行下标选中）。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&select=0,2`，浅色模式。
