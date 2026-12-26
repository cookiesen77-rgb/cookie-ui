# 液态粘连筛选栏（Gooey Filter Bar）

单屏极简液态融球筛选栏（技法复刻 Bencho Finds · *Gooey filter bar*，原设计 Albia，`https://bencho.dev/finds/albiahossain-gooey-filter-bar`，代码与弹簧物理 100% 原创自写，MIT）：纯粹安静的暖浅灰舞台中央仅排布一组胶囊控件——左侧高对比纯黑结果胶囊（`24 results`，等宽数字垂直滚轮切换）与右侧 3 枚 2px 描边筛选芯片（`Rowing`、`Hiking`、`Cycling`）。悬停或按压芯片时，2px 矢量轮廓随指针产生柔和的有机液态形变；点击芯片后，墨滴在固定步长弹簧（`k = 340, d = 27, dt = 1/240`）驱动下向左飞入黑色胶囊，穿过真实 SVG `<feGaussianBlur>` + `<feColorMatrix>` 液态融球墨桥融为一体，在胶囊内以极细竖分隔线呈现已选标签（如 `15 results | Rowing`），同时左侧数字滚轮平滑滚动；再次点击已选标签或按 `Escape`，墨滴向右拉丝分裂并弹回描边芯片列末尾，结果计数同步滚回。

请产出**单个自包含 HTML 文件**（除 Google Fonts `<link>` 外零外部依赖、零多余标题/卡片网格/键帽说明/外框容器），严格还原以下舞台构图、双层 SVG 融球机制、有机描边形变、色彩体系与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 顶部 HTML 注释双语署名 `Bencho Finds · Gooey filter bar（原设计 Albia）`（`https://bencho.dev/finds/albiahossain-gooey-filter-bar`）及 MIT 原创声明。
- `<head>` 使用 `<link rel="preconnect">` 与固定字重 Google Fonts（禁用可变轴）：
  `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700&display=swap`
- 放置 `1×1px` 不可见预热节点 `.gfb-prewarm` 预热 `500 / 600 / 700` 三档字重，并在 `document.fonts.load(...)` 完成后刷新胶囊宽度与 SVG 描边测量。
- 字体栈：`--gfb-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有 CSS 类名前缀 `.gfb-`，所有 CSS 自定义属性前缀 `--gfb-`。
- 全局声明 `[hidden] { display: none !important; }`；所有 `tabular-nums` 规则紧附注释 `/* tnum-checked: verified clean separator spacing */`。
- 动画静止收敛后、`?active=1` 定格桥接态、`?static=1` 或 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。

---

## 2. 纯净舞台与三层深浅双主题

页面仅保留居中舞台 `<main class="gfb-stage">`（`body` 使用 `min-height: 100svh; display: grid; place-items: center;`），**禁止**任何标题栏、副标题、卡片网格、键盘提示条或外层边框卡片。

`<head>` 同步脚本只读取 `?theme=light|dark` 写入 `document.documentElement.dataset.theme`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 变化。CSS 采用三层主题覆盖（默认浅色 `:root` → `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` → `:root[data-theme="dark"] { ... }`）：

- **浅色主题（默认）**：
  - 舞台背景：`--gfb-bg: #f5f5f4`
  - 黑色结果胶囊与融球墨色：`--gfb-ink: #0a0a0a`
  - 胶囊内锐利白字：`--gfb-pill-fg: #ffffff`、`--gfb-pill-muted: #8a8a90`、`--gfb-pill-divider: rgba(255, 255, 255, 0.24)`
  - 描边芯片：`--gfb-chip-stroke: #111111`、`--gfb-chip-fg: #111111`、`--gfb-focus: #111111`
- **深色主题**：
  - 舞台背景：`--gfb-bg: #111112`
  - 反转高对比雪花石膏墨滴胶囊：`--gfb-ink: #f4f4f2`
  - 胶囊内深墨文字：`--gfb-pill-fg: #0a0a0a`、`--gfb-pill-muted: #6a6a70`、`--gfb-pill-divider: rgba(10, 10, 10, 0.22)`
  - 描边芯片：`--gfb-chip-stroke: #ececea`、`--gfb-chip-fg: #ececea`、`--gfb-focus: #f4f4f2`

---

## 3. 几何尺度、三层 SVG 液态融球与有机描边

- **桌面尺度（`> 580px`）**：胶囊高度 `68px`（圆角 `34px`）、字号 `22px`、常规间距 `14px`、桥接间距 `7px`、结果胶囊内边距 `0 24px`、芯片内边距 `0 22px`、描边 `2.25px`。
- **窄屏尺度（`≤ 580px`，适配 `390×844` 零横向溢出）**：胶囊高度 `44px`（圆角 `22px`）、字号 `14.5px`、间距 `8px`、桥接间距 `5.5px`、结果胶囊内边距 `0 14px`、芯片内边距 `0 13px`、描边 `1.75px`。
- **Layer 1：真实 SVG 液态融球层 `.gfb-goo-svg`（`z-index: 1`）**：
  - 内联滤镜 `#gfb-goo`：
    ```xml
    <filter id="gfb-goo" x="-25%" y="-80%" width="150%" height="260%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8.5" result="blur" />
      <feColorMatrix in="blur" mode="matrix" values="
        1 0 0 0 0
        0 1 0 0 0
        0 0 1 0 0
        0 0 0 36 -14.5" result="goo" />
      <feComposite in="SourceGraphic" in2="goo" operator="atop" />
    </filter>
    ```
  - 仅容纳纯色 `<rect>` 实心胶囊几何体（结果胶囊与飞行中 / `?active=1` 桥接中的墨滴）；滤镜仅在飞行液滴存在或 `?active=1` 桥接态下启用，其余静止状态移除滤镜保持绝对锐利边缘。窄屏下自动将 `stdDeviation` 调至 `6.8`。
- **Layer 2：锐利前景胶囊 `.gfb-pill`（`z-index: 3`）**：
  - 左侧垂直滚轮计数器 `.gfb-odometer`：十位与个位 `0–9` 竖排滚轴，由固定步长弹簧（`k = 280, d = 25`）驱动，计数 `< 10` 时十位槽宽度平滑折叠至 `0`，右侧跟随 `results`（计数为 `1` 时切 `result`）。
  - 芯片融合后在胶囊内渲染 `1px` 竖分隔线 `.gfb-divider` 与可点击移除的纯文字按钮 `.gfb-merged-btn`（悬停轻微右移 `1.5px` 提示可拉出）。
- **Layer 2b：有机液态描边芯片 `.gfb-chip-row`（`z-index: 2`）**：
  - 3 枚筛选芯片：`Rowing`、`Hiking`、`Cycling`（组合交集计数：空 `24`、`Rowing` `15`、`Hiking` `14`、`Cycling` `16`、`Rowing+Hiking` `9`、`Rowing+Cycling` `10`、`Hiking+Cycling` `8`、全选 `5`）。
  - 每枚描边芯片内嵌 `<svg class="gfb-chip-svg"><path class="gfb-chip-outline"/></svg>`，由闭合三次贝塞尔路径绘制跑道胶囊；指针悬停移动或按压时，弹簧（`k = 280, d = 21`）驱动上下边控制点随指针横坐标产生 ±3px 有机波浪形变，离开后平滑回正并停止 `rAF`。
- **Layer 3：锐利飞行文字层 `.gfb-fly-layer`（`z-index: 4`）**：
  - 在墨滴正上方同步渲染未受 SVG 模糊影响的锐利文字；点击芯片向左射入或向右拉出均由固定步长物理弹簧（`k = 340, d = 27, dt = 1/240`）驱动，附随速度拉伸形变与其余芯片 FLIP 补位。

---

## 4. 无障碍、键盘交互与 URL 确定性状态

- 键盘支持：`Tab` 遍历全部描边芯片与胶囊内已选标签，`Enter` / `Space` 切换融合或拉出，`Escape` 一键释放全部已选筛选（忽略 `e.isComposing`）；提供 `aria-pressed`、`aria-live="polite"` 播报与清晰 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 禁用弹簧与融球滤镜即时切换。
- URL 参数：
  - `?active=1`（或 `?demo=1`）：首枚芯片 `Rowing` 以纯黑墨滴定格在距 `15 results` 胶囊 `7px` 的液态融球桥接瞬间（开启 `#gfb-goo` 形成清晰厚实的双曲凹面黑墨桥、右侧紧跟 `Hiking` 与 `Cycling` 描边芯片、零空转 `rAF`，且点击任意芯片可立即无缝继续交互）。
  - `?filters=rowing,hiking`：初始化已融合筛选。
  - `?static=1`：跳过所有动画直接呈现终态。
  - `?theme=light|dark`：强制浅色或深色主题。
- **主封面参数**：`?active=1`，视口 **`640×400`**（DPR `2` 输出 `1280×800`）。
