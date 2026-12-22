# Prompt · 物理倾斜与状态蜕变看板拖拽（Kanban Drag）

> 技法参考 Bencho Finds「Kanban Drag」（原设计 Akash，https://bencho.dev/finds/a1x45h-kanban-drag）：只借鉴「三列极简任务看板、跟手拖拽速度与抓点耦合弹簧倾斜、目标列高亮与内凹微斜纹占位槽、兄弟卡片 FLIP 让位、列计数竖向模糊滚轮、松手弹簧飞入槽位，以及拖入/拖出 Done 列时渐变封面自动去饱和与完成对勾弹入/弹出」的结构与物理时序；任务标题、分类、日期与渐变封面全部原创，代码自写，MIT。

做一个三列极简任务看板（`In Progress`、`Review`、`Done`），共 7 张圆角卡片（每列首张或里程碑卡配有柔和云雾 CSS 渐变封面与白色 `Milestone` 胶囊）。按住拖拽任意卡片时，卡片抬升放大 `1.035` 倍、投下深层浮起阴影，并根据水平拖速与抓点偏移以物理弹簧动态倾斜（最多 `±6°`）；目标列柔和变暗高亮并在落点处张开等高内凹 45° 微斜纹占位槽，兄弟卡片以 FLIP 丝滑让位，源列与目标列计数竖向模糊滚轮跳变；松手后卡片以弹簧飞回占位槽并摆正；落入 `Done` 列时渐变封面自动柔和去饱和、标题转柔和完成态并弹出右侧圆形对勾，拖离 `Done` 列则立刻恢复鲜活色彩。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文、完成态标题、次级标签与头像对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v` 驱动拖拽倾斜、缩放与回落飞行；完整键盘拖拽（`Tab` 聚焦卡片、`Space`/`Enter` 抓起或放下、方向键列内/跨列移动、`Escape` 取消复位），`:focus-visible` 显示 `2px solid var(--focus)` 外环，操作播报至 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下移除倾斜、缩放与 FLIP 滑移，保留清晰占位槽；窄屏 `≤ 760px` 转为单列纵向堆叠零横向滚动。

## 结构、尺寸与原创内容
- 舞台：`min-height: 100svh; display: flex; justify-content: center; align-items: stretch; padding: 20px 24px; background: var(--bg);`。
- **三列看板 `.board`**：`width: min(976px, 100%); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: stretch;`。列外包 `.col-cell`（列间以 `1px solid var(--col-divider)` 细竖线分隔），内层 `.col`（`padding: 12px 14px 20px; border-radius: 12px; transition: background-color 180ms ease;`），拖拽悬停列加 `.is-over` 柔和底色高亮。
- **列头 `.col-header`**（`display: flex; align-items: center; gap: 8px; padding: 4px 4px 14px;`）：
  - `16×16` 自绘状态图标 + 列名（`13.5px` 600）+ 竖向滚轮计数 `.col-count`（`13px` 500 `tabular-nums`，`height: 18px; overflow: hidden;`）：
    1. `In Progress`：天蓝半环填充图标（`#3b82f6` / 深色 `#60a5fa`）
    2. `Review`：中性灰实心圆内双循环箭头图标（`#717682` / 深色 `#969aa6`）
    3. `Done`：翠绿实心圆白对勾图标（`#22a559` / 深色 `#34d374`）
- **卡片列表 `.card-list`**：`display: flex; flex-direction: column; gap: 10px;`。
- **7 张原创卡片**：
  - `In Progress`（2 张）：
    1. `Refine onboarding tour`（带晴空暖阳渐变封面 `sky-amber` + `Milestone` 胶囊）· `UI` · `Nov 2` · `AK`
    2. `Cache edge thumbnails` · `Infra` · `Oct 31` · `MR`
  - `Review`（2 张）：
    3. `Polish invite copy` · `Content` · `Nov 1` · `LT`
    4. `Verify webhook tokens`（带薰衣草紫粉渐变封面 `lilac-blush` + `Milestone` 胶囊，封面拖拽主角）· `API` · `Nov 2` · `MR`
  - `Done`（3 张，默认带 `.is-done` 去饱和与完成对勾）：
    5. `Invoice page skeletons`（带清雾薄荷渐变封面 `sage-mist` + `Milestone` 胶囊）· `Design` · `Oct 29` · `JS`
    6. `Upgrade bundler core` · `Chore` · `Oct 28` · `AK`
    7. `Tune search weights` · `Feature` · `Oct 30` · `LT`
- **卡片视觉 `.card`**：
  - `background: var(--card-bg); border-radius: 14px; border: 1px solid var(--card-border); box-shadow: var(--card-shadow); overflow: hidden; cursor: grab; touch-action: none; user-select: none;`
  - **渐变封面 `.card-cover`**（高 `66px`，纯多层 CSS `radial-gradient` + `linear-gradient` 无外链图）：
    - `sky-amber`：天蓝 `#6db8f5`–`#8bc9f9` 叠加左下暖杏 `#f7d894` 与中段柔白雾光。
    - `lilac-blush`：薰衣草紫 `#b39cf8`–`#d8c8ff` 叠加中段柔白雾核 `#f7f4ff` 与底缘淡玫粉 `#eab0d9`。
    - `sage-mist`：雾灰绿 `#c2dcd3`–`#e6f0ec` 叠加柔暗雾绿 `#94b8ac`（在 `Done` 列下经 `filter: saturate(0.26) contrast(0.95)` 呈柔和淡灰绿）。
    - 左下白色胶囊 `.cover-badge`：`left: 12px; bottom: 10px; height: 22px; padding: 0 9px; border-radius: 999px; background: rgba(255, 255, 255, 0.92); color: #262930; font: 500 11px/22px Inter;` 文案 `Milestone`。
  - **卡片主体 `.card-body`**（`padding: 13px 15px 12px; gap: 12px;`）：
    - 顶行：标题（`14px/20px` 500，`letter-spacing: -0.01em`）+ 右侧 `17×17` 圆形完成对勾 `.done-badge`（仅 `.is-done` 态以 `scale(0 → 1)` 弹出）。
    - 底行（`12px/16px` `--ink-muted`）：左侧 `13×13` 自绘分类 SVG + 分类名；右侧 `tabular-nums` 日期 + `21×21` 圆形首字母头像（`9.5px` 600）。
- **内凹占位槽 `.drop-slot`**：等高匹配被拖卡片，`border-radius: 14px; border: 1px solid var(--slot-border); background-color: var(--slot-bg); background-image: repeating-linear-gradient(-45deg, transparent 0 7px, var(--slot-hatch) 7px 8px);`。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；悬停目标列 `#eaeae7`；列分隔线 `rgba(20, 21, 24, 0.08)`；焦点环 `#2231dd`。
  - 卡片 `#ffffff`，描边 `rgba(20, 21, 24, 0.08)`，静止影 `0 1px 2px rgba(0, 0, 0, 0.04), 0 2px 6px rgba(0, 0, 0, 0.03)`，拖拽影 `0 22px 44px rgba(15, 17, 24, 0.14), 0 6px 14px rgba(15, 17, 24, 0.07)`。
  - 主标题 `#17181c`；Done 标题 `#535661`；次字 `#636773`；Done 对勾圆底 `#4a4d57` 配白勾；头像 `#ececf0` 配 `#454852` 字；占位槽 `rgba(20, 21, 24, 0.035)` 底、`rgba(20, 21, 24, 0.11)` 边、`rgba(20, 21, 24, 0.028)` 斜纹。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；悬停目标列 `#18191e`；列分隔线 `rgba(255, 255, 255, 0.08)`；焦点环 `#8f98ff`。
  - 卡片 `#1b1c21`，描边 `rgba(255, 255, 255, 0.09)`，静止影 `0 1px 2px rgba(0, 0, 0, 0.35), 0 4px 10px rgba(0, 0, 0, 0.22)`，拖拽影 `0 26px 52px rgba(0, 0, 0, 0.58), 0 8px 18px rgba(0, 0, 0, 0.36)`。
  - 主标题 `#f3f4f6`；Done 标题 `#a2a6b2`；次字 `#969aa6`；Done 对勾圆底 `#555966` 配白勾；头像 `#2a2c34` 配 `#d0d3dc` 字；占位槽 `rgba(255, 255, 255, 0.035)` 底、`rgba(255, 255, 255, 0.12)` 边、`rgba(255, 255, 255, 0.03)` 斜纹；Done 封面滤镜 `saturate(0.3) brightness(0.84)`。

## 交互与动效时序
- **抓起与物理倾斜**：Pointer 移动超 `4px` 创建等尺寸 `position: fixed` 浮层克隆并在原位插入等高 `.drop-slot`；倾斜角 `target = clamp(smoothVx * 0.28 + grabBias * 1.4, -6, 6)`（弹簧 `k = 240, c = 22`），抬升缩放至 `1.035`（弹簧 `k = 360, c = 28`）。
- **兄弟 FLIP 与列计数滚轮**：每次 `.drop-slot` 换位前记录全部兄弟卡坐标，移动后施反向 `translate` 并于 `240ms cubic-bezier(0.22, 1, 0.36, 1)` 归零；跨列时列头计数以 `180ms` 竖向 `±7px` 模糊滚轮切换。
- **松手落槽与状态蜕变**：松手时 `x/y` 弹簧（`k = 440, c = 36`）飞向 `.drop-slot` 精确坐标并归零倾角与缩放；落入 `Done` 立刻切 `.is-done`（封面 `400ms` 去饱和、标题柔化、圆形对勾 `300ms` 弹入），拖出 `Done` 立刻还原鲜活态。

## 截图与 URL 参数
- 封面截图使用视口 `1024×640`（DPR 1.25 输出 `1280×800`）、`query: "?state=dragging"`：走真实拖拽渲染器定格 `Verify webhook tokens`（薰衣草紫粉封面保持鲜活色彩）浮起于 `Done` 列底部内凹斜纹占位槽左上方（相对槽位偏 `(-58px, +4px)`、微倾 `-3.2deg`、`scale(1.035)`、深层阴影），同时 `Review` 计数为 `1`、`Done` 列呈高亮底色且计数为 `4`。
- 另支持 `?state=idle`（默认静止三列 `2 / 2 / 3`）与 `?state=done`（`Verify webhook tokens` 已落入 `Done` 列底部，呈现去饱和封面与弹出完成对勾）。
