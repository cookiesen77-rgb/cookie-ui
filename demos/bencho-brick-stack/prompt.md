# 2:1 等轴测交错积木加载器（Isometric Interlocking Brick Loader）

借鉴 Bencho Finds「It builds while you wait」（`https://bencho.dev/finds/adi-brick-stack`）的等轴测建筑线稿积木加载技法：在极简柔纸底面上，8 块 `2×1` 圆柱凸粒积木按严格 2:1 二等轴测投影、每层正交旋转 90° 错缝咬合，自上而下两两错峰由半透线稿平稳落位为实心遮挡线稿（共 4 层），下方等待文案同步带左向右扫掠微光并随层数垂直交替，支持滚轮/触控板弹簧惯性擦洗与逐层步进。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部几何投影、画家序遮挡、时间轴、色表、交互与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 加载 Google Fonts `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 在 `<body>` 放置隐藏 `1px` 预载容器，分别包含 `400`、`500`、`600` 字重文本节点，确保三档字重始终 `loaded`。
- 字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--page-bg` / `--brick-fill` / `--brick-stroke` / `--fg-muted` / `--shimmer-peak` / `--ctrl-*` / `--focus-ring`，严禁空声明。
- `.layer-btn` 开启 `font-variant-numeric: tabular-nums` 时附 `/* tnum-checked: Inter 纯数字无冒号逗号 */`。

---

## 2. 视口、构图与精确尺寸

- 封面视口：`640×400`（DPR 2 → 输出 `1280×800`）。
- `.stage` 全屏居中：`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px 16px;`
- 纵向堆叠 `.stack-wrap` 居中排列三部分：
  1. **等轴测积木按钮 `.brick-button`**：
     - 尺寸 `210px × 186px`，内嵌等大 `<svg class="brick-svg" viewBox="0 0 280 248" overflow="visible">`，含根分组 `<g id="towerRoot">`。
     - 点击暂停/续播或逐层步进；按压 `:active` 缩至 `scale(0.985)`，`:focus-visible` 显 `2px solid var(--focus-ring)`（`outline-offset: 6px`）。
  2. **流光等待文案槽 `.status-slot`**：
     - `margin-top: 14px; height: 22px; min-width: 220px; position: relative; overflow: hidden;`
     - 内含三句原创等待文案（`14px / 500 / lh 1.4 / ls -0.01em`）：
       - 索引 0（第 1 层）：`Stacking modules...`
       - 索引 1（第 2–3 层）：`Linking pathways...`
       - 索引 2（第 4 层）：`Shaping your draft...`
     - **微光扫掠**：`background-image: linear-gradient(100deg, var(--fg-muted) 0%, var(--fg-muted) 38%, var(--shimmer-peak) 50%, var(--fg-muted) 62%, var(--fg-muted) 100%); background-size: 240% 100%; background-clip: text; color: transparent;` 以 `1.8s linear infinite` 自右向左推进 `background-position: 140% 0 → -60% 0`；定格/暂停态锁定 `background-position: 48% 0` 在字句中段呈现清晰柔光。
     - 句式切换：`240ms cubic-bezier(0.22, 1, 0.36, 1)`，离场向上 `translateY(-8px)` 淡出，入场自 `+8px` 上升淡入。
  3. **极简低对比控制胶囊 `.control-strip`**：
     - `margin-top: 26px; height: 30px; padding: 0 8px; gap: 4px; border-radius: 999px; background: var(--ctrl-bg); border: 1px solid var(--ctrl-border);`
     - 依次包含：播放/暂停图标钮（`24×22`，`11×11` 双竖条暂停 / 三角播放 SVG）+ `1px×12px` 竖分隔线 + 4 枚层钮 `L1` / `L2` / `L3` / `L4`（`height: 22px; padding: 0 7px; font-size: 11px; font-weight: 500;`；当前层 `aria-current="true"` 叠底 `var(--ctrl-pill-active)`、文字 `var(--ctrl-active)`）+ `1px×12px` 竖分隔线 + 重建复位环形箭头图标钮（`24×22`）。

---

## 3. 深浅双主题色表

支持 `prefers-color-scheme: dark` 以及 `?theme=light|dark` / `?scheme=light|dark`。

### 浅色主题（默认封面主题）
- `--page-bg: #F6F9F7`、`--brick-fill: #F6F9F7`、`--brick-stroke: #868A88`
- `--fg-muted: #848886`、`--shimmer-peak: #D5DDD9`
- `--ctrl-bg: rgba(20, 24, 22, 0.04)`、`--ctrl-border: rgba(20, 24, 22, 0.08)`、`--ctrl-fg: #5B605E`、`--ctrl-active: #2E3230`、`--ctrl-pill-active: rgba(20, 24, 22, 0.085)`、`--focus-ring: #2E3230`

### 深色主题
- `--page-bg: #111312`、`--brick-fill: #111312`、`--brick-stroke: #8E9591`
- `--fg-muted: #8A918D`、`--shimmer-peak: #E5EBE8`
- `--ctrl-bg: rgba(255, 255, 255, 0.05)`、`--ctrl-border: rgba(255, 255, 255, 0.09)`、`--ctrl-fg: #9BA29E`、`--ctrl-active: #E8EEEC`、`--ctrl-pill-active: rgba(255, 255, 255, 0.11)`、`--focus-ring: #A3B2AB`

---

## 4. 严格 2:1 等轴测几何与画家序隐线消隐

- 投影函数（`viewBox="0 0 280 248"`）：
  - 原点 `ORIGIN_X = 140`，`ORIGIN_Y = 132`
  - 单位格向量 `UX = 56`，`UY = 28`（严格 2:1 坡比）
  - 单层墙高 `LAYER_H = 23`；凸粒椭圆半轴 `STUD_RX = 19.5`、`STUD_RY = 9.75`、凸粒高 `STUD_H = 8.2`
  - `proj(gx, gy, z) = [ORIGIN_X + (gx - gy) * UX, ORIGIN_Y + (gx + gy) * UY - z]`
- **8 块 `2×1` 积木严格画家序（每层正交咬合，先远后近）**：
  - **Layer 0**（`z: 0..23`，A 向：前左面整条无中缝，前右面中缝）：
    - 0: `x:[0,2], y:[0,1]`，凸粒 `(0.5,0.5), (1.5,0.5)`，起落 `0.12s`
    - 1: `x:[0,2], y:[1,2]`，凸粒 `(0.5,1.5), (1.5,1.5)`，起落 `0.26s`
  - **Layer 1**（`z: 23..46`，B 向：前左面中缝，前右面整条无中缝）：
    - 2: `x:[0,1], y:[0,2]`，凸粒 `(0.5,0.5), (0.5,1.5)`，起落 `1.02s`
    - 3: `x:[1,2], y:[0,2]`，凸粒 `(1.5,0.5), (1.5,1.5)`，起落 `1.16s`
  - **Layer 2**（`z: 46..69`，A 向）：
    - 4: `x:[0,2], y:[0,1]`，起落 `1.92s`；5: `x:[0,2], y:[1,2]`，起落 `2.06s`
  - **Layer 3**（`z: 69..92`，B 向）：
    - 6: `x:[0,1], y:[0,2]`，起落 `2.82s`；7: `x:[1,2], y:[0,2]`，起落 `2.96s`
- **单块积木 `<g>` 内部绘制顺序**（所有面均填充不透明 `var(--brick-fill)`、描边 `var(--brick-stroke)` `stroke-width: 1.45` `stroke-linejoin: round`）：
  1. 前左立面多边形（`gy = y1`）
  2. 前右立面多边形（`gx = x1`）
  3. 顶面平行四边形（`z = zTop`）
  4. 2 枚圆柱凸粒（按 `sx + sy` 由小到大）：先绘裙身 `<path>`（左侧立线 → 下缘可见半椭圆弧 `A 19.5 9.75 0 0 0` → 右侧立线 → 上缘闭合），再绘顶面 `<ellipse>`。
- 因为每块积木在整块 `<g>` 上施加 `opacity` 与 `translate(0, dy)`，下落过程中（`opacity < 1`）自然透出下方积木的凸粒线稿，落定瞬间（`opacity = 1`）以底色实心面严丝合缝地遮挡下方隐线。

---

## 5. 5.00s 循环时间轴、滚轮擦洗与 URL 定格参数

- 自动循环周期 `CYCLE_T = 5.00s`，单块下落时长 `DROP_DUR = 0.28s`、下落距离 `DROP_DIST = 34px`（`easeOutCubic`，透明度 `min(1, p^0.72)`）；`3.24s–4.74s` 完整停留 `1.50s`，`4.74s–4.94s` 整塔淡出并上移 `-4px`，`4.94s–5.00s` 短促留白后重启。
- **滚轮 / 触控板擦洗**：在 `.stage` 上滚轮暂停自动循环并以弹簧（`k = 240, c = 26`）平滑擦洗 `cycleTime ∈ [0.05, 3.45]`；支持点击积木或 `Space` 暂停/步进、`ArrowLeft`/`ArrowRight` 切层、`R` 重建。
- `prefers-reduced-motion: reduce`：停在完整 4 层静帧并关闭流光扫描与位移过渡。
- URL 参数：
  - **`?stage=5&drop=0.45`（主封面截图参数）**：浅色 `#F6F9F7` 底面，积木 `0..4`（第 1–2 层全部 4 块 + 第 3 层后半块）已实心落定，第 `5` 块（第 3 层前左块）处于 `drop = 0.45` 半空悬停态（`dy = -34 * (1 - 0.45) = -18.70px`，`opacity = 0.45^0.72 ≈ 0.563`）清晰透出下方第 2 层凸粒；文案定格 `Linking pathways...` 且中段带静态流光；下方胶囊栏 `L3` 高亮、播放按钮呈 `►` 图标。
  - 另支持 `?stage=<0..8>&drop=<0..1>`、`?t=<秒>`、`?theme=light|dark`。
