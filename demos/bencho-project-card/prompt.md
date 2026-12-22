# 嵌套托盘可展开项目任务卡（Expandable Project Card）

中性舞台正中的一枚同心圆角嵌套托盘项目卡（`Release checklist` · `Due Nov 18`）：收起态仅展示单行概览（5 段式分段圆形进度环 + 居中滚动数字计数、标题、语义色状态胶囊、叠放粉彩成员首字母圆徽 `N / K / S`）；点击头部后以 `grid-template-rows` 丝滑展开内层卡片的 5 条可勾选任务清单与外层浅灰托盘底部上下文状态栏（左动态汇总 `2 left` / `All done` / `Done by Nora` / `Nora · 2 of 2 done`，右 `Open →`）；点击状态胶囊展开行内 4 选 1 语义状态抽屉；悬停或点击成员圆徽同步高亮其对应的进度环弧段与任务行。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确尺寸、浅/深双色表、5 段圆环几何与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `400 / 500 / 600` 三个字重，确保 `document.fonts` 全部报告 `loaded`。
- 字体栈严格限定为：`--pjc-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.pjc-*`，所有 CSS 变量使用 `--pjc-*`。
- 数字计数规则开 `font-variant-numeric: tabular-nums` 并附 `/* tnum-checked: Inter single-digit task counter without colon or comma */`。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（兼认 `?scheme=light|dark`）覆盖 `document.documentElement.dataset.theme`。

### 浅色主题（默认）
- 舞台与双层容器：`--pjc-bg: #F7F7F7`、`--pjc-tray-bg: #ECECEC`、`--pjc-tray-border: rgba(0, 0, 0, 0.045)`、`--pjc-card-bg: #FFFFFF`、`--pjc-card-border: rgba(0, 0, 0, 0.06)`、`--pjc-card-shadow: 0 2px 6px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.02)`、`--pjc-divider: #EFEFEF`、`--pjc-row-hover: #F2F2F4`
- 文字与控件：`--pjc-fg: #141416`、`--pjc-fg-done: #82828B`、`--pjc-fg-muted: #76767F`、`--pjc-ring-active: #141416`、`--pjc-ring-dim: #9A9AA3`、`--pjc-ring-track: #DFDFE4`、`--pjc-check-bg: #141416`、`--pjc-check-fg: #FFFFFF`、`--pjc-uncheck-border: #C8C8D0`、`--pjc-focus: #2563EB`
- 四态状态胶囊（`bg / fg / border`）：
  - `todo`：`#F2ECFE` / `#6D28D9` / `#C4B5FD`
  - `in-progress`：`#FBF0E0` / `#8C4A08` / `#E4B474`
  - `in-review`：`#EAF1FE` / `#1D4ED8` / `#93C5FD`
  - `done`：`#E6F6EC` / `#166534` / `#86EFAC`
- 三成员粉彩徽标（`--pjc-av-ring: #FFFFFF`）：
  - `N`（Nora）：`#CBF4D5` / `#166534`
  - `K`（Kieran）：`#DCD2F8` / `#5B21B6`
  - `S`（Sora）：`#C9DCFC` / `#1E40AF`

### 深色主题
- 舞台与双层容器：`--pjc-bg: #1A1A1C`、`--pjc-tray-bg: #101012`、`--pjc-tray-border: rgba(255, 255, 255, 0.065)`、`--pjc-card-bg: #161618`、`--pjc-card-border: rgba(255, 255, 255, 0.08)`、`--pjc-card-shadow: 0 4px 12px rgba(0, 0, 0, 0.32)`、`--pjc-divider: #252529`、`--pjc-row-hover: #212126`
- 文字与控件：`--pjc-fg: #F2F2F5`、`--pjc-fg-done: #8A8A94`、`--pjc-fg-muted: #8C8C96`、`--pjc-ring-active: #F2F2F5`、`--pjc-ring-dim: #60606A`、`--pjc-ring-track: #35353C`、`--pjc-check-bg: #F2F2F5`、`--pjc-check-fg: #121214`、`--pjc-uncheck-border: #484852`、`--pjc-focus: #60A5FA`
- 四态状态胶囊（`bg / fg / border`）：
  - `todo`：`#231D30` / `#C4B5FD` / `#5D478A`
  - `in-progress`：`#2E2417` / `#F5C26B` / `#7D5B29`
  - `in-review`：`#192235` / `#93C5FD` / `#3A5998`
  - `done`：`#172B20` / `#6EE7B7` / `#2C6B4E`
- 三成员粉彩徽标（`--pjc-av-ring: #161618`）：
  - `N`：`#244C31` / `#BBF7D0`
  - `K`：`#3A2E5C` / `#DDD6FE`
  - `S`：`#253A5C` / `#BFDBFE`

---

## 3. 精确构图、同心圆角与固定数据（基准视口 `640×400`）

- **舞台 `.pjc-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 12px 16px; background: var(--pjc-bg); overflow-x: clip;`
- **外层同心托盘 `.pjc-tray`**：`width: min(376px, calc(100vw - 32px)); background: var(--pjc-tray-bg); border: 1px solid var(--pjc-tray-border); border-radius: 24px; padding: 4px;`
- **内层主卡片 `.pjc-card`**：`background: var(--pjc-card-bg); border: 1px solid var(--pjc-card-border); border-radius: 20px;`（严格满足 `24px − 4px = 20px` 同心圆角）`box-shadow: var(--pjc-card-shadow); overflow: hidden;`

### A. 卡片头部 `.pjc-header`（`padding: 14px 16px; gap: 12px; position: relative`）
- 铺满头部的语义展开按钮 `.pjc-header-toggle`（`position: absolute; inset: 0; z-index: 1`），状态胶囊与成员徽标置于 `z-index: 2` 且 `stopPropagation`。
- **5 段圆形进度环 `.pjc-ring-box`**（`36×36px`，`viewBox="0 0 36 36"`）：
  - 5 条独立圆角弧 `<path class="pjc-seg">` 围绕 `(18, 18)` 半径 `r = 14.5` 等分排列，每段跨步 `72°`、半间隙 `11.2°`（自 `-90° + idx*72° + 11.2°` 至 `-90° + (idx+1)*72° - 11.2°`），`stroke-width: 2.75; stroke-linecap: round;`；
  - 中心为 `20×16px` 裁剪窗 `.pjc-count-viewport`，内嵌垂直数字轨 `0..5`（`font: 600 13px/16px var(--pjc-font)`），随完成数 `translateY(calc(doneCount * -16px))`（`180ms cubic-bezier(0.22, 1, 0.36, 1)`）。
- **标题与元信息 `.pjc-meta`**：
  - 标题 `.pjc-title`：`Release checklist`（`15px / 600 / 1.25`，`letter-spacing: -0.015em`）；
  - 副行 `.pjc-sub`（`margin-top: 4px; gap: 8px`）：
    - 状态胶囊按钮 `.pjc-status-pill`（`height: 22px; padding: 0 8px 0 6px; border-radius: 6px; font: 500 12px/1; gap: 5px;`，内配 `13×13px` 语义图标：虚线圆 `To do`、半填圆 `In progress`、眼睛 `In review`、勾圆 `Done`）；
    - 日期 `.pjc-due`：`Due Nov 18`（`12.5px / 400`, `--pjc-fg-muted`）。
- **叠放成员圆徽组 `.pjc-avatars`**：三枚 `25×25px` 圆形按钮 `N`、`K`、`S`（`margin-left: -5px`，首枚 `0`，`border: 2px solid var(--pjc-av-ring)`，`font: 600 10.5px/1`）；激活项上浮 `-1.5px`，其余降透明度至 `0.42`。

### B. 行内状态选择抽屉 `.pjc-picker-wrap`
- 使用 `grid-template-rows: 0fr → 1fr`（`240ms`），内含 `.pjc-picker`（`padding: 0 16px 10px; display: flex; flex-wrap: wrap; gap: 6px;`）排布 4 枚状态胶囊（`height: 24px; padding: 0 9px 0 7px; border-radius: 7px; font-size: 12.5px`），选中态加 `.is-selected` 显现同色边框。

### C. 可展开任务清单 `.pjc-body-wrap` 与初始 5 条任务
- 使用 `grid-template-rows: 0fr → 1fr`（`300ms`）；顶部分隔线 `.pjc-divider`（`margin: 0 16px; height: 1px; background: var(--pjc-divider)`）；清单 `.pjc-list`（`padding: 6px 0 8px; gap: 1px`）。
- 固定 5 条任务（前 3 项已完成，后 2 项待完成）：
  0. `Audit color tokens`（done，`N` Nora）
  1. `Verify motion curves`（done，`K` Kieran）
  2. `Publish icon sprites`（done，`N` Nora）
  3. `Review mobile breakpoints`（todo，`S` Sora）
  4. `Finalize release notes`（todo，`K` Kieran）
- 每行 `.pjc-task`（`margin: 0 8px; padding: 0 8px; height: 34px; border-radius: 9px; gap: 10px`）：
  - 勾选圆 `.pjc-check`（`17×17px`，完成态实心 `--pjc-check-bg` 配 `10×10px` 勾选 SVG，未完成态 `1.5px solid var(--pjc-uncheck-border)`）；
  - 任务文案 `.pjc-task-label`（`13.5px / 400`，完成态 `--pjc-fg-done`，未完成态 `--pjc-fg`）；
  - 负责人圆徽 `.pjc-task-owner`（`20×20px`, `10px / 600`），默认隐藏（`opacity: 0; scale(0.86)`），悬停 / `:focus-visible` / `.is-hovered` 时显现（`opacity: 1; scale(1)`）。

### D. 外层托盘底部上下文栏 `.pjc-footer-wrap`
- 与 `.pjc-body-wrap` 同步以 `grid-template-rows: 0fr → 1fr`（`300ms`）展开；内部 `.pjc-footer`（`height: 40px; padding: 0 14px 0 16px; display: flex; align-items: center; justify-content: space-between;`）：
  - 左侧 `.pjc-footer-status`（`13px / 400`, `--pjc-fg-muted`，人名用 `500` `--pjc-fg`）：按优先级显示：① 点击 `Open →` 后的短暂反馈 `Opened Release checklist`；② 成员筛选态 `<Name> · <done> of <total> done`；③ 任务行悬停态 `Done by <Name>` 或 `Assigned to <Name>`；④ 静息态 `<remaining> left` 或 `All done`；
  - 右侧 `.pjc-open-btn`（`13px / 500`, `--pjc-fg`，`Open →` 悬停时箭头右移 `2px`）。

---

## 4. 交互状态机与 URL 确定性参数

- **核心交互**：点头部切展开/收起；点状态胶囊开关行内 4 态抽屉；点任务行切换完成态并联动更新 5 段圆环、滚动计数与底栏；悬停或点选成员圆徽联动高亮其弧段、压暗他人任务行（`opacity: 0.34`）并刷新底栏统计；`Esc` 优先关闭状态抽屉或解除成员锁定；`prefers-reduced-motion: reduce` 禁用过渡动效。
- **URL 确定性参数**（初始渲染通过 `.pjc-no-anim` 立即定格，两帧后移除以恢复平滑过渡）：
  - `?open=1`（或 `true`）：载入即展开任务清单与底部托盘；
  - `?picker=1`：载入即同时展开行内状态选择器；
  - `?status=todo|in-progress|in-review|done`：指定初始项目状态（默认 `in-progress`）；
  - `?hoverRow=0..4`：静态高亮指定索引任务行（加 `.is-hovered`，显示右侧成员圆徽与底栏 `Done by / Assigned to`）；
  - `?filter=N|K|S`：静态锁定筛选指定成员；
  - `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?open=1&hoverRow=2`，封面视口 **`640×400`**（输出 `1280×800`）。
