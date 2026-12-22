# 同心圆角几何演示器（Concentric Corners）

交互式同心圆角几何对比与教学演示器：居中呈现一张按视觉放大倍率绘制的嵌套容器标本卡，叠加与拐角严丝合缝贴合的 SVG 弧线高亮、像素数值胶囊与垂直工字间距卡尺；下方配 `Before | After` 分段开关与 6 组真实组件案例切换条。切换 `Before`（非同心错误，玫红）与 `After`（同心修正，钴蓝）时，容器各层圆角、弧线曲率、胶囊整数读数与标注色按固定步长二阶物理弹簧平滑联动插值。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确坐标、色表、弹簧参数与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载 `Inter:wght@400;500;600`（`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 1px 不可见预热节点（`400 / 500 / 600`），确保 `document.fonts` 三字重全部 `loaded`。
- 主字体栈：`--crn-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`（严禁声明未加载字体）。
- 所有自定义类名使用 `.crn-*`，CSS 自定义属性使用 `--crn-*`。
- 所有使用 `font-variant-numeric: tabular-nums` 的规则均在规则体中注明 `/* tnum-checked: Inter 整数像素标注无分隔符撑开 */`。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 及 `?theme=light|dark`（兼认 `?scheme=light|dark`）写入 `document.documentElement.dataset.theme`。

### 浅色主题（默认）
- `--crn-bg: #FAFAFA`
- `--crn-card: #FFFFFF`、`--crn-card-border: #E2E2E6`
- `--crn-card-shadow: 0 22px 48px rgba(17, 17, 20, 0.065), 0 4px 12px rgba(17, 17, 20, 0.035)`
- `--crn-inner: #E4E4E7`
- `--crn-dark-fill: #18181B`、`--crn-dark-fill-border: #18181B`
- `--crn-ring-stroke: #94949D`
- `--crn-before: #E11D59`（RGB `225, 29, 89`）、`--crn-after: #2F74EA`（RGB `47, 116, 234`）、`--crn-badge-fg: #FFFFFF`
- `--crn-seg-track: #ECECEF`、`--crn-seg-border: #DDDDE2`、`--crn-seg-thumb: #FFFFFF`、`--crn-seg-thumb-border: rgba(24, 24, 27, 0.08)`、`--crn-seg-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0.5px 1px rgba(0, 0, 0, 0.05)`
- `--crn-text: #18181B`、`--crn-text-muted: #71717A`
- `--crn-tab-bg: rgba(24, 24, 27, 0.045)`、`--crn-tab-active-bg: #18181B`、`--crn-tab-active-fg: #FFFFFF`
- `--crn-focus: #2F74EA`

### 深色主题
- `--crn-bg: #111113`、`--crn-card: #1C1C20`、`--crn-card-border: #2E2E34`
- `--crn-card-shadow: 0 24px 54px rgba(0, 0, 0, 0.52), 0 4px 12px rgba(0, 0, 0, 0.34)`
- `--crn-inner: #2D2D33`、`--crn-dark-fill: #F4F4F6`、`--crn-dark-fill-border: #E4E4E8`、`--crn-ring-stroke: #7C7C88`
- `--crn-before: #F43F6E`（RGB `244, 63, 110`）、`--crn-after: #4B8BFF`（RGB `75, 139, 255`）
- `--crn-seg-track: #1C1C20`、`--crn-seg-border: #2E2E35`、`--crn-seg-thumb: #2C2C33`
- `--crn-text: #F4F4F5`、`--crn-text-muted: #9898A2`
- `--crn-tab-bg: rgba(255, 255, 255, 0.06)`、`--crn-tab-active-bg: #F4F4F5`、`--crn-tab-active-fg: #111113`
- `--crn-focus: #60A5FA`

---

## 3. 舞台布局与精确坐标体系（基准视口 `960×600`）

- **舞台 `.crn-stage`**：`min-height: 100svh; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 36px; padding: 24px 16px; overflow-x: clip;`
- **等比缩放标本盒**：外包裹 `.crn-viewport-shell` 宽 `calc(620px * var(--crn-scale))`、高 `calc(356px * var(--crn-scale))`；内部 `.crn-viewport` 固定逻辑尺寸 **`620px × 356px`**，`transform-origin: 0 0; transform: scale(var(--crn-scale))`，JS 实时计算 `--crn-scale = min(1, max(240, clientWidth - 32) / 620)`，保证 `1440×900`、`960×600`、`390×844` 零横向溢出。
- 标注层包含 `viewBox="0 0 620 356"` 的 `<svg class="crn-svg">` 与绝对定位的像素胶囊 `.crn-badge`（`height: 24px; min-width: 44px; padding: 0 9px; border-radius: 999px; font: 600 12px/1 var(--crn-font); transform: translate(-50%, -50%)`）和卡尺文案 `.crn-caliper-text`（`font: 600 13px/1 var(--crn-font)`）。
- 弧线 `.crn-arc`：`fill: none; stroke-width: 3; stroke-linecap: round;`；卡尺线 `.crn-caliper-line`：`fill: none; stroke-width: 1.65; stroke-linecap: round;`（上下端帽横线半宽 `4.5px`）。
- **标注统一动态配色**：弧线 `.crn-arc` 的 `stroke`、胶囊 `.crn-badge` 的 `background`、垂直工字卡尺 `.crn-caliper-line` 的 `stroke` 以及卡尺文案 `.crn-caliper-text`（如 `8px + 8px`）的 `color` **全部共享同一动态语义强调色**——按 `progress ∈ [0, 1]` 在 `--crn-before-rgb`（浅色 `225, 29, 89` / 暗色 `244, 63, 110`）与 `--crn-after-rgb`（浅色 `47, 116, 234` / 暗色 `75, 139, 255`）之间实时 RGB 线性插值（`After` 稳态下卡尺线与 `8px + 8px` 文案均为钴蓝 `#2F74EA`，绝非中性灰）。

---

## 4. 6 组完整案例的精确坐标与标注参数（`620×356` 坐标系）

每条拐角弧线沿对应图层拐角外缘贴合绘制（四分之一圆弧，圆角为 `0` 时绘等长 `L` 形折线，短弧两侧可微延直线端使最小翼长 `minLeg = 20–24px` 以保持视觉醒目）：

1. **Case 1 · `1 Padding`**：
   - 外白卡 `.crn-layer-card`（`1px` 边框 + 投影）：`x=90, y=30, w=440, h=296`，圆角 `rBefore=52 → rAfter=52`（标称 `16px`）
   - 内灰卡 `.crn-layer-inner`：`x=116, y=56, w=388, h=244`，圆角 `rBefore=52 → rAfter=26`（标称 `16px → 8px`）
   - 左上角 `tl` 双弧：外胶囊 `[68, 16]`（`16px`）、内胶囊 `[154, 86] → [147, 81]`（`16px → 8px`）
   - 顶边卡尺：`x=310, y1=30, y2=56`，右侧文案 `8px`（`left: 320px; top: 43px`）

2. **Case 2 · `2 Nested`（默认封面案例）**：
   - 外白卡 `.crn-layer-card`：`x=74, y=25, w=472, h=306`，圆角 `rBefore=30 → rAfter=60`（标称 `12px → 24px`）
   - 中灰卡 `.crn-layer-inner`：`x=94, y=45, w=432, h=266`，圆角 `rBefore=30 → rAfter=40`（标称 `12px → 16px`）
   - 内深色块 `.crn-layer-dark`：`x=312, y=211, w=194, h=80`，圆角 `rBefore=30 → rAfter=20`（标称 `12px → 8px`）
   - 右下角 `br` 三条同心弧线：
     - 内块右下弧：标称 `12px → 8px`，胶囊中心 `[466, 265] → [472, 267]`
     - 中灰卡右下弧：标称 `12px → 16px`，胶囊中心 `[458, 321] → [454, 321]`
     - 外白卡右下弧：标称 `12px → 24px`，胶囊中心 `[562, 336] → [568, 336]`
   - 左下垂直卡尺：`x=188, y1=291, y2=331`（跨两层白/灰底边共 `40px`），右侧文案 `8px + 8px`（`left: 198px; top: 311px`）

3. **Case 3 · `3 Border`**：
   - 粗黑框白卡 `.crn-layer-thick-card`（`border: 13px solid var(--crn-dark-fill)`）：`x=90, y=30, w=440, h=296`，圆角 `52 → 52`（标称 `16px`）
   - 内灰卡：`x=116, y=56, w=388, h=244`，圆角 `39 → 26`（标称 `12px → 8px`）
   - 左上角 `tl` 双弧：外胶囊 `[68, 16]`（`16px`）、内胶囊 `[152, 85] → [147, 81]`（`12px → 8px`）
   - 顶边卡尺：`x=310, y1=30, y2=56`，正上方居中 `y=16` 文案 `4px border + 4px padding`

4. **Case 4 · `4 Pill`**：
   - 外白胶囊 `.crn-layer-card`：`x=50, y=114, w=520, h=128`，圆角 `64 → 64`（标称 `20px`）
   - 右侧深色按钮 `.crn-layer-dark`：`x=361.2, y=126.8, w=196, h=102.4`，圆角 `25.6 → 51.2`（标称 `8px → 16px`）
   - 右上角 `tr` 双弧：外胶囊 `[586, 108]`（`20px`）、内胶囊 `[522, 152] → [512, 156]`（`8px → 16px`）
   - 顶边卡尺：`x=230, y1=114, y2=126.8`，正上方居中 `y=100` 文案 `4px`

5. **Case 5 · `5 Ring`**：
   - 外环 `.crn-layer-ring`（`border: 7px solid var(--crn-ring-stroke); background: transparent`）：`x=126, y=108, w=368, h=140`，圆角 `28 → 42`（标称 `8px → 12px`）
   - 内深色按钮 `.crn-layer-dark`：`x=140, y=122, w=340, h=112`，圆角 `28 → 28`（标称 `8px`）
   - 左上角 `tl` 双弧：外胶囊 `[106, 95] → [104, 94]`（`8px → 12px`）、内胶囊 `[173, 149]`（`8px`）
   - 顶边卡尺：`x=310, y1=108, y2=122`，正上方居中 `y=94` 文案 `2px ring + 2px gap`

6. **Case 6 · `6 Clamp`**：
   - 外白卡：`x=90, y=30, w=440, h=296`，圆角 `26 → 26`（标称 `8px`）
   - 内灰卡：`x=142, y=82, w=336, h=192`，圆角 `0 → 13`（标称 `0px → 4px`）
   - 左上角 `tl` 双标线：外胶囊 `[70, 17]`（`8px`）、内胶囊 `[174, 108] → [176, 108]`（`0px → 4px`）
   - 顶边卡尺：`x=310, y1=30, y2=82`，右侧文案 `16px`

---

## 5. 底部控件、物理弹簧与键盘交互

- **分段开关 `.crn-segmented`**（`role="radiogroup"`）：`width: 196px; height: 42px; padding: 3px; border-radius: 10px;` 内含滑动白拇指 `.crn-seg-thumb`（`border-radius: 7px`，同心 `10 − 3 = 7px`）与 `Before` / `After` 两按钮（`14px / 500`）。
- **6 案例切换条 `.crn-cases`**（位于分段开关下方 `14px`，`gap: 6px; flex-wrap: wrap; justify-content: center`）：6 枚 `height: 28px; border-radius: 999px; font: 500 12px/1` 胶囊按钮（`1 Padding` … `6 Clamp`）。**当 URL 含 `?clean=1` 时隐藏 `.crn-cases`（`display: none`）**，仅留标本卡与 `Before | After` 分段开关。
- **固定步长物理弹簧（`dt = 1/240`）**：
  - 几何插值通道 `progress`（`0 = Before, 1 = After`）：`k = 260, c = 24`，实时驱动容器圆角、SVG 四分之一圆弧路径、胶囊整数读数（`Math.round(...) + 'px'`）与 RGB 线性渐变配色；
  - 分段拇指通道 `thumbP`：`k = 380, c = 30`，驱动 `translateX(${thumbP * 100}%)`。
- **交互与无障碍**：点击按钮、按 `Space` 切换 `Before/After`、按 `1–6` 或 `←/→` 切换案例，完整 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 跳过弹簧直接瞬间切换。

---

## 6. URL 确定性截图参数

- `?case=1..6`：初始案例（默认 `2`）。
- `?mode=before|after`：初始对比态（默认 `after`，直接以稳态渲染无开场动画）。
- `?clean=1`：隐藏底部 6 案例切换条。
- `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?case=2&mode=after&clean=1`，封面视口 **`960×600`**（输出 `1280×800`）。
