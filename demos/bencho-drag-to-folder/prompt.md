# 春载多级文件夹级联归档（Drag into Folders）

桌面文件拖拽归档时的多级春载（spring-loaded）磨砂玻璃左向级联目录菜单（技法借鉴自 Bencho Finds · Drag into folders，原设计 David Oti，https://bencho.dev/finds/iamdavidoti-drag-to-folder）：在超现实暮色海湾胶片宽屏壁纸桌面中，将右侧文档拖上 `Projects` 文件夹并停留片刻，深色/浅色磨砂玻璃子目录面板自右向左逐级弹开；已穿越父级保持半透明灰药丸面包屑、当前目标行亮系统蓝药丸、拖拽卡片平滑缩小为紧贴指针的迷你 `PDF` 徽章；滑入叶文件列表时顶部弹性张开蓝色描边落槽并下推既有文件，松手高亮插入 `Now` 确认后由左向右错峰折回关闭。

请产出**单个自包含 HTML 文件**（零外部依赖、零外链图片，仅允许 Google Fonts `<link>`，顶部注释署名原作者、Finds URL 与 MIT 原创声明），完整还原以下构图、超现实桌面壁纸、内联 SVG 图标、4 级目录树、交互物理与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 字体栈：`--dtf-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 放置 `1px` 不可见预热节点覆盖 `400 / 500 / 600` 字重并配合 `document.fonts.load` 确保全 loaded。
- 所有自定义类名使用 `.dtf-*`，CSS 变量使用 `--dtf-*`；严禁出现 `--ink*`、`--toast*` 或外链图片。
- 所有非等宽字体 `tabular-nums` 规则（顶栏时钟 `.dtf-clock`、日期列 `.dtf-row-meta`）内必须加注释 `/* tnum-checked: Inter verified */`。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆写 `document.documentElement.dataset.theme`（**严禁** `?scheme=`），并监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` 即时重绘壁纸。
- 静止与定格态严格 `0` 空转 `rAF`。

---

## 2. 配色与双主题

### 浅色主题（默认系统浅色或 `?theme=light`）
- `--dtf-menu-bg: rgba(248, 250, 253, 0.85)`，`--dtf-menu-border: rgba(15, 23, 42, 0.14)`，`--dtf-menu-highlight: rgba(255, 255, 255, 0.72)`
- `--dtf-menu-fg: #14171F`，`--dtf-menu-muted: rgba(30, 41, 59, 0.58)`
- `--dtf-crumb-bg: rgba(15, 23, 42, 0.10)`，`--dtf-active-bg: #007AFF`，`--dtf-active-fg: #FFFFFF`
- `--dtf-slot-bg: rgba(0, 122, 255, 0.12)`，`--dtf-slot-border: #007AFF`
- `--dtf-bar-bg: rgba(245, 248, 252, 0.56)`，`--dtf-bar-fg: #111827`，`--dtf-bar-border: rgba(15, 23, 42, 0.10)`
- `--dtf-focus: #2563EB`，`--dtf-notice-bg: rgba(248, 250, 253, 0.88)`

### 深色主题（原设计默认氛围，系统深色或 `?theme=dark`）
- `--dtf-menu-bg: rgba(36, 36, 40, 0.79)`，`--dtf-menu-border: rgba(255, 255, 255, 0.22)`，`--dtf-menu-highlight: rgba(255, 255, 255, 0.22)`
- `--dtf-menu-fg: #F3F6FA`，`--dtf-menu-muted: rgba(235, 240, 248, 0.62)`
- `--dtf-crumb-bg: rgba(255, 255, 255, 0.16)`，`--dtf-active-bg: #0A84FF`，`--dtf-active-fg: #FFFFFF`
- `--dtf-slot-bg: rgba(10, 132, 255, 0.16)`，`--dtf-slot-border: #0A84FF`
- `--dtf-bar-bg: rgba(18, 20, 26, 0.44)`，`--dtf-bar-fg: #F4F7FB`，`--dtf-bar-border: rgba(255, 255, 255, 0.10)`
- `--dtf-focus: #60A5FA`，`--dtf-notice-bg: rgba(28, 30, 36, 0.86)`

---

## 3. 超现实海湾剧场壁纸

全屏 `<img class="dtf-wallpaper">` 以 `object-fit: cover` 铺底（上方叠加极淡上下暗角 scrim 保证顶栏与白字对比度，深色主题微降亮度至 `0.92`，浅色主题微提亮度至 `1.04`，零空闲 `rAF`）：
- **画面风格**：16:9 中画幅电影胶片超现实宽屏摄影，雾蓝与暖桃金暮色天空下的平静深蓝海湾中央，一座孤零零的细长白色螺旋楼梯从水面笔直盘旋伸入薄雾，右侧凭空垂落一块迎风飘曳的巨型深红天鹅绒剧院帷幕，远景是低矮柔和的青灰海岬；中上部与左侧保持大面积克制低噪的雾蓝负空间，便于多层磨砂玻璃菜单清晰悬浮。

---

## 4. 精确桌面布局、原创图标与 4 级目录树（基准封面视口 `1024×640`，1.25× 输出 `1280×800`）

- **顶栏 `.dtf-menubar`**：`height: 30px; padding: 0 16px; backdrop-filter: blur(18px) saturate(145%);`
  - 左：菱形内联 SVG + `Desk`（`600`）+ 导航 `File` `Edit` `View` `Go`（`500`，`<760px` 隐藏导航文字）；
  - 右：`Reset` 轻描边按钮 + 时钟 `Mon 14 Dec  09:41`（`12px 500`，`tabular-nums`）。
- **右侧桌面图标列 `.dtf-rail`**：`position: absolute; top: 46px; right: 24px; width: 98px; gap: 15px;`
  - 5 个竖排桌面项（每项宽 `96px`，图形槽 `54×46px`，标签 `max-width: 94px; font: 500 11.5px/14px var(--dtf-font); color: #FFFFFF; text-shadow: 0 1px 3px rgba(0,0,0,0.72); text-align: center; word-break: break-word;` 完整折行显示、**禁止**单行省略号截断；打开文件夹时仅给 `.dtf-icon-graphic` 叠 `rgba(255,255,255,0.16)` 圆角高亮与 `scale(1.04)`，文件夹文字保持无蓝底白字；仅文件被选中时给标签加蓝底药丸）：
    1. 文件夹 **`Projects`**（双层渐变天蓝文件夹 SVG `#75D2FA → #2388D6`，夹白纸边与顶高光）
    2. 文件夹 **`Personal`**（同款文件夹 SVG，内含 `Travel`、`Tax 2026`、`Receipts`）
    3. 可拖拽文件 **`Snapshot-12-12.png`**（白底折角纸张 SVG，含蓝山峰小图框 + `PNG`）
    4. 可拖拽文件 **`Statement-Q4.pdf`**（白底折角纸张 SVG，含红色小块、三道文本线 + `PDF`）
    5. 可拖拽文件 **`Proposal-v3.pdf`**（同款 `PDF` 图标）
- **左下提示胶囊 `.dtf-hint-pill`**：`Drag a file onto Projects, or select a file and press Enter.`（归档后替换为含 `Undo` 按钮的状态胶囊 `.dtf-status-pill`）。
- **`Projects` 完整 4 级树**（子文件夹含 `16×14px` 迷你蓝文件夹 SVG 与右箭头 `›`，叶文件含 `13×16px` 迷你白纸 SVG 与右对齐日期）：
  - **Level 0（`Projects`，宽 `168px`）**：`Archive`、`Kestrel Audio`、`Bramble Press`、**`Ochre Kiln`**、`Tallow Foundry`、`Marrow Studio`
  - **Level 1（`Ochre Kiln`，宽 `156px`）**：`2025`、**`2026`**、`Brand kit`、`Field notes`、`Shoots`
  - **Level 2（`2026`，宽 `144px`）**：`Briefs`、`Contracts`、**`Statements`**、`Receipts`
  - **Level 3（`Statements`，宽 `238px` 叶文件列表）**：
    - `Statement-Nov.pdf` · `2 Dec`
    - `Statement-Oct.pdf` · `3 Nov`
    - `Statement-Sep.pdf` · `1 Oct`
    - `Statement-Aug.pdf` · `2 Sep`

---

## 5. 级联几何、拖拽物理与窄屏重排

- **面板样式 `.dtf-menu`**：`padding: 6px; border-radius: 12px; background: var(--dtf-menu-bg); backdrop-filter: blur(24px) saturate(155%); border: 1px solid var(--dtf-menu-border); box-shadow: var(--dtf-menu-shadow), inset 0 0.5px 0 var(--dtf-menu-highlight);`
- **行高与高亮层级**：每行 `.dtf-row` 高 `29px`、圆角 `7px`、`13px 400`。当打开至叶面板（`Statements`）时，父级祖先 `Ochre Kiln` 与 `2026` 显示半透明灰面包屑底 `--dtf-crumb-bg`，当前指向叶目录的 `Statements` 保持亮蓝药丸 `--dtf-active-bg`。
- **自右向左定位**：Level 0 右缘距 `Projects` 图标左缘 `12px`，顶缘与 `Projects` 齐平；后续每级紧贴上一级菜单左侧 `3px`，顶缘按 `prevTop + parentRowIndex * 29` 对齐父行并夹紧在视口上下安全区内；若总宽超限则均分叠边保证不溢出。
- **拖拽与落槽交互**：
  - 抓起文件拖拽超过 `5px`：原桌面图标降至 `opacity: 0.34`，浮层代理 `.dtf-drag-proxy` 随指针移动并按水平拖速由弹簧（`k = 260, c = 22`）驱动 `±5°` 微倾。
  - 进入桌面文件夹停留 `120ms` 展开 Level 0，同时拖拽代理平滑缩小为 `28×34px` 迷你文档徽章（隐藏名称药丸）；滑过子目录行即时展开下级（向左斜移往子菜单时提供 `160ms` 安全三角延迟防误收）。
  - 进入叶文件面板时顶部 `.dtf-slot` 由 `height: 0` 弹性展开至 `30px`（`border: 1.5px solid var(--dtf-slot-border); background: var(--dtf-slot-bg);`），下推既有 4 份文件。
  - 松手落入后顶部槽变为实心蓝条显示新文件名与 `Now`，停留 `620ms` 后由最左面板起按 `55ms` 错峰右折关闭，原文件移出桌面并显示可撤销提示（点击 `Undo` 或顶栏 `Reset` 完整还原）。
  - 支持键盘选中文件后按 `Enter` 打开级联，用 `↑ / ↓ / ← / → / Enter / Esc` 完成归档；窄屏（`@media (max-width: 760px)`）只显示当前最深一列并在顶部插入可点击路径面包屑，确保 `390×844` 零横向溢出；`prefers-reduced-motion: reduce` 移除过渡与弹簧倾角。

---

## 6. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?state=idle|cascade|dropped`：
  - `idle`：干净桌面就绪态；
  - `cascade`（主封面）：定格 `Projects → Ochre Kiln（灰） → 2026（灰） → Statements（蓝）` 四级左向级联，叶面板顶部张开 `30px` 蓝框落槽，桌面 `Statement-Q4.pdf` 呈 `0.34` 幽灵态；浮层代理 `.dtf-drag-proxy` 设 `data-mini="true"`、`data-show-cursor="true"`，以 `x = mr.left + mr.width * 0.56, y = mr.top + 30` 施加 `translate3d(x + 8px, y + 6px, 0) rotate(-2.2deg)`（其中 `28×34px` 迷你 `PDF` 图标在右下，而 `18×22px` 黑色白边指针箭头相对代理自身定位 `left: -9px; top: -11px` 恰好点在蓝框落槽内），静止零 `rAF`；
  - `dropped`：同级联但 `Statement-Q4.pdf` 已移出桌面，叶面板顶部显示实心蓝条 `Statement-Q4.pdf  Now`。
- **主封面参数**：`?state=cascade&theme=dark`，视口 **`1024×640`**（1.25× 输出 `1280×800`）。
