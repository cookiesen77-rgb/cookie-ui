# Prompt · 图标转文字老虎机导航（Icon-To-Label Slot Nav）

> 技法参考 Cue 组件 Icon-To-Label Slot Nav（https://www.cuedesign.space/?c=cue181）；代码自写、图标与文案自绘，MIT。

做一个单文件 HTML（零 JS 依赖、仅通过 Google Fonts `<link>` 加载 `Inter:wght@400;500;600&display=swap`、本地离线打开时自动回退系统无衬线字体），页面正中展示一组 4 格紧凑图标导航栏：

## 布局与尺寸
- 页面背景：浅色 `#f3f3f2`、深色 `#111112`（`prefers-color-scheme: dark`）；`min-height: 100dvh; display: grid; place-items: center; padding: 24px 16px`。
- 导航容器：`<nav aria-label="Primary navigation">`，横向 `display: flex; align-items: center; gap: 6px`。
- 4 个导航项（`<a>`，标签依次为 `INDEX`、`STUDIO`、`PROJECTS`、`CONNECT`）：
  - 静止尺寸：`96×96px`，圆角 `6px`，内层卡片背景浅色 `#2d2d2d` / 深色 `#262628`，`overflow: hidden`，居中放置 `32×32px` 白色线性 SVG 图标（线宽 `1.9`，自绘极简几何图标：命令键符号、分支折线、双向箭头、键帽矩阵）。
  - 展开宽度按文字长度定制：`INDEX` `178px`、`STUDIO` `190px`、`PROJECTS` `236px`、`CONNECT` `214px`。
  - 文字标签：`20px`、`font-weight: 600`、`letter-spacing: 1.4px`、全大写、白色 `#ffffff`、`white-space: nowrap`。
- 当前页角标点：第 1 项默认带 `aria-current="page"`，右上角（`top: -6px; right: -6px`）放一个 `26×26px` 圆形指示点，填充 `#2563eb`（深色 `#3b82f6`），边框 `4px solid #111111`（深色 `#111112`），`z-index: 2`。

## 交互与动效
- 悬停（`@media (hover: hover) and (pointer: fine)`）或键盘 `:focus-visible` 或 `data-expanded="true"` 时：
  - 该格宽度从 `72px` 平滑伸展至对应展开宽度，背景色变为 `#2563eb`（深色 `#3b82f6`）。
  - 图标纵向滚出：`translateY(0) → translateY(-40px)`，`opacity: 1 → 0`。
  - 文字标签像老虎机滚轮一样从下方滚入：`translateY(40px) → translateY(0)`，`opacity: 0 → 1`。
  - 当前页蓝点在悬停时淡出（`opacity: 0; transform: scale(0.7)`，`300ms ease`），避免与蓝底冲突。
- 核心过渡统一为 `700ms cubic-bezier(0.22, 1, 0.36, 1)`，分别列出 `width`、`background-color`、`transform`、`opacity`（不写 `transition: all`）。
- 按下反馈：`:active` 时 `transform: scale(0.96)`（`120ms`）。
- 点击任意项：阻止跳转，切换 `aria-current="page"` 到被点项（蓝点平滑切过去）；触屏下（`hover: none`）点击同步切换展开以显示标签。
- 支持 URL 参数：`?hover=<0-3>` 强制展开指定项（供截图），`?active=<0-3>` 指定当前项。

## 响应式与可访问性
- 宽度 ≤ `460px`（含 390px 手机）：静止格缩为 `64×64px`，展开宽相应收紧至 `112–136px`，字号 `13px`，保证无横向滚动。
- 键盘 Tab 聚焦项显示 `2px solid #2563eb`、`outline-offset: 3px` 焦点环并自动展开显示文字。
- `prefers-reduced-motion: reduce`：去掉上下 `40px` 位移（`transform: none`），过渡缩短至 `150ms ease`，只保留颜色与透明度切换。
