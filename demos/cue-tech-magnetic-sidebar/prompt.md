# Prompt

> 技法参考 Cue 组件 Magnetic Sidebar Admin Shell（https://www.cuedesign.space/?c=cue398），本文按公开预览实测数值重写，代码全部自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外部图片/图标）：一个精致的深色后台管理壳，核心技法为**左侧导航栏磁吸高亮胶囊（Magnetic Highlight Pill）**——单枚圆角深灰高亮胶囊位于导航按钮底层，在指针滑过侧栏各导航项或折叠子项时，以欠阻尼弹簧物理（`stiffness = 620, damping = 25`，略带过冲与平滑回弹）实时追踪目标项的位置与高度并叠加轻微横向指针磁吸，指针离开侧栏后自动弹回当前激活项。配套可切换工作区下拉菜单、快捷键 `/` 原位搜索过滤、3 组带彩色文件夹图标的手风琴子菜单、底部可关闭团队邀请卡，以及右侧带 3+1 便当盒空态骨架预览的主视图区。支持键盘导航、窄屏抽屉、深浅主题与 `prefers-reduced-motion: reduce` 降级。

## 字体与颜色

- `<head>` 通过 Google Fonts `<link>`（含 `preconnect`、`display=swap`）加载 `Inter:wght@400;500`；字体栈 `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- **默认标志性深色管理壳（对齐实测，浅色系统偏好下亦默认呈现此深色壳）**：
  - 舞台背景 `#232323`（在 `@media (prefers-color-scheme: dark)` 下压暗为 `#141416`；支持 `?theme=light` 切换浅色壳）；
  - 应用外框背景 `#0b0b0c`，边框 `1px solid #1c1c1e`；
  - 侧栏右分割线 `1px solid #18181a`；组间横分割线 `#1f1f21`（高 `1px`）；
  - **磁吸高亮胶囊**：背景 `#151516`，边框 `1px solid #1b1b1d`，圆角 `10px`；
  - 工作区触发钮：背景 `#0f0f10`，边框 `1px solid #18181a`；工作区下拉菜单：背景 `#121213`，边框 `1px solid #222224`；
  - 底部邀请卡：背景 `#0f0f10`，边框 `1px solid #232325`；签名徽标框：背景 `#151516`，边框 `1px solid #3a3a3c`；
  - 右侧卡片：竖向微渐变 `linear-gradient(#19191b, #151517)`；空态骨架盒 `#1d1d20`、骨架顶栏 `#242427`、骨架头像/条/描边 `#2c2c30`；
  - 文字阶梯：主文字 `#ededeb`、文件夹标题 `#e6e6e2`、菜单项 `#c8c8c4`、导航次文字 `#9a9a96`、说明与子项 `#8a8a86`、键帽字 `#7d7d78`（键帽底 `#1c1c1e`）、折叠三角 `#6d6d69`；
  - 彩色文件夹图标：蓝 `#1f5fe0`、灰 `#77777a`、金黄 `#e3b417`；
  - 实心主按钮：底部邀请钮 `#ececea`（黑字 `#111111`），主区空态钮 `#f2f2ee`（黑字 `#111111`）；
  - `:focus-visible`：`2px solid #ededeb; outline-offset: 2px;`。

## 整体布局与精确几何（1280×800、1440×900 与 390×844）

- **舞台容器**：`width: 100%; height: 100dvh; padding: 28px; background: var(--stage-bg); overflow: hidden;`
- **应用主壳**（`width: 100%; height: 100%; display: grid; grid-template-columns: 248px minmax(0, 1fr); border-radius: 20px; border: 1px solid #1c1c1e; background: #0b0b0c; overflow: hidden;`）：
  - 在 `<= 760px` 窄屏下切换为单列 `grid-template-columns: 1fr;`，侧栏默认隐藏（`display: none`），点击面包屑左侧图标按钮滑出移动抽屉。
- **左侧栏 `<aside>`**（宽 `248px`，`position: relative; display: flex; flex-direction: column; padding: 10px; border-right: 1px solid #18181a; overflow: hidden;`）：
  - **磁吸高亮胶囊**：`position: absolute; top: 0; left: 0; z-index: 0; width: calc(100% - 20px); border-radius: 10px; border: 1px solid #1b1b1d; background: #151516; pointer-events: none;`，默认静止定位在激活项 `People` 后方（`translate3d(10px, offsetTop, 0)`，高度匹配目标按钮 `31px`）。
  - **工作区切换器**（`z-index: 4`）：高 `42px`，`padding: 6px 10px 6px 6px; gap: 10px; border-radius: 12px;`；左侧 `28×28px` 圆角 `8px` 新月图标（深底 `#151516` + CSS 径向渐变弯月 `#e6e6e4`）、文字 `Northstar`（`15px / 400`）、右侧 `16×16` 上下双箭头 SVG。点击展开下拉菜单（选项 `Northstar`、`Northstar Labs`、`Personal`，选中项右侧 `6×6` 实心圆点）。
  - **三组导航**（每组 `padding: 7px 0 6px`，组间 `1px` 分隔线 `margin: 2px 0`；单行导航按钮 `position: relative; z-index: 1; height: 31px; padding: 7px 10px; gap: 11px; font-size: 14px; border-radius: 10px; color: #9a9a96;`，激活/悬停切 `#ededeb`，左侧 `17×17px` 细线 SVG 图标）：
    1. **组 1**：`Search`（高 `36px`，右侧 `22×22px` `/` 键帽，点击或按 `/` 原位切为输入框实时过滤侧栏项）、`Activity`、`Inbox`。
    2. **组 2**：`Overview`、**`People`**（默认选中）、`Orders`、`Catalog`、`Billing`、`Settings`。
    3. **组 3（折叠文件夹 + 动作）**：3 枚彩色 CSS 文件夹行（`15×11px` 矩形加顶部 `7×3px` 折耳，文字 `#e6e6e2`，右侧 `9px` 倒三角 `▼` 展开旋转 `180deg`）——`Help desk`（蓝，子项 `Open queue` / `Priority`）、`Editorial`（灰，子项 `Articles` / `Assets`）、`Treasury`（金黄，子项 `Settlements` / `Credits`），子项容器用 `grid-template-rows: 0fr → 1fr`（`0.35s cubic-bezier(0.2, 0.9, 0.25, 1)`）展开，子项高 `28px`、`padding: 6px 10px 6px 38px`、`13px`；末尾 `New space`（加号方框图标）。
  - **底部邀请卡**（`margin-top: auto; padding: 14px; border-radius: 14px; border: 1px solid #232325; background: #0f0f10;`）：
    - 右上 `×` 关闭钮（`17px`）；顶部 `42×42px` 圆角 `10px` 签名框（内嵌 `28×21` 白色手写折线 SVG，下距 `18px`）；
    - 标题 `Add collaborators`（`15px / 500`）；两行说明 `Give teammates their own login. Scoped access per role.`（`13px / 18.85px`，`#8a8a86`）；
    - 底部全宽胶囊按钮 `Send invites`（`height: 37px; margin-top: 16px; border-radius: 999px; background: #ececea; color: #111111; font-size: 14px; font-weight: 500;`）。
- **右侧主视图 `<main>`**（`padding: 18px 22px 22px; display: flex; flex-direction: column; min-width: 0;`）：
  - 面包屑：`18×18` 四格方块图标 + 当前页名 `People`（`15px`，`#9a9a96`，`gap: 10px`）；
  - 页面大标题 `<h1>`：`People`（`22px / 400`，`letter-spacing: -0.3px`，`margin: 26px 0 18px`）；
  - 便当盒网格（`flex: 1; display: grid; gap: 12px;`）：
    - 默认 `People`（及 `Billing`）：3 列顶排占位卡 + 通栏底部空态卡（`grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: 0.2941fr 1fr;`），每张卡圆角 `16px`、`linear-gradient(#19191b, #151517)`；`Orders` 为 4 列顶排 + 空态卡，`Overview` 为 7 卡，`Catalog` 单通栏空态卡，`Activity`/`Inbox`/`Settings` 各有对应网格布局；
    - **底部空态卡内容居中**：
      - 顶部 `330×186px`（窄屏自适应）深灰骨架预览盒（`padding: 10px; border-radius: 16px; background: #1d1d20;`），顶部叠加底部渐隐遮罩 `mask-image: linear-gradient(to bottom, #000 48%, rgba(0,0,0,0.45) 76%, transparent 100%)`；内含 `28px` 顶栏（`#242427`，圆点 + 两段横条）与 3 条 `44px` 行骨架（`26×26` 圆头像 + `6px` 横条 + 右侧 `58×20px` 描边胶囊）；
      - 标题 `No people yet`（`17px / 500`，`letter-spacing: -0.2px`，`margin-top: 14px`）；
      - 说明 `Invite colleagues to your space and they will appear here.`（`13.5px / 20.25px`，`#8a8a86`，`max-width: 290px; margin-top: 7px`）；
      - 实心白胶囊按钮 `+ Add member`（`margin-top: 20px; height: 35px; padding: 9px 18px 9px 14px; gap: 8px; border-radius: 999px; background: #f2f2ee; color: #111111; font-size: 14px; font-weight: 500;`），点击短暂反馈 `✓ Done`。

## 磁吸交互、键盘与 URL 参数

- **磁吸弹簧**：rAF 驱动弹簧（`stiffness = 620, damping = 25`）对胶囊的 `x`、`y`、`h` 积分；悬停任意导航项或子项时滑向其 `offsetTop`/`offsetHeight` 并随鼠标横向微牵引 `±2px`，离开侧栏回弹至选中项。
- **键盘与降级**：`/` 激活搜索，`Esc` 关闭搜索/菜单/抽屉，`ArrowUp`/`ArrowDown` 游走侧栏项并同步磁吸胶囊；`prefers-reduced-motion: reduce` 取消弹簧过冲与切页位移动画。
- **URL 定格与截图**：支持 `?page=overview|people|orders|catalog|billing|settings|activity|inbox`、`?folder=help|editorial|treasury`、`?ws=open`、`?theme=dark|light`、`?static=1`。`preview.png` 使用 `1280×800` 视口 + `?page=people&static=1`。

English summary: a single-file HTML (`lang="en"`, Inter 400/500 via Google Fonts, zero external deps/images) dark admin shell (`#0b0b0c` rounded `20px` frame inside `28px` `#232323` stage; `#141416` under dark scheme, optional `?theme=light`) featuring a **248px magnetic sidebar**. A single absolute highlight pill (`#151516`, `1px solid #1b1b1d`, `border-radius: 10px`) tracks hovered or focused nav/sub-items with underdamped spring physics (`stiffness = 620, damping = 25`) plus subtle `±2px` horizontal pointer pull, springing back to the active item (`People`) on pointer leave. Includes a `Northstar` workspace switcher with crescent emblem, inline `/` search filter, 3 nav groups, 3 color-coded collapsible folders (`Help desk`, `Editorial`, `Treasury`) using CSS Grid `0fr→1fr` disclosure, and a dismissible bottom `Add collaborators` card (`42×42` signature box + `Send invites` pill). Main panel (`padding: 18px 22px 22px`) renders breadcrumb, `22px` H1, and a bento grid (`3` top cards `0.2941fr` + spanning bottom empty-state card `1fr` with bottom-masked `330×186` 3-row skeleton preview, `No people yet`, and `+ Add member` pill). Below `760px` sidebar hides into a breadcrumb-triggered drawer. Capture at `1280×800` with `?page=people&static=1`.
