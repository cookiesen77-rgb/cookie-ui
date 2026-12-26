# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：beUI `Flight Seat Map`（MIT License，Copyright (c) 2026 Saurabh Chauhan）的 42° 倾斜 3D 客舱透视选座图：立起式 SVG 椅背与后仰点亮屏幕、多乘客切换与头像弹起、已占座位发色头像、漫游焦点网格与实时费用汇总。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外零外部 CDN、零图片外链、零构建），实现一个响应式 **3D 透视航班选座图（Flight Seat Map）**。文件顶部保留 MIT 改写注释（署名 Copyright (c) 2026 Saurabh Chauhan）。

## 字体加载与门禁
- 通过 Google Fonts 显式加载标准 `Inter`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- 字体栈统一 `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif`（禁止声明带 `Variable` 后缀的字体名）。

## 色彩与主题 Token（浅 / 深双主题）
跟随 `@media (prefers-color-scheme: dark)`，同时支持 URL 参数 `?theme=light` / `?theme=dark` 写入 `html[data-theme]` 强制切换：
- **浅色**：
  - `--bg: oklch(99% 0 0)`、`--fg: oklch(15% 0 0)`、`--card: oklch(97% 0 0)`、`--muted: var(--card)`、`--muted-fg: oklch(50% 0 0)`
  - `--border: oklch(15% 0 0 / 0.08)`、`--border-strong: oklch(15% 0 0 / 0.14)`
  - `--primary: #171717`、`--primary-fg: #fafafa`、`--success: oklch(70% 0.18 155)`、`--warning: oklch(78% 0.18 75)`
- **深色**：
  - `--bg: #151515`、`--fg: oklch(96% 0 0)`、`--card: #1c1c1c`、`--muted: var(--card)`、`--muted-fg: oklch(62% 0 0)`
  - `--border: rgb(255 255 255 / 0.07)`、`--border-strong: rgb(255 255 255 / 0.14)`
  - `--primary: #f5f5f5`、`--primary-fg: #151515`、`--success` 与 `--warning` 同上
- **机身与座椅织物色（基于 `color-mix(in oklab, ...)` 推导，双主题自洽）**：
  - `--hull: color-mix(in oklab, var(--fg) 5%, var(--bg))`
  - `--floor: color-mix(in oklab, var(--fg) 9%, var(--bg))`
  - `--fabric-standard: color-mix(in oklab, var(--fg) 22%, var(--bg))`
  - `--fabric-extra-legroom: color-mix(in oklab, var(--success) 55%, var(--bg))`
  - `--fabric-premium: color-mix(in oklab, var(--warning) 62%, var(--bg))`
  - `--fabric-taken: color-mix(in oklab, var(--fg) 11%, var(--bg))`
  - `--fabric-picked: var(--primary)`

## 页面布局与响应重排
- 页面居中容器：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 24px 20px; font-size: 14px;`。
- 组件根节点：`width: 100%; max-width: 896px;`。
- 桌面（`>= 768px`）：双栏网格 `grid-template-columns: minmax(0, 1fr) 272px; gap: 24px; align-items: start;`，左栏为 3D 客舱舞台 + 底部图例（`gap: 12px`），右栏为吸顶乘客汇总卡（`position: sticky; top: 16px;`）。
- 窄屏（`< 768px`）：单栏堆叠（`gap: 16px`），乘客汇总卡置于客舱上方（`order: -1`），3D 客舱按 `fit` 等比缩放适应容器宽度，保证 `390px` 视口下零横向滚动。

## 客舱数据与默认状态
- 列布局：`["A", "B", "C", "", "D", "E", "F"]`（空串为中走廊）。
- 分区（12 排）：
  - `1–2` 排：`premium`，`$89`
  - `3–4` 排：`extra-legroom`，`$39`
  - `5–12` 排：`standard`，`$0`（展示 `Included`）
- 紧急出口排：`[4]`。两个绿色发光条（`width: 6px; height: 44px; border-radius: 9999px; background: color-mix(in oklab, var(--success) 80%, transparent); box-shadow: 0 0 10px color-mix(in oklab, var(--success) 60%, transparent)`）**必须作为 `.cabin-row[data-row="4"]` 的子元素**定位：`position: absolute; top: 30px`（该排 `padding-top: 26px` 再加 `4px`），`left: -20px` 与 `right: -20px`——因为 `.cabin-grid` 嵌在 `.hull` 的 `padding: 68px 30px` 内，`-20px` 恰好把 6px 绿条落在 `.hull` 左右内边距区间中（距机身外框内缩 `10px`，紧贴 `4A` 左 / `4F` 右），切勿放到 `.hull` 外部。
- 已占座位（16 个）：`["1A", "2E", "3C", "4F", "5A", "5B", "6E", "7C", "7D", "8F", "9B", "10A", "10E", "11C", "12D", "12F"]`。
- 乘客列表（中性姓名）：
  - `p1`：`Sabine Lindner`（首字母 `SL`），默认座位 `"3B"`
  - `p2`：`Dario Ferretti`（首字母 `DF`），默认座位 `null`
- 当前激活乘客默认取首位未选座乘客（`p2`），若传入 `?active=p1` 或 `?active=p2` 则按参数激活；支持 `?seats=3B,4D` 覆写初始座位、`?settled` 跳过入场直接落地、`?tip=3B` 固定展示对应座位提示卡。

## 3D 客舱几何、DOM 层级与精确垂直间距
- `html, body`：`font-size: 14px; line-height: 1.4;`。
- 尺寸常量：`SEAT_W = 58`、`SEAT_D = 52`、`BACK_H = 46`、`PEEK = 19`、`HEAD = 25`、`AISLE_W = 42`、`PAD = 30`、`END = 110`、`PERSPECTIVE = 2400`、`TILT = 42`（度）。
- 精确 DOM 嵌套：`.stage` → `.plane`（内含 `.ground-shadow` 与 `.hull`）→ `.hull`（`padding: 68px 30px`）→ `.cabin-grid`（`position: relative; transform-style: preserve-3d;`）→ 依次包含 `.aisle-carpet`、`.header-row` 与 12 行 `.cabin-row`（所有行零 margin）。
- **列头 `.header-row`**：`display: flex; gap: 4px; padding-bottom: 4px;`；7 枚 `.col-header` 宽依次 `58 / 58 / 58 / 42 / 58 / 58 / 58`，`font-size: 11px; font-weight: 600; line-height: 1.4; color: var(--muted-fg); align-items: flex-end; justify-content: center;`（自然高约 `15.4px`，加 `padding-bottom: 4px` 共约 `19.4px`）。
- **12 排精确 `padding-top`**（每排 `.cabin-row` 为 `position: relative; display: flex; gap: 4px; transform-style: preserve-3d;`，每张座椅固定高 `52px`）：
  - 第 1 排（`premium`，非新分区首排）：`padding-top: 16px`
  - 第 2 排（`premium`）：`padding-top: 16px`
  - 第 3 排（`extra-legroom`，新分区首排 `+14`）：`padding-top: 40px`（`26 + 14`）
  - 第 4 排（`extra-legroom`，含出口绿条）：`padding-top: 26px`
  - 第 5 排（`standard`，新分区首排 `+14`）：`padding-top: 24px`（`10 + 14`）
  - 第 6–12 排（`standard`）：每排 `padding-top: 10px`
- **走廊地毯 `.aisle-carpet`**：**必须置于 `.cabin-grid` 内部**（不可放进 `.hull`），`position: absolute; top: 0; bottom: 0; left: 186px; width: 42px; background: var(--floor); pointer-events: none;`——这样地毯严格从列头顶对齐到第 12 排底，两端自然停在 `.hull` 的 `68px` 上下留白之内，不延伸至机头机尾弧边。行号 `1..12` 居中于 `42×52` 走廊格内（`11px / 600 / tabular-nums`）。
- 舞台投影高度动态计算（挂载与 `ResizeObserver` 更新）：
  - `fit = Math.min(1, (stage.clientWidth - 16) / hull.offsetWidth)`
  - `theta = TILT * Math.PI / 180`
  - `stageHeight = Math.ceil((plane.offsetHeight * fit * Math.cos(theta) * 2400) / (2400 + plane.offsetHeight * Math.sin(theta))) + 36`
- 舞台 `.stage`：`position: relative; width: 100%; perspective: 2400px; perspective-origin: 50% 100%; overflow-x: clip; height: <stageHeight>px;`。
- 机身平面 `.plane`：`position: absolute; bottom: 16px; left: 50%; transform-style: preserve-3d; transform-origin: 50% 100%; transform: translateX(-50%) scale(<fit>) rotateX(<tilt>deg);`。
- 底部机身地面影：`.ground-shadow`，`position: absolute; inset: 96px 24px; border-radius: 9999px; background: color-mix(in oklab, var(--fg) 15%, transparent); filter: blur(10px); transform: translateZ(-70px);`。
- 机身外壳 `.hull`：`position: relative; border: 1px solid color-mix(in oklab, var(--fg) 20%, transparent); border-radius: 50% / 110px; padding: 68px 30px; background: var(--hull); transform-style: preserve-3d;`。

## 3D 座椅结构（每张 `58×52` 按钮）
每个 `.seat-btn` 均按当前状态设置 CSS 变量 `--seat-fabric`（`taken → var(--fabric-taken)`、`mine → var(--fabric-picked)` 即 `var(--primary)`、其余按分区取 `--fabric-premium` / `--fabric-extra-legroom` / `--fabric-standard`），包含 5 层 3D 部件：
1. **地面柔影**：`inset: 6px 2px -3px 2px; border-radius: 10px; background: rgb(0 0 0 / 0.30); filter: blur(3px);`。
2. **坐垫**：`inset: 3px 5px 2px 5px; border-radius: 10px;` 纵向织物渐变（`color-mix(in oklab, var(--seat-fabric) 78%, white)` → `var(--seat-fabric) 60%` → `color-mix(in oklab, var(--seat-fabric) 82%, black)`），顶边 1px 40% 白高光线、38% 处 1px 15% 黑缝线。
3. **落座涟漪环**：选定新座时触发 `border: 2px solid var(--primary)` 环从 `scale(0.7) opacity(0.9)` 扩散至 `scale(1.9) opacity(0)`（`700ms cubic-bezier(0.16, 1, 0.3, 1)`）。
4. **左右扶手**：宽 `6px`、`top: 6px; bottom: 1px; border-radius: 9999px; transform: translateZ(10px);` 渐变软垫 + 顶部 `9px` 深色前端帽（`rgb(0 0 0 / 0.35)`）。
5. **立起椅背容器 `.seat-back-pivot`**：`left: 1px; right: 1px; bottom: 0; height: 65px`（`46 + 19`），`transform-origin: 50% 100%;`：
   - 常规/已占/其他乘客座立起至 `rotateX(-90deg)`；**当前激活乘客自己的座位（`mine`）额外后仰至 `rotateX(-102deg)`** 并给 `.seat-back-shell` 附外光晕 `0 0 20px color-mix(in oklab, var(--primary) 50%, transparent)`。
   - **已占座位路人头像（确定性哈希）**：对座位 ID 执行 `h = 0; for (c of id) h = (h * 31 + c.charCodeAt(0)) | 0; seed = Math.abs(h);`，取发色 `HAIR[seed % 6]`（`#2f2a26` / `#5b4030` / `#a7804f` / `#8f8f8f` / `#1f1f1f` / `#6e3b2a`）与肤色 `SKIN[(seed >> 3) % 5]`（`#e3b48f` / `#c68d64` / `#8d5a3b` / `#f0c9a8` / `#5f3a26`），绘制 `31×25` 居中容器含左右 `7×7` 圆耳（`top: 44%`）与 `25×25` 径向渐变头顶（`radial-gradient(circle at 50% 28%, color-mix(in oklab, hair 72%, white), hair 62%, color-mix(in oklab, hair 80%, black))`，`border-radius: 46% 46% 42% 42%`）。
   - **已选乘客首字母头像**：`25×25` 圆形（`9px / 700`），入座时从椅背后 `translateY(29px) → 0` 弹起：`mine` 态为 `background: var(--bg); color: var(--primary); box-shadow: 0 0 0 2px var(--primary);`，`other` 态为 `background: var(--primary); color: var(--primary-fg);`。
   - **椅背内联 SVG（`56×46`，`viewBox="0 0 56 46"`，切勿对 `mine` 态铺纯黑实色，须统一走 `--seat-fabric` 多层渐变与塑壳混色）**：
     - 织物外轮廓 `M3.5 46 L2 13 C2 4.5 7.5 1 15 1 L41 1 C48.5 1 54 4.5 54 13 L52.5 46 Z`，填充纵向渐变（`0%`: `color-mix(in oklab, var(--seat-fabric) 75%, white)`、`30%`: `var(--seat-fabric)`、`100%`: `color-mix(in oklab, var(--seat-fabric) 62%, black)`）叠加横向侧影（`0%` 黑 0.3 → `14%–86%` 透明 → `100%` 黑 0.3）与顶沿白高光线（`white 0.4`）。
     - 折耳头枕 `M9 4.5 C9 2.8 10.5 2 13 2 L43 2 C45.5 2 47 2.8 47 4.5 L47 9.5 C47 11.5 45.5 12 43.5 11.5 L40 10.5 L16 10.5 L12.5 11.5 C10.5 12 9 11.5 9 9.5 Z`（`fill: color-mix(in oklab, var(--seat-fabric) 88%, white)`、`stroke: rgb(0 0 0 / 0.18)` `0.75px`）及白色头枕巾 `rect(17, 3.4, 22, 6, rx=2)`（`premium` 透明 `0.92`，其余 `0.55`）。
     - 下部模压塑壳背板 `M6 46 L5 18 C5 14.5 7.5 13 11 13 L45 13 C48.5 13 51 14.5 51 18 L50 46 Z`：设 `plastic = color-mix(in oklab, var(--seat-fabric) 38%, var(--bg))`，填充纵向渐变（`0%`: `color-mix(in oklab, plastic 86%, white)` → `100%`: `color-mix(in oklab, plastic 78%, black)`）叠加横向侧影与顶沿高光线（`white 0.3`）——因此 `mine` 态（`3B`）呈现高级深灰织物配浅灰模压塑壳，而非死黑纯色块。
     - 娱乐屏幕框 `rect(17.5, 16, 21, 13, rx=2.4, fill="#16181d")` + 内屏 `rect(19, 17.4, 18, 10.2, rx=1.4)`（`mine` 态填 `var(--primary)` 并叠顶 `4px` `white 0.25` 反光条，其余填 `#0a0c10` 配斜向 `white 0.09` 反光带）；下方 `rect(12, 31, 32, 8.5, rx=2)` 折叠小桌板、`rect(24.5, 30, 7, 2.6, rx=1)` 锁扣与底部双弧线置物袋。

## 图例、乘客汇总卡与悬浮提示
- **底部图例**：居中横排换行（`gap: 6px 12px; font-size: 12px; color: var(--muted-fg)`），依次列出 `Premium`、`Extra legroom`、`Standard`、`Selected`、`Taken` 5 枚 `12×12` `border-radius: 4px` 色块。
- **右侧乘客汇总卡**：`border-radius: 16px; border: 1px solid var(--border-strong); background: var(--bg); overflow: hidden;`：
  - 每位乘客一行高 `56px`（行间 `1px solid var(--border)`），激活行底色 `color-mix(in oklab, var(--primary) 6%, transparent)`：左侧 `28×28` 首字母圆标（激活态 `--primary` 反白，非激活 `--muted`）、中间姓名（`14px / 500`）与副文案（已选显示 `"Middle, Extra legroom"`，未选且激活显示 `"Pick a seat for Dario"`，否则 `"No seat yet"`）、右侧座位号（`14px / 600 / tabular-nums`）与价格（`12px / tabular-nums / --muted-fg`）及 `28×28` 圆形 `×` 清除按钮。
  - 底栏 `padding: 10px 12px; border-top: 1px solid var(--border);`，左侧 `Total`，右侧美元汇总（`600 / tabular-nums`，如 `$39`）。
- **悬浮/聚焦提示卡（`role="tooltip"`）**：锚定于座位上方 `14px`（带朝下小三角并自动视口防裁切），圆角 `12px`、发丝边 `--border-strong`、柔和影、内边距 `8px 12px`，首行左 `Seat 3B`（600）右价格/乘客名/`Taken`，次行 `Middle · Extra legroom`。

## 交互、入场动效与无障碍
- 点空闲座为当前激活乘客选座并自动切到下一位未选座乘客；再点自己当前座取消选座；点另一位乘客的座切换激活到该乘客；点已占座无变更并给轻微水平晃动反馈；点乘客行切换激活、点 `×` 清除座位。
- `role="grid"` 单 Tab 停靠点漫游键盘导航：支持 `ArrowLeft/Right/Up/Down`、`Home`、`End`、`Ctrl+Home/End`、`PageUp/PageDown`、`Enter/Space`，`aria-live="polite"` 播报变动，`:focus-visible` 在椅背显示 `2px --bg + 4px --primary` 双环清晰焦点框。
- 默认加载时客舱从 `62° → 42°` 弹簧缓降（`stiffness: 90, damping: 19, mass: 1`），同时椅背按行列交错（`col * 15ms + row * 45ms`）从平躺立起；`?settled` 或 `@media (prefers-reduced-motion: reduce)` 下直接呈现静止终态且移除位移动画。
