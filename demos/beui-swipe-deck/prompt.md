# 弹性物理滑动卡片堆（Swipe Deck）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Swipe Deck（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/swipe-deck`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`/`600`）并调用 `document.fonts.load` 预热。
- 价格副标题开 `tabular-nums` 时在同一 CSS 规则块内写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.swd-` 前缀，并含 `[hidden] { display: none !important; }`。

- **浅色**：`--bg: #fcfcfc`，`--fg: #171717`，`--stamp-bg: rgba(252, 252, 252, 0.92)`，`--card: #f7f7f7`，`--muted-fg: #6b6b6b`，`--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`，`--focus-solid: #171717`，`--success: #059669`，`--danger: #e11d48`
- **深色**：`--bg: #151515`，`--fg: #f2f2f2`，`--stamp-bg: rgba(21, 21, 21, 0.92)`，`--card: #1c1c1c`，`--muted-fg: #949494`，`--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`，`--focus-solid: #f2f2f2`，`--success: #34d399`，`--danger: #fb7185`

## 3. 4 张超现实建筑旅居卡片（3:4 纵向原创胶片摄影，全出血 `object-fit: cover`）

整组统一为蓝调暮色中画幅 120mm 胶片超现实建筑摄影系列（沉静暮光、底部自然留出深暗水面或地面阴影以衬托白色卡底文字、无文字与水印）：

1. `tideglass-pavilion` — `Tideglass Pavilion` / `Bergen Coast · $180 night`：一只巨型半透明海玻璃瓶直立浮于午夜北欧峡湾镜面，瓶内坐落暖灯亮窗的小木屋，上方悬一弯新月。
2. `cloud-courtyard` — `Cloud Courtyard` / `Porto Hills · $145 night`：暮色中的珊瑚赤陶地中海石拱门洞，一团厚实洁白的积云如枕头般满溢倚靠在门廊之中。
3. `monolith-stairwell` — `Monolith Stairwell` / `Atacama Basin · $240 night`：一块浅色洞石立方体悬浮于深蓝暮色镜面盐湖之上，底部垂下一座纤细黄铜螺旋楼梯伸入水面。
4. `lantern-conservatory` — `Lantern Conservatory` / `Engadin Pass · $160 night`：一座精巧的高挑玻璃温室稳立在覆苔高山巨石之巅，内部盛满暖橙发光纸灯笼与银白桦枝。
- 每张卡底边叠加 `linear-gradient(to top, rgba(0,0,0,0.74), rgba(0,0,0,0.28) 58%, transparent)`（`padding: 40px 12px 12px; color: #ffffff;`），标题 `14px/19px font-weight: 600`、副标题 `12px/16px rgba(255,255,255,0.82)`。

## 4. 精确页面布局与几何

- **居中舞台 `.swd-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **牌堆外壳 `.swd-shell`**：`width: 100%; max-width: 240px; min-width: 0;`
- **堆叠容器 `.swd-stack-wrap`**：`padding-bottom: 24px;`；内部 `.swd-stack` 设 `position: relative; isolation: isolate; aspect-ratio: 3 / 4; width: 100%;`（尺寸 `240×320px`）。
- **空状态底卡 `.swd-empty`**：`position: absolute; inset: 0; display: grid; place-items: center; border-radius: 16px; border: 1px dashed var(--border-strong); padding: 24px; font-size: 14px; color: var(--muted-fg);`，文案 `"No more cards"`（有卡时隐去）。
- **可见堆叠 `visible = 3`**：
  - 外层卡槽 `.swd-slot`（`transform-origin: bottom center`）**只承载深度缩放与纵移**：`transform: translate3d(0, oy, 0) scale(sc)`，其中 `effective = max(0, depth - lean - catchUp)`，`sc = 1 - effective * 0.05`，`oy = effective * 12px`。
  - 内层卡片 `.swd-card`（默认 `transform-origin: center center`）**承载拖拽平移与倾角剪切**：`transform: translate3d(x, liftY, 0) rotate(rot) skewX(sk)`（切勿将 `rotate` 放在 `bottom center` 的 `.swd-slot` 上）。
- **卡片外框 `.swd-card`**：`border-radius: 16px; border: 1px solid var(--border); overflow: hidden; box-shadow: 0 10px 26px -8px rgba(0,0,0,0.12), 0 2px 6px -1px rgba(0,0,0,0.05);`
  - **印章**：
    - `LIKE`：左上 `top: 16px; left: 16px; transform: rotate(-12deg); border: 2px solid var(--success); color: var(--success); background: var(--stamp-bg); border-radius: 9999px; padding: 2px 10px; font-size: 12px; font-weight: 600; letter-spacing: 0.04em;`（`opacity` 线性映射 `x ∈ [27.5, 110]`）。
    - `PASS`：右上 `top: 16px; right: 16px; transform: rotate(12deg); border: 2px solid var(--danger); color: var(--danger);`（`opacity` 线性映射 `x ∈ [-110, -27.5]`）。
- **底部控制栏 `.swd-controls`**：`margin-top: 20px; display: flex; align-items: center; justify-content: center; gap: 12px;`
  - `Pass`（`48×48` 圆形，`20×20 X` SVG，悬停 `--danger`）、`Undo`（`36×36` 圆形，`16×16 RotateCcw` SVG，无历史时 `disabled opacity: 0.4`）、`Like`（`48×48` 圆形，`20×20 Heart` SVG，悬停 `--success`）；均含 `scale(0.92)` 按压反馈与下方悬停/聚焦 Tooltip。

## 5. 弹性弹簧物理、键盘与音效

- **拖拽物理**：按下记录上半/下半抓取位 `grab = +1 | -1`；垂直偏移经 `rubber(v) = sign(v) * 90 * (1 - 1 / (1 + |v| * 0.55 / 90))`；目标倾角 `clamp(x * 0.07 * grab, -20, 20)` 与速度水平剪切 `-clamp(vx / 1800, -1, 1) * 7 * grab` 均由欠阻尼 `WOBBLE (k=260, d=12, m=0.6)` 驱动；后排卡片随 `lean = min(1, |x| / 110)` 前倾。
- **松手与撤销**：`|dx| > 110` 或（`|vx| > 600` 且 `|dx| > 30`）沿方向以 `FLING (k=180, d=30, m=0.6)` 飞出并在 `300ms` 后半段淡出，后排经 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 补位；未达阈值则由 `SPRING_BACK (k=320, d=16, m=0.8)` 带轻过冲弹回；Undo 从离开侧 `±1.4 * width` 以 `SPRING_BACK` 飞回。
- **键盘与音效**：支持 `ArrowLeft`（Pass）、`ArrowRight`（Like）、`Backspace`/`z`（Undo）；交互后懒初始化 Web Audio 合成轻风挥动声与回弹声；静止、`?static=1`、弹簧收敛后与减少动态严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?swiped=0..4`（默认 `0`）、`?peek=<px>`（静态倾斜位移预览，如 `?peek=72` 对应顶卡 `x=72px, rotate=5.04°`、`LIKE` 印章 `opacity=0.54`、`lean=0.655` 且严格 `0` `rAF`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&peek=72`，浅色模式。
