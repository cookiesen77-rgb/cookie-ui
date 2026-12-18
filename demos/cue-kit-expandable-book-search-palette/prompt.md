# Prompt · 可展开图书分类搜索栏（Expandable Book Search Palette）

> 技法出处：Cue Kit（`expandable-book-search-palette`，MIT）。复用重点：`grid-template-rows: 0fr → 1fr` 无高度硬编码手风琴展开、聚焦阴影加深、4→3→2 列响应网格与实时子串过滤。

做一个单文件 HTML（零 JS 依赖，仅用 Google Fonts `<link>` 加载 `Inter` 400/500/600 并带 `display=swap`），实现一个聚焦展开分类网格的图书搜索栏：

## 1. 布局、配色与精确尺寸
- 字体加载与行高：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">`，`font-family: Inter, system-ui, sans-serif; line-height: 1.5`（标题 `18px / 27px`，输入 `15px / 22.5px`，链接 `13px / 19.5px`）。
- 页面水平垂直居中（视口高 ≤ 450px 时顶部对齐 `padding-top: 16px`），浅色默认纯白 `#ffffff`（系统暗色 `prefers-color-scheme: dark` 下 `#121214`，卡片 `#1c1c1f`，链接青绿提亮为 `#4fd1c5`）。
- **外层容器 `.bsp-wrapper`**：宽 `700px`（`max-width: 100%`），竖排 `gap: 12px`，挂载入场 `0.5s cubic-bezier(0.16, 1, 0.3, 1)` 从 `scale(0.95); opacity: 0` 弹出。
- **顶部标题行**：左侧 `Search and browse books`（18px / 500 / `letter-spacing: -0.2px`），右侧保留一个淡青绿色胶囊，选中某分类后显示 `Genre: <名称>`。
- **搜索栏卡片 `.bsp-search`**：白底圆角 `12px`，内边距 `16px 20px`，`1px solid transparent` 边框，投影 `0 4px 20px rgba(0,0,0,0.05)`；`:focus-within` 经 `0.3s ease` 阴影加深为 `0 8px 30px rgba(0,0,0,0.08)` 且边框显出 `#e0e0e0`。内部左侧无框输入框（15px，占位 `Title / Author / ISBN`），右侧 20×20 灰色放大镜 SVG（`#a0a0a0`）。
- **手风琴展开面板 `.bsp-modal-wrap`**：
  - 使用 CSS Grid 技巧：`display: grid; grid-template-rows: 0fr; opacity: 0; pointer-events: none; transform: translateY(-10px)`。
  - 过渡：`grid-template-rows 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)`。
  - 展开态（`.expanded`）：`grid-template-rows: 1fr; opacity: 1; pointer-events: auto; transform: translateY(0)`。
  - 内层白卡 `.bsp-modal` 必须设置 `min-height: 0; overflow: hidden`，圆角 `12px`，投影 `0 10px 40px rgba(0,0,0,0.08)`；内容区 `padding: 24px; max-height: 400px; overflow-y: auto`，配 6px 细滚动条。
- **四列分类网格 `.bsp-grid`**：`grid-template-columns: repeat(4, 1fr); gap: 12px 16px`，共 30 个默认分类（按阅读顺序：`Art, Biography, Business, Children's, Christian, Classics, Comics, Cookbooks, Ebooks, Fantasy, Fiction, Graphic Novels, Historical Fiction, History, Horror, Memoir, Music, Mystery, Nonfiction, Poetry, Psychology, Romance, Science, Science Fiction, Self Help, Sports, Thriller, Travel, Young Adult, More genres`）。每项为可聚焦按钮，13px 青绿色 `#00635d`，悬停变深 `#004d48` 并加下划线。

## 2. 交互、响应式与降级
- 聚焦输入框展开网格；输入即按大小写不敏感子串过滤，无匹配时显示居中空态文案 `No genres found matching your search.`。
- 点击任意分类或在输入框按 `Enter` 选中首个匹配项：更新右上角 `Genre: ...` 状态胶囊、清空输入框并收起面板；按 `Esc` 先清空输入、再收起面板（输入法组字时不响应）；点击组件外收起。
- 支持 URL 参数 `?open` 或 `?state=expanded` 直接展开，`?q=sci` 直接带过滤词展开。
- 响应式：≤ 700px 切 3 列且宽度 `calc(100% - 32px)`；≤ 500px 切 2 列、标题 16px、搜索框内边距 `14px 16px`、每项垂直 padding 加大到 `6px 0` 方便触控。
- `@media (prefers-reduced-motion: reduce)` 关闭入场缩放与位移，展开过渡降级为 `opacity 0.2s ease`。
