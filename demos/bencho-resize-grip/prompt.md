# 液态粘滞调整手柄（Gooey Resize Grip）

极简多行文本输入框与右下角三点式液态粘滞调整手柄（技法借鉴自 Bencho Finds · Gooey resize grip，原设计 Adi，https://bencho.dev/finds/adi-resize-grip）：静止时输入框右下角排列三枚锐利灰点组成直角三角手柄；悬停时圆点微向内收拢提亮并出现微妙融合预兆；按下抓起后三点经固定步长弹簧向心凝聚为一颗饱满亮白的圆润水滴；上下拖拽调整高度时，右下角前导圆紧跟手柄而另外两枚拖尾圆由滞后弹簧牵引拉伸，通过高 DPR Canvas 2D 解析多项式平滑最小距离场（`smin`）实时渲染出零锯齿、带平滑束腰的液态花生/泪滴形变；松手后弹性分裂回三颗锐利圆点。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，顶部注释署名原作者、Finds URL 与 MIT 原创声明），严格还原以下全部布局、精确尺寸、色表、解析 `smin` 元球物理公式与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 加载 Google Fonts：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`
- 字体栈严格限定：`--grg-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 放置 `1px` 不可见预热节点（`position: fixed; left: -9999px; width: 1px; height: 1px; opacity: 0.001; pointer-events: none;`）覆盖 `400`、`500` 两个字重，并配合 `document.fonts.load('400 14px Inter')` / `document.fonts.load('500 13px Inter')` 确保全部字重报告 `loaded`。
- 命名空间严格使用 `.grg-*` 与 `--grg-*`；严禁出现 `--ink*`、`--toast*` 或外链图片/图标。
- 非等宽字体使用 `font-variant-numeric: tabular-nums` 时，必须在 CSS 规则体中保留注释 `/* tnum-checked: Inter verified */`。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆写 `document.documentElement.dataset.theme`（**严禁**读取 `?scheme=`），并监听 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)` 即时重绘 Canvas。
- 静止、弹簧收敛或处于 URL 定格态时必须立即停止 `requestAnimationFrame`（空闲 `0` 空转）。

---

## 2. 配色与双主题

### 浅色主题（默认系统浅色或 `?theme=light`）
- `--grg-bg: #F6F6F8`
- `--grg-field-bg: #FFFFFF`
- `--grg-field-border: #E0E0E6`（悬停 `#C8C8D2`，聚焦/拖拽 `#9A9AA6`）
- `--grg-label: #52525B`
- `--grg-text: #18181B`
- `--grg-placeholder: #8A8A94`
- `--grg-helper: #71717A`
- `--grg-dot-rest: #9A9AA4`、`--grg-dot-hover: #64646E`、`--grg-dot-active: #18181B`
- `--grg-focus: #2563EB`
- `--grg-shadow: 0 1px 2px rgba(15, 18, 28, 0.04)`

### 深色主题（原设计默认氛围，系统深色或 `?theme=dark`）
- `--grg-bg: #111111`
- `--grg-field-bg: #181818`
- `--grg-field-border: #252527`（悬停 `#323236`，聚焦/拖拽 `#48484E`）
- `--grg-label: #9E9EA6`
- `--grg-text: #F2F2F5`
- `--grg-placeholder: #727278`
- `--grg-helper: #6A6A70`
- `--grg-dot-rest: #5B5B60`、`--grg-dot-hover: #8C8C94`、`--grg-dot-active: #DEDEE2`
- `--grg-focus: #60A5FA`
- `--grg-shadow: 0 12px 30px rgba(0, 0, 0, 0.28)`

---

## 3. 精确构图与原创文案（基准封面视口 `640×400`，输出 `1280×800`）

- **舞台 `.grg-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 24px 20px; background: var(--grg-bg); overflow-x: clip;`
- **表单组 `.grg-field`**：`width: min(440px, 100%); display: flex; flex-direction: column;`
  - 顶部标签 `<label class="grg-label" for="grg-input">Release note</label>`：`font: 500 13px/18px var(--grg-font); letter-spacing: -0.008em; color: var(--grg-label); margin: 0 0 8px 0;`
  - 输入框外框 `.grg-box`：`position: relative; width: 100%; border-radius: 14px; background: var(--grg-field-bg); border: 1px solid var(--grg-field-border); box-shadow: var(--grg-shadow);`（`[data-dragging="true"]` 时边框切为 `--grg-field-border-focus`）
    - `<textarea id="grg-input" class="grg-textarea" placeholder="Draft a brief note for the studio..." spellcheck="false"></textarea>`：`display: block; width: 100%; height: 118px; min-height: 96px; max-height: 332px; resize: none; background: transparent; border: 0; outline: 0; padding: 14px 16px 26px 16px; font: 400 14px/22px var(--grg-font); letter-spacing: -0.006em; color: var(--grg-text);`（占位符色 `--grg-placeholder`，`opacity: 1`）
    - 液态手柄 `<button type="button" class="grg-grip" role="slider" aria-label="Resize note height" aria-orientation="vertical" aria-valuemin="96" aria-valuemax="320" aria-valuenow="118">`：
      - `position: absolute; right: 2px; bottom: 2px; width: 34px; height: 34px; background: transparent; border: 0; border-radius: 10px; cursor: ns-resize; touch-action: none;`
      - 内部溢出画布 `<canvas class="grg-grip-canvas">`：`position: absolute; right: -10px; bottom: -10px; width: 60px; height: 60px; pointer-events: none;`
  - 底部辅助栏 `.grg-footer`：`margin-top: 8px; display: flex; align-items: center; justify-content: space-between; gap: 12px;`
    - 左 `.grg-helper`：`Plain text and markdown supported.`（`font: 400 12px/18px var(--grg-font); color: var(--grg-helper);`）
    - 右 `.grg-size`：`118 px`（`font: 400 11.5px/18px var(--grg-font); font-variant-numeric: tabular-nums; /* tnum-checked: Inter verified */ color: var(--grg-helper); opacity: 0.65;`，拖拽或聚焦 `[data-active="true"]` 时切 `opacity: 1; color: var(--grg-label);`）

---

## 4. 解析 `smin` 元球液态形变与弹簧物理

- **Canvas 像素渲染**：`CANVAS_CSS = 60`，`dpr = min(devicePixelRatio || 1, 2)`，锚点 `(ANCHOR_X, ANCHOR_Y) = (41.5, 41.5)`。
- **多项式平滑最小融合**：
  `smin(a, b, k)`: 当 `k <= 0.001` 返回 `min(a, b)`；否则 `h = max(k - abs(a - b), 0) / k`，返回 `min(a, b) - h * h * k * 0.25`。
- **三圆坐标与形变映射**：
  - 静止/悬停间距 `restDist = lerp(6.6, 5.81, hv)`，半径 `restR = lerp(2.05, 2.17, hv)`，三圆相对锚点位于 `(0, 0)`、`(0, -restDist)`、`(-restDist, 0)`。
  - 凝聚态受 `lagLen = hypot(lx, ly)` 与 `align = clamp(lagLen / 4.2, 0, 1)` 控制：
    - `m0 = (0.3, 0.3)`，`m0r = 3.44 - 0.16 * align`
    - `m1 = (lerp(-0.26, 0, align) + lx, lerp(-0.96, 0, align) + ly)`，`m1r = 3.04`
    - `m2 = (lerp(-0.96, 0, align) + lx * 0.98, lerp(-0.26, 0, align) + ly * 0.98)`，`m2r = 2.96`
  - 按 `mg`（`merge` 弹簧值）在静止三圆与凝聚三圆间线性插值出 `c0/c1/c2` 与 `r0/r1/r2`。
  - 融合半径 `kHover = lerp(0.02, 1.38, hv)`，`kMerged = 5.42 + 0.085 * min(lagLen, 11)`，`kBlend = lerp(kHover, kMerged, pow(clamp(mg, 0, 1), 1.42))`。
  - 逐像素在包围盒内评估 `d = smin(smin(d0, d1, kBlend), d2, kBlend)`，以 `alpha = clamp(0.5 - d * dpr, 0, 1)` 写入 `ImageData`，颜色由 `--grg-dot-rest → --grg-dot-hover → --grg-dot-active` 插值。
- **固定步长弹簧（`dt = 1/240`）与交互**：
  - `hover`：`k = 320, c = 26`；`merge`：凝聚 `k = 360, c = 24`，松手分裂 `k = 295, c = 22.5`；`lagX / lagY`：`k = 165, c = 18.5`；`squash`：`k = 300, c = 22`；`height`（双击/键盘平滑重置）：`k = 320, c = 28`。
  - 拖拽时按瞬时指针速度注入 `lagY.target = clamp(-vy * 0.022, -13.5, 13.5)`、`lagX.target = clamp(-vx * 0.014 - sign(vy) * min(abs(vy) * 0.0042, 2.4), -6.5, 6.5)`；越出 `[96, 320]` 施以对数橡皮筋阻力与 `squash` 压扁，松手弹回边界。
  - 支持双击手柄弹簧复位至 `118px`、键盘 `ArrowUp/ArrowDown`（±16px，`Shift` ±40px）/`Home`/`End` 调整并带短暂液滴弹动脉冲，以及 `prefers-reduced-motion: reduce` 无弹簧瞬切降级。

---

## 5. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?state=rest|hover|held|drag`：
  - `rest`：默认 `118px` 三点静止态；
  - `hover`：`hover = 1`；
  - `held`：`hover = 1, merge = 1` 饱满亮白鹅卵石水滴；
  - `drag`（主封面）：自动设定高度 `176px`、`hover = 1, merge = 1, lagX = -2.9, lagY = -8.9`、`box.dataset.dragging = "true"`、`sizeReadout.dataset.active = "true"`，定格对称花生束腰液态拉丝且 `0` 空转 `rAF`。
- `?height=<96..320>`：可选自定义高度覆盖。
- **主封面参数**：`?state=drag&theme=dark`，视口 **`640×400`**（2× 输出 `1280×800`）。
