# Prompt · 深色嵌套右展开上下文菜单（Nested Dark Context Menu）

> 技法出处：Cue Kit（`nested-dark-context-menu`，MIT）。复用重点：深色双层阴影卡片、悬停显现右箭头、以父项左中为原点的右侧飞出子菜单、视口贴边翻转、双行说明项与危险项分层。

做一个零依赖的单文件 HTML（无需外部字体或 JS 库，离线双击可打开），实现一个深色触发按钮与带右侧飞出子菜单的嵌套上下文菜单：

## 1. 页面布局与色彩 Token
- 系统字体栈：`-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif`。
- 页面默认浅色背景 `#ffffff`（系统暗色 `prefers-color-scheme: dark` 下 `#2C2C2E`），水平居中、顶部留白 `40px` 放置触发器。
- 菜单与触发器保持精致深色面板风格：
  - 面板底 `#1C1C1E`，极细描边 `1px solid rgba(255,255,255,0.08)`，双层阴影 `0 16px 48px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.2)`。
  - 主文字 `#F1F1F1`，副文字 `#8E8E93`，图标线框 `#A1A1A6`（16×16，`stroke-width: 1.5`，圆头圆角），危险项 `#FF453A`（文字与图标同色）。
  - 悬停/激活行底 `rgba(255,255,255,0.08)`，分隔线 `1px` 高 `rgba(255,255,255,0.06)`（上下 margin `6px`）。

## 2. 三层结构与精确尺寸
1. **触发按钮**：文案 `Click Me` + 18×18 右箭头 SVG（`stroke-width: 2`），内边距 `12px 20px`，圆角 `10px`，15px / 500，边框 `rgba(255,255,255,0.1)`；主菜单打开时箭头经 `0.2s ease` 旋转 `90deg` 朝下，按压 `scale(0.97)`。
2. **主菜单容器**：定位于 `top: calc(100% + 8px); left: 0`，宽 `288px`，圆角 `12px`，内边距 `8px`；隐藏态 `opacity: 0; visibility: hidden; transform: translateY(-8px)`，打开态经 `0.15s ease-out` 变为 `opacity: 1; transform: translateY(0)`。
   - 条目统一样式：全宽按钮，内边距 `8px 12px`，圆角 `8px`，14px / 500，左图标右边距 `12px`，悬停背景 `0.1s ease`。
   - 完整 12 项 + 4 条分隔线 + 底部按钮：
     - 组 1：`Rename`、`Copy Link`
     - 组 2：`Create New`（挂接子菜单）、`Color & Icon`、`Space Settings`、`Templates`（后四项右侧带 14×14 右箭头，静止 `opacity: 0`，悬停或 `.cmf-active` 显现 `opacity: 1`）
     - 组 3：`Add to Favorites`、`Hide Space`（双行复合项 `align-items: flex-start; padding: 8px 12px 10px 12px`，图标 `margin-top: 2px`，副文 12px / 400 / line-height 1.4：`You'll retain access to this Space, but it won't show in your sidebar`）
     - 组 4：`Duplicate`、`Archive`、`Delete`（危险红）
     - 底部全宽按钮：`Manage Permissions`（`padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.06)`，悬停 `rgba(255,255,255,0.1)`）。
3. **右侧飞出子菜单（`Create New`）**：宽 `234px`，`top: 0; left: calc(100% + 6px)`，`transform-origin: left center`，隐藏态 `translateX(-8px) scale(0.98); opacity: 0; visibility: hidden`，展开态经 `0.15s ease-out` 变为 `translateX(0) scale(1); opacity: 1`。包含三组共 8 项：`List / Doc / Form / Whiteboard` — `Folder / Sprint Folder` — `From Template / Import`（`Import` 带悬停显现右箭头）。封面视口 `800×500`（`@1.6x` 输出 `1280×800`）、`?submenu`，矮视口下略收紧行高保证全部条目与底部按钮完整入镜不裁切。

## 3. 交互、边界与可访问性
- 点击触发器切换主菜单（再点收起同时关子菜单）；点击 `Create New` 切换子菜单；点击任意叶子项或底部按钮在底部弹出轻量深色 Toast 反馈并关闭菜单（零死钮）；点击外部关闭全部层级。
- **贴边翻转与窄屏适配**：子菜单打开时检测右边缘是否溢出视口，溢出则翻转至左侧（`right: calc(100% + 4px)`，`transform-origin: right center`）；视口 ≤ 560px 时主菜单水平居中，子菜单内嵌展开在 `Create New` 下方，390px 手机端无裁切、无横向滚动。
- **键盘与焦点**：支持 `ArrowUp / ArrowDown` 循环移动，`ArrowRight` 在 `Create New` 上展开并聚焦子菜单首项，`ArrowLeft` 收回子菜单，`Escape` 逐级关闭（先关子菜单、再关主菜单并将焦点归还触发钮，忽略输入法组字）；所有按钮均有清晰 `:focus-visible` 蓝框。
- 支持 URL 参数：`?open` 直接打开主菜单，`?submenu` 直接同时打开主菜单与 `Create New` 子菜单。
- `@media (prefers-reduced-motion: reduce)` 下关闭位移与过渡，仅保留即时切换。
