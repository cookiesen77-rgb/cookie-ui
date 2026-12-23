# AI 资源树侧边栏（AI Sidebar）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN / 外链图片），改写自 beUI AI Sidebar（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游源码 `https://github.com/starc007/ui-components`）。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `display=swap`，禁止 `* Variable` 及白名单外字体）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 页面含 `.sr-only` 预热节点（覆盖 `400`、`500` 字重）并在 `<head>` 内联脚本调用 `document.fonts.load('400 14px "Inter"')` 与 `document.fonts.load('500 14px "Inter"')`，确保两个字重均真实 `loaded`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` 自动深色及 `html[data-theme="dark"]` 强制深色（`<head>` 同步脚本**仅读取 `?theme=light|dark`**，严禁读取 `?scheme=`）。所有类名统一使用 `.ais-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--primary: #171717`，`--card: #f7f7f7`
- `--muted: #f2f2f2`，`--muted-70: rgba(242, 242, 242, 0.7)`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.14)`
- `--hover-tint: rgba(23, 23, 23, 0.07)`，`--popover-bg: #fcfcfc`，`--popover-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.16)`
- `--focus-ring: #171717`，`--backdrop-bg: rgba(0, 0, 0, 0.45)`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--primary: #f2f2f2`，`--card: #1c1c1c`
- `--muted: #212121`，`--muted-70: rgba(33, 33, 33, 0.7)`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.15)`
- `--hover-tint: rgba(255, 255, 255, 0.08)`，`--popover-bg: #1c1c1c`，`--popover-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.58)`
- `--focus-ring: #f2f2f2`，`--backdrop-bg: rgba(0, 0, 0, 0.62)`

## 3. 初始数据与内联图标

### 顶部快捷动作（5 项）
1. `New workspace`（`SquarePen` 16×16 SVG）
2. `Pull requests`（`GitPullRequest` 16×16 SVG）
3. `Sites`（`LayoutGrid` 16×16 SVG）
4. `Scheduled`（`Clock3` 16×16 SVG）
5. `Extensions`（`Plug` 16×16 SVG）

### 资源树（`Projects` 分组，默认展开 `["platform", "agent-workspace"]`，默认选中 `"resource-review"`）
1. `design-system` — `"Design system"`（`project`）
2. `client-portal` — `"Client portal"`（`project`）
3. `marketing-site` — `"Marketing website"`（`project`）
4. `platform` — `"Platform"`（`project`，默认展开）
   - `api` — `"API migration"`（`file`）
   - `billing` — `"Billing states"`（`file`）
   - `docs` — `"Read platform docs"`（`bookmark`）
5. `mobile-app` — `"Mobile app"`（`project`）
6. `research-lab` — `"Research lab"`（`folder`）
7. `agent-workspace` — `"Agent workspace"`（`project`，默认展开）
   - `resource-review` — `"Review resource sidebar interaction details"`（`file`，默认选中）
   - `release-offer` — `"Prepare release announcement"`（`file`）
   - `haptics` — `"Explore interaction feedback"`（`bookmark`）
   - `promotion` — `"Plan launch distribution"`（`file`）
   - `motion-research` — `"Research motion implementation patterns"`（`bookmark`）
8. `release-notes` — `"Release notes"`（`file`）

全部图标为 `16×16` 内联 `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">`（菜单内动作图标为 `14×14`）：
- `project` / `folder`：闭合绘制标准 `Folder` 轮廓，展开绘制 `FolderOpen`；
- `file`：标准 `FileText`（折角文档加两行横线）；
- `bookmark`：标准 `Bookmark` 书签；
- 顶栏切换钮：`PanelLeft`（圆角矩形含左侧竖分隔线 `x=9`）；
- 行操作按钮：`MoreHorizontal`（三水平圆点）；菜单项：`Pencil`、`ArrowUp`、`ArrowDown`、`FolderInput`、`Undo2`。

## 4. 页面布局与精确几何

- **居中舞台 `.ais-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`（`<= 479px`：`padding: 12px;`）。
- **应用壳 `.ais-shell`**：`position: relative; width: 100%; max-width: 1080px; height: min(720px, calc(100vh - 48px)); min-height: 540px; display: flex; overflow: hidden; border-radius: 16px; border: 1px solid var(--border); background: var(--bg);`（`<= 767px`：`height: min(720px, calc(100vh - 24px)); min-height: 500px;`）。
- **左侧栏 `.ais-sidebar`**（`>= 768px`）：
  - 外壳宽 `256px`（`flex-shrink: 0; height: 100%;`），收合时由临界阻尼弹簧 `SIDEBAR_MORPH (k=380, d=35, m=0.75)` 动画缩至 `0px`（零过冲）。
  - 内面板 `.ais-sidebar-panel`：`width: 256px; height: 100%; display: flex; flex-direction: column; overflow: hidden; border-right: 1px solid var(--border); background: var(--bg);`，收合时同步 `translateX(-100%)` 与 `opacity: 0`（`360ms cubic-bezier(0.32, 0.72, 0, 1)`）。
  - 边缘分隔拉条 `.ais-rail`：宽 `16px` 贴附侧栏右缘居中（`left: 100%; transform: translateX(-50%)`），悬停显示 `1px` `var(--border-strong)` 竖线，点击切换展开/收合。
  - 移动端（`< 768px`）：默认收合（不占主区宽，确保 `390×844` 零溢出）；点击顶栏切换钮（或 `?sidebar=open`）从左侧滑出宽 `min(288px, calc(100vw - 48px))` 抽屉并铺 `var(--backdrop-bg)` 遮罩，点遮罩或按 `Escape` 收起并归还焦点。
- **侧栏内容 `.ais-sidebar-content`**：`flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px; overflow: hidden; padding: 16px 8px;`
  - **顶部快捷动作区 `.ais-actions`**（`flex-shrink: 0; padding: 0 4px;`）：
    - `ul`：`position: relative; display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0;`
    - 共享悬停胶囊 `.ais-hover-pill`：`position: absolute; left: 0; right: 0; top: 0; height: 36px; border-radius: 9999px; background: var(--muted-70); pointer-events: none; opacity: 0;`，悬停或聚焦动作钮时以 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 滑移至目标行 `offsetTop` 并淡显，离开淡隐且停 `rAF`。
    - 动作按钮 `.ais-action-btn`：`position: relative; z-index: 1; width: 100%; height: 36px; padding: 0 12px; border: 0; border-radius: 9999px; background: transparent; display: flex; align-items: center; gap: 10px; font-size: 14px; line-height: 20px; font-weight: 400; color: var(--fg); text-align: left; cursor: pointer;`（含 `20×20px` 居中图标容器）。
  - **Projects 树区 `.ais-projects`**（`flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 0 4px;`）：
    - 分组标签 `.ais-group-label`：`height: 32px; margin-bottom: 4px; padding: 0 8px; display: flex; align-items: center; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`（文案 `Projects`）。
    - 滚动外壳 `.ais-tree-wrap`（`position: relative; flex: 1; min-height: 0; overflow: hidden;`）内含 `.ais-tree-scroll`（`height: 100%; overflow-y: auto; overscroll-behavior: contain; padding-bottom: 32px; scrollbar-width: none;`）与底部渐隐 `.ais-tree-fade`（`position: absolute; inset: auto 0 0 0; z-index: 10; height: 32px; pointer-events: none; background: linear-gradient(to top, var(--bg), transparent);`）。
    - 树列表 `.ais-tree`（`role="tree"`, `aria-label="Workspace resources"`, `aria-multiselectable="false"`）：`position: relative; display: flex; flex-direction: column; gap: 2px; min-width: 0;`
- **树行 `.ais-row`**（`role="treeitem"`, `aria-level`, `aria-expanded` 对文件夹/项目, `aria-selected` 对文件/书签）：
  - `position: relative; display: flex; align-items: center; gap: 10px; min-height: 36px; min-width: 0; padding-right: 12px; padding-left: calc(12px + var(--depth, 0) * 16px); border-radius: 12px; font-size: 14px; line-height: 20px; font-weight: 400; color: var(--muted-fg); cursor: pointer; outline: none;`
  - 选中态（仅文件/书签）与打开菜单态：`background: var(--muted); color: var(--fg);`
  - 悬停态（门控于 `@media (hover: hover) and (pointer: fine)`）：`background: var(--muted); color: var(--fg);`
  - 焦点态：`:focus-visible { background: var(--muted-70); color: var(--fg); box-shadow: inset 0 0 0 2px var(--focus-ring); }`
  - 图标盒 `.ais-row-icon`：`width: 20px; height: 20px; flex-shrink: 0; display: grid; place-items: center;`
  - 跑马灯标签 `.ais-marquee`：`display: block; min-width: 0; flex: 1; overflow: hidden;`，内轨 `display: flex; width: max-content; align-items: center; gap: 24px; white-space: nowrap;`。静止或 `?static=1` / 减少动态下停在 `translateX(0)` 零动画零 `rAF`；仅在悬停或打开行菜单且文本溢出时线性循环滚动（`distance = scrollWidth + 24`, `duration = Math.max(2.4, distance / 34)s`, 循环停顿 `2s`），移出后 `160ms` 归位。
  - 行操作按钮 `.ais-row-menu-btn`（`28×28px` 圆钮，占 flex 尾部空间，`opacity: 0`，在行悬停 / `:focus-within` / `data-menu-open="true"` / 粗指针 `@media (hover: none)` 时 `opacity: 1`）：点击展开 `position: fixed; width: 160px; padding: 8px; border-radius: 16px; border: 1px solid var(--border-strong); background: var(--popover-bg); box-shadow: var(--popover-shadow);` 浮层菜单（含视口贴边翻转、原点缩放、点外部/`Escape`/再点关闭与焦点归还），含 `Rename`、分割线与当前合法的 `Move up` / `Move down` / `Move into <上一文件夹>` / `Move out`。
- **右侧主内容区 `.ais-main`**：`flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; background: var(--bg);`
  - **顶栏 `.ais-topbar`**：`height: 56px; flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 0 20px; border-bottom: 1px solid var(--border);`
    - 左侧：`40×40px` 圆形 `PanelLeft` 触发钮（`margin-left: -8px; color: var(--muted-fg);`）+ `gap: 12px` + 双行标题（`"WORKSPACE"` `11px/16px font-weight: 500 uppercase letter-spacing: 0.14em color: var(--muted-fg)` 与 `"Agent workspace"` `14px/20px font-weight: 500 color: var(--fg)`）。
    - 右侧：`"Draft"` 胶囊（`border-radius: 9999px; background: var(--muted); padding: 4px 10px; font-size: 11px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`）。
  - **正文区 `.ais-body`**：`flex: 1; min-height: 0; overflow-y: auto; padding: 32px;`（`<= 639px`：`padding: 24px;`）。
    - 居中列 `max-width: 576px; margin: 0 auto;`：
      - `<p>Selected resource</p>`（`margin: 0; font-size: 12px; line-height: 16px; color: var(--muted-fg);`）
      - `<h1>Review resource sidebar interaction details</h1>`（随当前选中项同步更新；`margin: 8px 0 0; font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.02em; color: var(--fg);`，`<= 639px` `20px/28px`）
      - 描述段落（`margin: 12px 0 0; max-width: 512px; font-size: 14px; line-height: 24px; color: var(--muted-fg);`）：`Keep the resource tree predictable while files move between projects, labels overflow, and folders expand around the current selection.`
      - 分隔块（`margin-top: 32px; border-top: 1px solid var(--border); padding-top: 24px;`）：
        - 小标题 `Interaction notes`（`margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: var(--fg);`）
        - 3 条列表（`margin: 12px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; font-size: 14px; line-height: 24px; color: var(--muted-fg);`）：
          1. `Folders only reveal their contents.`
          2. `Files can be selected, moved, or renamed.`
          3. `Rejected moves return to their previous location.`

## 5. 交互、弹簧物理与无障碍

1. **拖拽重排**：HTML5 Drag & Drop，源行降透 `0.4`；落点按鼠标相对目标行纵坐标比例判定（文件夹中段 `0.25..0.75` 为 `inside` 框亮，否则上半 `before` 顶部 2px 线、下半 `after` 底部 2px 线），禁止拖入自身后代；拖拽期树底显示虚线框 `"Move to top level"`。树重排与展开/折叠采用 FLIP `SPRING_LAYOUT (k=360, d=32, m=0.6)` 补位，收敛立即停 `rAF`（静止 500ms 内 `0` 次 `rAF`）。
2. **就地重命名**：双击非文件夹行、菜单 `Rename` 或按 `F2` 将标签切为圆角输入框（`height: 28px; border-radius: 9999px; border: 1px solid var(--border-strong); padding: 0 12px;`），`Enter`/失焦提交并同步右侧主标题，`Escape` 取消。
3. **键盘与无障碍**：roving `tabIndex`、`ArrowUp`/`ArrowDown`/`Home`/`End`、`ArrowRight`（展开/入子）、`ArrowLeft`（收合/回父）、`Enter`/`Space`、`F2`、`Shift+F10`/`ContextMenu`、`Alt+Shift+Arrow` 四向移动、`Cmd/Ctrl+B` 开关侧栏；`aria-live="polite"` 播报操作；`prefers-reduced-motion: reduce` 禁用弹簧与跑马灯。

## 6. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`（首帧静止、0 空转 `rAF`）、`?active=<id>`（默认 `resource-review`）、`?sidebar=open|closed`、`?menu=<id>`。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1`，浅色模式。
