# 正交点阵环形占比图（Radial Dot-Matrix Allocation Chart）

双栏产品增长归因点阵环形仪表盘（技法参考 Bencho Finds · *Radial allocation chart*，原设计 Theo，7 条渠道数据与文案 100% 原创自写）：左侧高分 Canvas 2D 在外径 `296px`、内径 `144px` 的环形区域按 `6.5px` 正交网格排布数百枚 7 色圆角微方阵，活跃扇区方点饱胀亮起并随指针施加径向聚光高光、外缘同步描出带垂直端线的发光卡尺弧；圆环中心配全大写等宽短名与超大百分比数字（切换时执行 `260ms` 字符乱码解码动画）；右侧 7 行交互图例配 `3×3` 九点微方阵色标与 `Mask unpinned` 隐私遮罩开关（开启后非锁定行显示为 `•••.•%`）。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下构图、双主题配色、7 渠道数据、正交点阵环与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500` 并调用 `document.fonts.load`。
- 字体栈：`--radl-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--radl-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.radl-*`，CSS 变量用 `--radl-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 声明块内必须附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Radial allocation chart」（Theo，`https://bencho.dev/finds/theopulsor-radial-chart`）与原创 MIT 声明。
- 静止态、解码结束与 URL 定格态严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘背景点阵与主 Canvas。

- **深色主题（主封面使用 `?theme=dark`）**：
  - `--radl-stage: #070709`（背景四角及边缘带微妙渐隐半调圆点阵 Canvas）、`--radl-card: #111114`、`--radl-card-border: rgba(255, 255, 255, 0.06)`、`--radl-card-shadow: 0 32px 76px rgba(0, 0, 0, 0.68), 0 4px 18px rgba(0, 0, 0, 0.45)`
  - `--radl-row-active: #1C1C22`、`--radl-row-hover: #17171C`、`--radl-fg: #F4F4F7`、`--radl-muted: #9494A4`、`--radl-dim: #6E6E7E`、`--radl-tick: #7E7E8E`、`--radl-pill-bg: #19191F`、`--radl-pill-border: rgba(255, 255, 255, 0.09)`、`--radl-focus: #60A5FA`
- **浅色主题**：
  - `--radl-stage: #ECEEF2`（配浅灰渐隐半调圆点阵背景）、`--radl-card: #FFFFFF`、`--radl-card-border: rgba(18, 18, 24, 0.08)`、`--radl-card-shadow: 0 26px 64px rgba(15, 18, 28, 0.09), 0 4px 16px rgba(15, 18, 28, 0.04)`
  - `--radl-row-active: #F2F3F7`、`--radl-row-hover: #F7F8FB`、`--radl-fg: #141418`、`--radl-muted: #585868`、`--radl-dim: #717182`、`--radl-tick: #606070`、`--radl-pill-bg: #F3F4F8`、`--radl-pill-border: rgba(18, 18, 24, 0.10)`、`--radl-focus: #2563EB`

---

## 3. 精确构图、7 渠道数据与正交点阵环（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--radl-stage);`，底层铺满 `position: fixed; inset: 0` 半调圆点阵装饰 Canvas（外围显露、中心渐隐）。
- **主看板 `.radl-card`**：`width: min(888px, calc(100vw - 32px)); border-radius: 26px; padding: 44px 52px; display: grid; grid-template-columns: 364px minmax(0, 1fr); gap: 56px; align-items: center;`（`≤ 760px` 视口切换为单列上下排布、`padding: 28px 20px`）。
- **7 类原创增长渠道数据（顺时针自 12 点起算，合计 `100.0%`）**：
  1. `Organic referral`（中心短标 `ORGANIC REFERRAL`）— `34.6%` — 主色 `#F59E2D` / 高光 `#FFE596`
  2. `Partner channels`（`PARTNER CHANNELS`）— `19.4%` — 主色 `#22C57E` / 高光 `#8EFFC4`
  3. `Direct search`（`DIRECT SEARCH`）— `14.2%` — 主色 `#E84B4B` / 高光 `#FFA3A3`
  4. `Community forums`（`COMMUNITY FORUMS`）— `11.8%` — 主色 `#3B82F6` / 高光 `#93C5FD`
  5. `Developer docs`（`DEVELOPER DOCS`）— `8.5%` — 主色 `#6366F1` / 高光 `#A5B4FC`
  6. `Event showcases`（`EVENT SHOWCASES`）— `6.4%` — 主色 `#9353F5` / 高光 `#CBA6FF`
  7. `Newsletter digest`（`NEWSLETTER DIGEST`）— `5.1%` — 主色 `#D9468F` / 高光 `#F9A8D4`
- **左列点阵环形 Canvas（逻辑尺寸 `364×364px`，2× DPR）**：
  - 圆心 `(182, 182)`，内半径 `R_IN = 72`，外半径 `R_OUT = 148`，正交步距 `STEP = 6.5px`，相邻扇区边界留约 `2.5°` 暗缝；外环 `R_OUT + 2.5 .. R_OUT + 13` 点缀极淡参考微点环。
  - 4 个方位刻度标注在环外：`00`（顶）、`25`（右）、`50`（底）、`75`（左），`JetBrains Mono 10.5px`；短刻线在 `R = 158..163px`，数字字心放在 `R = 171px`（确保 `75` 与 `25` 完整位于 `364×364` 画布内不被左右边缘裁切！）。
  - **点阵高亮与聚光**：未选中扇区绘制 `2.7px` 细小低透圆角方点（深色 `0.28` / 浅色 `0.34`）；活跃扇区方点饱胀至 `4.4px` 全亮填色，且以当前悬停指针（无悬停时取活跃扇区中段外侧焦斑）为中心 `R = 56px` 施加高斯提亮，混入高光色并放大至 `~5.0px`。
  - **外缘发光弧线卡尺**：在 `R_ARC = 156px` 沿活跃扇区角度跨度绘制 `1.5px` 同色发光外弧，并在弧段首尾两端各绘 `8px` 径向短端线。
  - **中心读数叠层 `.radl-readout`**：绝对居中于圆环正中（宽 `136px`）：上方 `JetBrains Mono 10.5px / 500` 全大写短名（`letter-spacing: 0.08em`）；下方 `Inter 40px / 600` 大百分比（`letter-spacing: -0.03em; tabular-nums /* tnum-checked */`）配 `21px` 弱化 `%`。切换扇区时执行 `260ms` 乱码字符解码波（静态与降级直接呈现终值）。
- **右列图例与隐私遮罩**：
  - 顶栏 `.radl-legend-head`：左侧等宽小标题 `CHANNEL SHARE`（`10.5px`），右侧圆角胶囊开关 `• Mask unpinned`（`aria-pressed`，开启后非活跃行百分比隐藏为 `•••.•%`）。
  - 7 行交互按钮（`height: 40px; padding: 0 12px; border-radius: 9px`）：左 `12×12px` `3×3` 九点微方阵 SVG 色标 + 中渠道名（`14px / 500`）+ 右等宽百分比（`JetBrains Mono 13.5px`）。支持悬停、点击锁定与键盘 `↑/↓` 切换并双向联动左侧点阵环。

---

## 4. URL 确定性参数

- `?active=0..6`（默认 `0`）
- `?mask=0|1`（默认 `0`）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?active=0&theme=dark`，视口 **`1280×800`**（DPR 1）。
