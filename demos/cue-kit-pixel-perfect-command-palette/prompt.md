# Prompt · 像素级浅色命令面板（Pixel-Perfect Command Palette）

> 技法出处：Cue Kit（`pixel-perfect-command-palette`，MIT）。复用重点：嵌套同心圆角壳体（外 22px / 内 16px，边距 11px）、实时快捷键键帽按压反馈、组合键与闭窗双字母序列监听、实时搜索高亮与 MRU 最近列表。

做一个单文件 HTML（零 JS 依赖，仅用 Google Fonts `<link>` 加载 `Inter` 400/500/600 并带 `display=swap`），实现 600px 宽的浅色 Spotlight 风格命令面板（支持系统暗色主题）：

## 1. 布局、壳体与精确尺寸
- 字体加载与行高：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">`，`font-family: Inter, system-ui, sans-serif; line-height: 1.5`。
- 背景：浅色模式用柔和蓝灰渐变底（`radial-gradient(70% 60% at 85% 8%, #d6e5f0 0%, transparent 70%), radial-gradient(60% 55% at 8% 95%, #dbe7ef 0%, transparent 70%), #e7edf2`）；页面顶部留白 `max(70px, 16vh)` 居中锚定顶部，结果变少时不上下跳动；**矮视口适配（`@media (max-height: 450px)`）**：顶部留白缩至 `14px`，列表 `max-height: 268px; padding-top: 10px`，非首组 `margin-top: 10px`，保证 640×400 预览框内完整露出底栏；系统暗色（`prefers-color-scheme: dark`）自动切到深色面板配色。
- **外层浅灰壳体 `.cmd`**：`width: min(600px, 100%)`，内边距 `11px`，圆角 `22px`，背景 `#f3f3f3`，描边与投影 `0 0 0 1px #dfe3e7, 0 1px 2px rgba(20,40,60,.06), 0 30px 70px -28px rgba(25,55,85,.38)`；关闭态 `opacity: 0; transform: translateY(6px) scale(.97); pointer-events: none`，过渡 `opacity .18s, transform .22s cubic-bezier(.2,.9,.3,1.1)`。
- **内层白卡 `.card`**：圆角 `16px`（同心内角），背景 `#fdfdfd`，`padding: 10px 0 8px`，投影 `0 1px 2px rgba(0,0,0,.04)`。
- **搜索栏 `.search`**：高 `36px`，左右外边距 `10px`，内边距 `0 12px`，圆角 `9px`，背景 `#f2f2f2`；内含 16px 放大镜 SVG + 13.5px 输入框（占位 `Search commands, people or files…`）+ 20×20 清空按钮 `×`（仅在有输入时显示）。
- **列表区 `.list`**：`max-height: 330px; overflow: auto; padding-top: 14px`。
  - 分组标题 `.sec`：12px 图标 + 11px 灰色标签（`#737373`），内边距 `0 15px 6px`，非首组 `margin-top: 18px`：
    - `Jump back in`（历史图标）：最近使用的最多 4 条命令（默认 `board / archive / invite / ideas`）
    - `Shortcuts`（闪电图标）：其余命令，保证 7 条命令始终全在
    - `Files`（文件夹图标）：仅在搜索词非空时显示，右侧带灰色元信息（11.5px）
  - 列表项 `.item`：高 `29px`，上下 `margin: 2px 0`，左右内边距 `0 15px 0 17px`，15px 线框图标 + 13.5px 标题（匹配片段用 `<mark>` 加粗 600 无底色）+ 右侧键帽组；选中行背景 `#f4f4f4`；执行时触发 `0.5s` 闪烁动画。
- **快捷键键帽 `.cap`**：`min-width: 18px; height: 18px; padding: 0 4px; border-radius: 4px; background: #fff`，内描边 `1px #d5d5d5` + 底部 `1px #e2e2e2` 立体边，字号 `9.5px`，间距 `3px`；按平台显示 `⌘`（Mac）或 `Ctrl`，Shift 显示向上空心箭头 SVG；按下 `.down` 下沉 `1px` 且底色变暗。
- **底栏 `.foot`**：左右分布，左侧 `↓` `↑`（19×19 白色键帽圆角 5px）+ `Move`，右侧 `↵` + `Open`（11px）；按对应方向键或回车时键帽同步下沉 `140ms`。
- **关闭态悬浮启动钮 `.launch`**：固定在顶部居中 `top: 22px`，高 `34px`，圆角 `10px`，文案 `Search or jump to…` + `⌘ K` 键帽，点击重新打开。
- **底部暗色 Toast `.toast`**：固定在底部 `bottom: 28px`，高 `38px`，圆角 `11px`，深灰底 `#1f1f1f` + 绿色对勾图标（`#7fd39b`）+ 执行命令名 + 灰色副标（如 `via shortcut`），停留 `2200ms`。

## 2. 数据与完整交互
- 7 条内置命令：`Start a blank board`（`⌘ B`）、`Browse the archive`（`⌘ I`）、`Share an invite link`（序列 `I M`）、`Ideas & feedback`（序列 `G S`）、`Go to overview`（`⌘ ⇧ D`）、`Workspace settings`（`⌘ ⇧ S`）、`Get support`（单键 `H`）。
- 6 条内置文件：`Q3 roadmap`、`Brand guidelines`、`Pricing page copy`、`Team offsite photos`、`Onboarding checklist`、`Launch week plan`。
- 搜索按标题与关键词大小写不敏感筛选，首处匹配加粗；无结果展示 `Nothing matches “<词>”. Try a different word, or press Esc to clear.`。
- `↑/↓` 循环移动并滚动入视口，鼠标移动同步高亮，`mousedown` 不抢输入框焦点；`Enter` 或点击执行并把命令置顶到 `Jump back in`（上限 4 条），延迟 `160ms`（快捷键 `240ms`）关闭并清空搜索。
- `Esc`：有搜索词时先清空搜索，已空时关闭面板（输入法组字时不响应）；`⌘/Ctrl+K` 随时开关；点击面板外关闭。
- 组合键（`⌘B / ⌘I / ⌘⇧D / ⌘⇧S`）开闭皆生效且点亮对应键帽；关闭态下支持 `900ms` 窗口内的字母序列快捷键（`g s`、`i m`、`h`），聚焦输入框时不误触。
- 支持 URL 参数：`?q=road` 直接填入搜索词展示 Files 过滤与高亮，`?state=closed` 展示关闭态悬浮启动钮。
- `@media (prefers-reduced-motion: reduce)` 禁用所有过渡与动画；390px 手机宽度自适应且零横向溢出。
