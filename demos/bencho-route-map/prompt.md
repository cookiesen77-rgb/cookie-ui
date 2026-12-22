# 3D 城市建筑路线俯冲地图（Route Map）

暗夜建筑蓝图风格的全屏 3D 城市配送路线交互图（技法借鉴自 Bencho Finds · Route map，原设计 Adi）：纯原生 Canvas 2D 透视 3D 渲染管线构建 6×6 曼哈顿式立体退台摩天楼群与径向夜雾。悬停建筑亮起暖橙预览，点击后沿正交街道网格生成带 `90°` 二次贝塞尔圆角的发光橙色点阵路线，摄像机从高空等轴测俯瞰平滑俯冲切入街道峡谷追随骑手光球前行过弯，抵达目标脚下绽放双层同心橘红靶盘后优雅拉升回总览；支持滚轮连续擦洗俯冲进度、拖拽旋转视角与完整键盘控制。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts，禁止 Three.js 或外链图片），严格还原以下构图、色表、确定性 3D 城市几何、圆角街道寻路算法、相机参数与 URL 定格态。

---

## 1. 字体与合规约束

- `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap`
- 放置 `1px` 不可见字体预热节点（`opacity: 0.001`）覆盖 `Inter 400 / 500 / 600` 与 `JetBrains Mono 500`，并在脚本末尾通过 `document.fonts.load` 预热后重绘一帧。
- 字体栈严格限定：
  - `--rmap-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--rmap-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 所有类名用 `.rmap-*`，所有变量用 `--rmap-*`；非等宽 `tabular-nums` 必须附 `/* tnum-checked: 距离与剩余米数动态更新防抖 */`。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆盖 `data-theme`，并注册 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。
- 所有弹簧收敛（位置误差 `< 0.0008` 且速度 `< 0.003`）或 URL 定格态首帧绘制后立即停止 `requestAnimationFrame`（空闲态 0 空转）。

---

## 2. 双主题色表与 HUD 布局（封面视口 `640×400` @2× = `1280×800`）

### 深色主题（`data-theme="dark"` 或系统深色）
- CSS：`--rmap-bg: #111111`、`--rmap-fg: #EFECE8`、`--rmap-fg-muted: #9E9B97`、`--rmap-accent: #E86A30`、`--rmap-pill-bg: rgba(20, 20, 22, 0.76)`、`--rmap-pill-border: rgba(255, 255, 255, 0.12)`、`--rmap-pill-hover: rgba(255, 255, 255, 0.08)`、`--rmap-hud-scrim: rgba(17, 17, 17, 0.82)`、`--rmap-focus: #60A5FA`
- Canvas `PALETTES.dark`：
  - `bg: [17, 17, 17]`、`bgHex: '#111111'`、`streetLine: 'rgba(255, 255, 255, 0.045)'`
  - 常规建筑面：`faceTop: [40, 40, 44, 0.86]`、`faceLeft: [31, 31, 35, 0.82]`、`faceRight: [24, 24, 27, 0.78]`、`edgeRGB: [255, 255, 255]`、`edgeAlpha: 0.165`
  - 悬停建筑：`hoverTop: [232, 104, 42, 0.34]`、`hoverSide: [214, 88, 32, 0.24]`、`hoverEdge: 'rgba(248, 132, 68, 0.68)'`、`hoverInnerEdge: 'rgba(248, 132, 68, 0.22)'`
  - 选中目标建筑：`selTop: [246, 116, 52, 0.62]`、`selLeft: [228, 96, 36, 0.50]`、`selRight: [204, 82, 28, 0.44]`、`selEdge: 'rgba(255, 148, 84, 0.90)'`、`selInnerEdge: 'rgba(255, 136, 72, 0.32)'`
  - 路线光带与光点：`ribbonFill: 'rgba(232, 98, 36, 0.34)'`、`ribbonEdge: 'rgba(248, 120, 54, 0.86)'`、`ribbonFutureFill: 'rgba(255, 255, 255, 0.045)'`、`ribbonFutureEdge: 'rgba(248, 124, 62, 0.32)'`、`ribbonXray: 'rgba(244, 114, 52, 0.28)'`、`beadActive: '#FFF3E8'`、`beadFuture: 'rgba(255, 214, 186, 0.42)'`
  - 目标靶盘：`discCore: '#F46B2E'`、`discMidFill: 'rgba(232, 96, 36, 0.30)'`、`discMidStroke: 'rgba(248, 124, 62, 0.88)'`、`discOuterStroke: 'rgba(242, 110, 48, 0.42)'`
  - 竖针标注：`pinStem: 'rgba(244, 114, 52, 0.78)'`、`pinOrange: '#F26B2E'`、`pinHole: '#141414'`、`pinTag: '#F07138'`、`pinText: '#F2EFEA'`、`pinScrim: 'rgba(17, 17, 17, 0.62)'`

### 浅色主题（建筑白图模式）
- CSS：`--rmap-bg: #F3F1EC`、`--rmap-fg: #1C1B19`、`--rmap-fg-muted: #65625C`、`--rmap-accent: #C94A14`、`--rmap-pill-bg: rgba(243, 241, 236, 0.84)`、`--rmap-pill-border: rgba(28, 27, 25, 0.12)`、`--rmap-pill-hover: rgba(28, 27, 25, 0.06)`、`--rmap-hud-scrim: rgba(243, 241, 236, 0.86)`、`--rmap-focus: #2563EB`
- Canvas `PALETTES.light`：建筑面 `[246,244,239,0.94]` / `[233,229,222,0.90]` / `[222,218,209,0.88]`、线框 `[46,43,39]` (`alpha 0.20`)、橙色选中/悬停/路线与深色同步降明度保证清晰对比。

### DOM 结构与 HUD 精确尺寸
- 全屏 `<canvas class="rmap-canvas" tabindex="0" role="application">`（`position: fixed; inset: 0; width: 100%; height: 100%;`）。
- 右上视角切换胶囊 `.rmap-controls`（`position: fixed; top: 14px; right: 14px; z-index: 10; display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--rmap-pill-bg); border: 1px solid var(--rmap-pill-border); backdrop-filter: blur(10px); opacity: 0.72;`）：
  - 两枚按钮 `.rmap-ctrl-btn`（`height: 24px; padding: 0 10px; border-radius: 999px; font: 500 11px/1 var(--rmap-font); letter-spacing: 0.01em;`）：`Overview`（`aria-pressed="true"` 时底色 `var(--rmap-pill-hover)`、字色 `var(--rmap-fg)`）与 `Street view`。
- 底部居中单行状态栏 `.rmap-hud`（`position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); display: inline-flex; align-items: baseline; gap: 9px; padding: 6px 14px; border-radius: 999px; background: radial-gradient(ellipse at center, var(--rmap-hud-scrim) 35%, transparent 100%); pointer-events: none; white-space: nowrap;`）：
  - `.rmap-hud-tag`：`font: 600 10.5px/1 var(--rmap-font); letter-spacing: 0.08em; text-transform: uppercase; color: var(--rmap-accent);`
  - `.rmap-hud-detail`：`font: 400 12.5px/1.2 var(--rmap-font); letter-spacing: -0.006em; color: var(--rmap-fg); font-variant-numeric: tabular-nums; /* tnum-checked: 距离与剩余米数动态更新防抖 */`

---

## 3. 确定性 3D 城市网格与精选建筑几何

- 5 条南北大道 `AVENUES = [-36, -18, 0, 18, 36]`，5 条东西横街 `STREETS = [-36, -18, 0, 18, 36]`，半街宽 `HALF_STREET = 2.6`。
- 6×6 街区坐标区间 `BLOCK_RANGES = [[-49.5,-38.8], [-33.2,-20.8], [-15.2,-2.8], [2.8,15.2], [20.8,33.2], [38.8,49.5]]`。
- 固定起点 `PICKUP`：`tag: 'PICKUP'`, `label: 'Roastery · W 14th St'`, `pinWorld: { x: -7.6, y: 0, z: 15.6 }`, `pinHeight: 15.0`, `curb: { axis: 'z', streetVal: 18, pos: -9.5 }`；并在街区 `(2, 3)` 放置低层烘焙屋体块 `[{x0:-11.4,x1:-4.2,y0:0,y1:7.4,z0:10.2,z1:15.0}, {x0:-10.2,x1:-5.4,y0:7.4,y1:9.6,z0:11.2,z1:14.4}]`。
- **8 栋精选目标建筑 `FEATURED_SPECS[0..7]`**（优先插入街区占用表，再跑程序化建筑填充）：
  - `0`: `E 16th St · Mercer & Greene`（`185m`, block `(4,3)`, curb `{axis:'z',streetVal:18,pos:24.5}`, boxes `[{21.0..28.4, 0..15.5, 8.6..15.0}, {22.4..27.6, 15.5..19.2, 9.6..14.4}]`）
  - `1`: `W 19th St · 5th & Union`（`260m`, block `(2,2)`, curb `{axis:'x',streetVal:-18,pos:-7.5}`, boxes `[{-15.0..-8.2, 0..17.5, -11.4..-3.2}, {-14.2..-9.4, 17.5..21.4, -10.4..-4.4}]`）
  - `2`: `E 21st St · Irving & Park`（`340m`, block `(4,2)`, curb `{axis:'x',streetVal:18,pos:-9.5}`, boxes `[{21.0..28.0, 0..18.8, -14.6..-5.2}, {22.2..27.0, 18.8..22.8, -13.4..-6.8}]`）
  - `3`: `W 12th St · Hudson & Grove`（`210m`, block `(1,4)`, curb `{axis:'z',streetVal:18,pos:-25.5}`, boxes `[{-29.8..-21.2, 0..13.6, 21.0..27.8}, {-28.4..-22.4, 13.6..16.8, 22.0..26.6}]`）
  - `4`（**封面主目标**）: `W 23rd St · 6th & Chelsea`（`382m`, block `(3,2)`, curb `{axis:'x',streetVal:0,pos:-10.2}`, 三体块退台塔楼 `[{x0:3.0,x1:11.4,y0:0,y1:11.5,z0:-14.8,z1:-5.4}, {x0:3.0,x1:9.8,y0:11.5,y1:25.8,z0:-14.8,z1:-6.4}, {x0:9.8,x1:11.4,y0:11.5,y1:20.6,z0:-13.2,z1:-6.4}]`）
  - `5`: `E 18th St · Lex & Gramercy`（`295m`, block `(3,3)`, curb `{axis:'x',streetVal:18,pos:8.5}`, boxes `[{9.2..15.0, 0..16.4, 3.2..11.2}, {10.2..14.4, 16.4..20.2, 4.4..9.8}]`）
  - `6`: `W 15th St · 7th & Bleecker`（`195m`, block `(1,3)`, curb `{axis:'x',streetVal:-18,pos:9.2}`, boxes `[{-28.0..-21.0, 0..15.0, 4.2..13.8}, {-26.8..-21.6, 15.0..18.6, 5.6..12.2}]`）
  - `7`（**封面次级悬停楼**）: `E 22nd St · Madison & 4th`（`310m`, block `(4,4)`, curb `{axis:'z',streetVal:18,pos:25.2}`, 两层退台 `[{x0:21.0,x1:30.8,y0:0,y1:9.6,z0:21.0,z1:29.4}, {x0:21.0,x1:26.8,y0:9.6,y1:14.6,z0:21.0,z1:27.6}]`）
- **程序化背景城市填充**（`Mulberry32(42107)`）：
  - 遍历 `bx = 0..5`, `bz = 0..5`，每街区四等分（缝隙 `±0.35`），外圈（`bx/bz ∈ {0,5}`）按 `rand() < 0.38` 跳过、内圈按 `rand() < 0.16` 跳过；每个象限随机内缩 `insetX = rand()*0.7`, `insetZ = rand()*0.7`，若宽/深 `< 3.4` 或与已有建筑 2D 重叠（padding `0.55`）或遮挡起点 `(bx===2 && bz===3 && z1 > 11.5 && x0 > -9.5)` 则跳过。
  - 高度：`minH = isCore ? 10.5 : isOuter ? 5.2 : 7.0`，`maxH = isCore ? 23.5 : isOuter ? 13.5 : 18.8`，`totalH = minH + Math.pow(rand(), 0.85) * (maxH - minH)`；若 `totalH > 13.2 && rand() < 0.68` 拆分为裙楼（`0.44 + rand()*0.18`）与退台主楼（四边内收 `sbX = 0.65 + rand()*0.75`、`sbZ = 0.65 + rand()*0.75`）。
  - 每栋楼计算 `pinX / pinZ` 为最顶层体块水平中心，`topY` 为最高 `y1`。

---

## 4. 圆角街道寻路、透视投影与渲染层级

1. **正交最短路 + 二次贝塞尔圆角**：
   - 在 `5×5` 路口图 + 起终点路沿节点上跑 Dijkstra（转弯惩罚 `turnCost = 0.35` 以产生利落 L 形折线）；合并共线中间点后，对每个 `90°` 拐角用 `FILLET_R = 2.6`（上限相邻段长 `0.42×`）做 `14` 段二次贝塞尔圆角插值，直段按 `0.6` 单位步长细分并建立弧长查找表 `sampleAt(u)`。
2. **相机姿态与投影**：
   - **总览态（`dive = 0`）**：`ovDist = viewW < 520 ? 128 : 118`、`ovPitch = 0.77`、`orbitYaw = -0.355`、`ovTarget = { x: 3.4, y: 7.4, z: 0.5 }`、`ovPos = ovTarget + (sin(yaw)*cos(pitch)*dist, sin(pitch)*dist, cos(yaw)*cos(pitch)*dist)`、`fovDeg = 43`。
   - **街道追随态（`dive = 1`）**：在 `activeRoute.sampleAt(progress)` 后方 `7.8` 单位、离地 `y = 4.5`，前瞻 `9.5` 单位处 `y = 2.2`，过弯按切线叉积做 `clamp(turnCross * 0.16, -0.09, 0.09)` 轻微压弯侧倾，`fovDeg = 54`。
   - **到达靶盘特写（`arrivedFocus = 1`）**：终点后方 `11.2` 单位、`y = 6.4` 俯瞰终点脚下同心橘红靶盘。
   - **投影公式**：`focal = (Math.min(viewW, viewH * 1.35) * 0.5) / Math.tan(fovDeg * Math.PI / 360)`，近裁剪面 `zCam = 0.45`（线段裁剪保证街景摩天楼棱线锐利不飞线）。
3. **绘制顺序**：
   1. 铺底 `pal.bgHex` + 绘制街道双侧路沿网格线（`±HALF_STREET`）。
   2. 地面路线光带（宽 `2.56` 世界单位，`HALF_W = 1.28`，已走过段实橙半透底+亮橙双边、未走段微透灰底+淡橙边）、每 `3.6` 单位中心暖白发光珠（半径 `clamp(scale*0.16, 1.4, 3.2)`）、终点双层同心橘红靶盘（中环半径 `3.5`、核心 `1.15`、接近终点外扩 `6.8` 与 `9.4` 细环）与骑手发光橙白双层光球。
   3. 所有建筑体块按中心距相机远近倒序（画家算法）绘制：背面剔除可见面填充 + 径向雾化 `fog = isSel || isHov ? 1 : clamp(Math.exp(-radSq / (45*45)) * 1.08, 0.08, 1)` + 全部 12 条结构棱线（线宽 `0.85`）；选中与悬停建筑再加描外轮廓亮橙边（`1.3px` / `1.1px`）。
   4. `dive < 0.75` 时叠加轻微虚线 X-ray 路线引导与选中建筑微透橙色轮廓，以及 `PICKUP`（`y: 0.2 → 15.0`）与 `DELIVER TO / DELIVERED`（`y: topY → topY + 4.4`）橙色竖针标注（`6.2px` 橙圆镂空中心 + 右侧柔底两行文字，靠右自动左翻）。
   5. 最顶层覆盖外缘径向暗角（半径 `max(viewW, viewH) * 0.68`，边缘 `0.48` 暗 / `0.36` 浅）。

---

## 5. 交互与 URL 确定性参数

- 悬停建筑高亮预览、点击任意建筑启动 `6.4s` 自动路线生长 → 俯冲追随 → 靶盘送达 → 拉升总览；指针拖拽可水平旋转总览视角；滚轮上下滑动直接以阻尼弹簧（`k = 56..95, c = 15..19.5`）连续擦洗配送进度 `progress ∈ [0, 1]` 与俯冲高度；`←/→/↑/↓` 切换 8 栋精选建筑、`Enter/Space` 派单、`R/Esc` 返回总览、`V` 切视角；`prefers-reduced-motion: reduce` 瞬切状态。
- URL 参数：`?theme=dark|light`、`?view=overview|chase|arrived`、`?dest=0..7`、`?progress=0..1`、`?hover=0..7`。
- **主封面参数**：`?view=overview&dest=4&progress=0.62&hover=7&theme=dark`，视口 **`640×400`**（2× 输出 `1280×800`）。
  - 在 `progress=0.62`、`dest=4`（`382m`）时，底部 HUD 精确显示 `ON THE WAY` + `145 m to go`（`round(382 * 0.38 / 5) * 5 = 145`）。
