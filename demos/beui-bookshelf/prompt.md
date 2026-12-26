# 3D 透视工作室典藏书架（Bookshelf）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或音频 CDN），改写自 beUI Bookshelf（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/bookshelf`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- `Newsreader`：`wght@400;500`
- CSS 字体栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--font-serif: 'Newsreader', ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;`
- 内置隐藏字体预热节点（覆盖 `Inter 400/500` 与 `Newsreader 400/500`）并调用 `document.fonts.load` 预热。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.bkf-` 前缀，并含 `[hidden] { display: none !important; }`。

- **浅色**：`--bg: #fcfcfc`，`--fg: #171717`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`，`--muted-fg-60: rgba(107, 107, 107, 0.6)`，`--primary: #171717`，`--primary-fg: #fafafa`，`--focus-solid: #171717`，`--switch-thumb: #ffffff`
- **深色**：`--bg: #151515`，`--fg: #f2f2f2`，`--muted: #222222`，`--muted-fg: #949494`，`--muted-fg-60: rgba(148, 148, 148, 0.6)`，`--primary: #f5f5f5`，`--primary-fg: #151515`，`--focus-solid: #f2f2f2`，`--switch-thumb: #151515`

## 3. 10 本原创艺术典藏书目（成系列 2:3 超现实静物画册封面）

每本书含编号 `no`（`01`–`10`，封面顶眉显示 `EDITION 04`）、标题、作者、布面色、高对比文字色（深色布用 `#fafaf9`，浅色布 `#e3d7b8` / `#d9a93f` 用 `#1c1917`）、书脊宽度与全出血 `2:3` 纵向超现实静物摄影封面（统一 1970 年代美术馆画册静物风格：每本以与书脊呼应的哑光纯色纸为背景，中央单件反常识雕塑静物，上下留出干净空白托起标题与作者排印，无文字水印）：
1. `quiet-grids` (`01`) — `Quiet Grids` / `Signe Halvorsen` | `#5b6248` | `#fafaf9` | `38px` | 橄榄绿底，长出微缩石灰岩阶梯的苔藓粗陶茶壶
2. `light-and-stone` (`02`) — `Light & Stone` / `Piotr Kowalczyk` | `#2f3a4a` | `#fafaf9` | `34px` | 岩灰蓝底，裂开玄武岩巨石缝里发光的微型白瓷灯塔
3. `vermilion-press` (`03`) — `Vermilion Press` / `Haruka Mizuno` | `#b5452f` | `#fafaf9` | `28px` | 朱红陶底，枝梢开满做旧黄铜小喇叭的白色珊瑚
4. `form-in-motion` (`04`，默认展开) — `Form in Motion` / `Beatrice Morandi` | `#e3d7b8` | `#1c1917` | `52px` | 暖沙亚麻底，长颈轻柔打结环抱悬浮黄铜球摆的哑光白瓷天鹅胸像
5. `cobalt-atlas` (`05`) — `Cobalt Atlas` / `Dario Castiglioni` | `#1f4e79` | `#fafaf9` | `48px` | 钴蓝底，剖开螺室里飘满微缩白积云的珍珠鹦鹉螺
6. `shadow-studies` (`06`) — `Shadow Studies` / `Chidinma Eze` | `#3b3b3b` | `#fafaf9` | `36px` | 深炭灰底，流淌银白细羽的手工玻璃沙漏
7. `brass-and-type` (`07`) — `Brass & Type` / `Kaspar Breitenbach` | `#d9a93f` | `#1c1917` | `30px` | 暖赭黄底，直立平衡在古铁钥匙尖上的蜂蜡哥特尖塔
8. `botanical-index` (`08`) — `Botanical Index` / `Mireille Delacroix` | `#3f6b4f` | `#fafaf9` | `42px` | 森林绿底，叶柄两侧长出透明吹制玻璃小提琴的蕨芽
9. `paper-mechanics` (`09`) — `Paper Mechanics` / `Yael Ben-David` | `#8a8174` | `#fafaf9` | `32px` | 暖灰褐底，栖息于黑鹅卵石上的灰纹大理石折纸鹤
10. `kiln-and-glaze` (`10`) — `Kiln & Glaze` / `Rohan Deshmukh` | `#7a3b2e` | `#fafaf9` | `46px` | 焦赤陶底，下身融化为褶皱沙带的素烧双耳陶瓶

## 4. 精确 3D 几何与页面布局

- **居中舞台 `.bkf-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **外框 `.bkf-shell`**：`width: 100%; max-width: 780px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 12px;`
- **书架视口 `.bkf-frame`**：`position: relative; width: 100%; height: (300 + 64) * fit`（桌面 `364px`），`clip-path: inset(0); touch-action: pan-y; user-select: none;`；当闭合宽 + 展开增量超出容器宽时挂 `mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent)`；`ResizeObserver` 计算 `fit = min(1, frameWidth / 413)`，窄屏 `390px` 自动等比缩放严格零溢出。
- **核心几何常量**：`HEIGHT = 300`、`COVER = 204`（`0.68 × 300`）、`GAP = 3`、`OPEN_GAP = 16`、`PERSPECTIVE = 1600`、`PULL_DEPTH = 40`、`HOVER_LIFT = 8`、`HOVER_DEPTH = 10`、`HOVER_TIP = 5`、`MAX_TILT = 6`、`SIDE_SHADE = 0.5`。
- **位置计算**：闭合排宽 `413px`，展开 `form-in-motion` 时相邻两侧改用 `16px` 间距、总宽 `591px`；原点 `.bkf-origin` 位于 `.bkf-frame` 几何中心（`top: 50%; left: 50%; margin-top: -150px;`），`<ul class="bkf-shelf">` 扁平挂载并设 `perspective: 1600px; perspective-origin: 0 50%;`。
- **每本书的三层 3D 节点**（`transform-style: preserve-3d`）：
  - `li`：水平位移 `x = rowX + slots[i] + pan`（`500ms EASE_OUT`，展开带 `80ms` 延迟）；按转角 `angle < -45°` 动态提升 `z-index`（展开 `3`，刚合上 `2`，其余 `1`）。
  - `.bkf-pull`（`transform-origin: 50% 100% 0`）：展开 `translateZ(40px)`（`420ms EASE_OUT`），合上带 `80ms` 延迟退回；细指针悬停闭合书脊时 `translateY(-8px) translateZ(10px) rotateX(-5deg)`。底部附柔光投影池 `.bkf-shadow`（`top: 288px; width: 204px; height: 28px; radial-gradient(closest-side, rgba(0,0,0,0.42), transparent); translateZ(-2px)`）。
  - `.bkf-tilt`（`transform-origin: 102px 50% 0`）：展开态鼠标移动由 `SPRING_MOUSE (k=200, d=15, m=0.3)` 倾转 `±6°`，离开归零停 `rAF`。
  - `.bkf-turn`（`transform-origin: ${thickness/2}px 50% -102px`）：`turn = (204 - thickness) / 2`，展开时 `translateX(turn) translateZ(turn) rotateY(-90deg)`（`500ms EASE_OUT`，展开延迟 `80ms`、合上 `0ms`）。
- **书脊 `.bkf-spine`**：`width: thickness; height: 300px; border-radius: 2px; padding: 12px 0; backface-visibility: hidden;`；含布面圆柱光影渐变 `linear-gradient(90deg, rgba(0,0,0,0.28), rgba(255,255,255,0.14) 28%, transparent 55%, rgba(0,0,0,0.22))`、上下 `8px` 处 `1px` `opacity: 0.3` 压痕线、竖排 `writing-mode: vertical-rl` 顶部作者名（`11px Inter uppercase tracking 0.14em opacity 0.75 max-height 30%`）与主标题（`14px Newsreader`）以及随转角变化的黑色面暗角层。
- **封面 `.bkf-cover`**：`width: 204px; height: 300px; border-radius: 2px 3px 3px 2px; padding: 20px; transform-origin: 0 50%; transform: translateX(${thickness}px) rotateY(90deg); backface-visibility: hidden;`；全出血底图 `<img class="bkf-cover-art">`（`object-fit: cover; object-position: center 54%`），上层叠左侧书槽折痕渐变、顶部眉标 `EDITION 04`（`9.5px uppercase tracking 0.16em opacity 0.62`）+ `20px Newsreader` 标题 + 底部 `11px Inter font-weight 500 uppercase tracking 0.14em opacity 0.82` 作者名。
- **底部提示与 `Sound` 开关**：
  - 提示文案：`"Click a book to pull it out. Arrow keys browse the shelf."`（`12px color: var(--muted-fg)`）。
  - `Switch` 开关（`role="switch"`, 默认 `aria-checked="true"`，轨道 `48×28px`，`20×20px` 圆形滑块由 `THUMB_SPRING (k=800, d=80, m=4)` 驱动，标签 `"Sound"` `14px`，整体 `scale(0.85)`）。

## 5. 交互、音效、键盘与静止零 `rAF`

- 点击任意书脊抽出/合上；超宽时支持水平拖拽（`DRAG_SLOP=6`, `FLING=0.22`, `RUBBER=0.3`）与触控板横滚；键盘 `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End` 漫游（若有书展开则顺次切书），`Escape` 合上。
- 开启 `Sound` 且用户手势后懒初始化 Web Audio，合成布面抽拉摩擦、纸板落面、木架归位与掠脊轻嗒声；`?static=1` 与 `prefers-reduced-motion: reduce` 静默且采用平面淡入降级、严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?book=<id|none>`（默认 `form-in-motion`）、`?sound=1|0`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&book=form-in-motion`，浅色模式。
