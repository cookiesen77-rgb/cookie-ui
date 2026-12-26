# 弹性弯曲页内目录导航（Bending Page Nav）

极简留白画布正中的文档页内目录（Page outline）控件（技法借鉴自 Bencho Finds · Bending page nav，原设计 Kevin）：左侧是一条连续的弹性垂直导轨 SVG，8 个目录项各自拥有独立弹簧弯曲通道。选中项将导轨向右优雅顶弯为柔润圆尖弧峰（`>`）并同步把文字向右轻推与加黑；悬停任意非选中项则在灰轨上弯出次级弧峰并微推该行文字；切换选中项时，加粗的电钴蓝活跃指示段以「前导刚猛、拖尾微缓」的弹簧物理**严格沿着同一条实时弯曲曲线 `railX(y)` 滑行**——高速掠过未弯曲的中间行时自然拉直成一道利落蓝杠，抵达目标行瞬间严丝合缝贴合弯弧。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部构图、精确尺寸、色表、连续导轨数学方程、双端追赶弹簧物理与 URL 确定性参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1px` 不可见字体预热节点（`opacity: 0.001`）覆盖 `400 / 500 / 600` 三个字重，确保 `document.fonts` 全部报告 `loaded`。
- 字体栈严格限定：`--bnav-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有自定义类名使用 `.bnav-*`，所有 CSS 变量使用 `--bnav-*`；零外链图与零第三方依赖。
- 仅支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark` 覆盖 `document.documentElement.dataset.theme`，并注册 `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ...)`。
- 所有弹簧收敛后立即停止 `requestAnimationFrame`（静止态 0 空转）。

---

## 2. 配色与深浅双主题

### 浅色主题（原设计默认）
- `--bnav-bg: #FFFFFF`
- `--bnav-fg: #0E0D10`（标题与选中项文字）
- `--bnav-fg-hover: #26262C`（悬停项文字）
- `--bnav-fg-muted: #56565C`（未选中常规项）
- `--bnav-track: #E1E1E4`（连续弹性灰轨）
- `--bnav-accent: #2E74DC`（电钴蓝活跃弧段）
- `--bnav-focus: #2E74DC`

### 深色主题
- `--bnav-bg: #111114`
- `--bnav-fg: #F4F5F8`
- `--bnav-fg-hover: #D4D6DE`
- `--bnav-fg-muted: #8E929E`
- `--bnav-track: #2C2D34`
- `--bnav-accent: #5294F5`
- `--bnav-focus: #60A5FA`

---

## 3. 精确构图与 8 项原创目录（基准封面视口 `640×400`，输出 `1280×800`）

- **舞台 `.bnav-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 20px; background: var(--bnav-bg); overflow-x: clip;`
- **目录容器 `.bnav-nav`**（`<nav aria-labelledby="bnavTitle">`）：
  - 默认（含 `640×400` 封面与手机）：`width: 240px; max-width: 100%; display: flex; flex-direction: column;`
  - 宽屏（`@media (min-width: 900px)`）：`width: 260px;`、标题 `18px/24px; margin-bottom: 18px`、行高 `40px`、字号 `18px`、导轨高度 `320px`、`peakDx = 11.5px`、`labelShift = 10.0px`。
- **标题 `.bnav-title`**：`Page outline`（`font: 600 17px/24px var(--bnav-font); letter-spacing: -0.012em; color: var(--bnav-fg); margin: 0 0 16px 0;`）
- **列表体 `.bnav-body`**：`position: relative; display: flex; width: 100%; touch-action: pan-y;`
  - **左侧连续导轨 SVG `.bnav-rail`**：`position: absolute; left: 0; top: 0; width: 28px; height: 304px; viewBox="0 0 28 304"; overflow: visible; pointer-events: none;`
    - 灰轨 `<path id="bnavTrack">`：`fill: none; stroke: var(--bnav-track); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;`
    - 活跃蓝段 `<path id="bnavActive">`：`fill: none; stroke: var(--bnav-accent); stroke-width: 2.75; stroke-linecap: round; stroke-linejoin: round;`
  - **8 项列表 `.bnav-list`**：`list-style: none; margin: 0; padding: 0 0 0 28px; width: 100%; display: flex; flex-direction: column;`
    - 单行按钮 `.bnav-item`：`height: 38px; width: 100%; padding: 0 6px 0 0; display: flex; align-items: center; background: transparent; border: 0; border-radius: 6px; font: 400 17px/1 var(--bnav-font); letter-spacing: -0.008em; color: var(--bnav-fg-muted); text-align: left; cursor: pointer;`
    - 选中态 `[aria-current="true"]`：`color: var(--bnav-fg); font-weight: 500;`；次级悬停态 `.is-hovered`：`color: var(--bnav-fg-hover);`。
    - 内部 `<span class="bnav-label">` 实时绑定 `transform: translateX(${(bend[i] * labelShift).toFixed(2)}px)`（默认 `labelShift = 9.2px`）。
- **8 个原创目录项**（索引 `0..7`）：
  0. `Type`
  1. `Surfaces`
  2. `Stroke`
  3. `Glyphs`（默认选中 `active = 3`）
  4. `States`
  5. `Principles`
  6. `Legibility`
  7. `Variables`

---

## 4. 连续弹性弯折曲线与贴轨滑行物理

- **几何常量（基准 `rowH = 38px`）**：
  - `BASE_X = 3`、`totalH = 8 * rowH = 304`、`cy[i] = (i + 0.5) * rowH`
  - 弯折峰偏 `peakDx = 10.5`（宽屏 `11.5`）、单峰半跨 `halfSpan = rowH * 0.68`（`25.84px`）、活跃蓝段半长 `segHalf = rowH * 0.62`（`23.56px`，总高约 `47.1px`）、次级悬停系数 `HOVER_BEND = 0.58`。
- **C¹ 连续圆尖弯折核函数**：
  ```js
  function bump(dy, span) {
    const u = Math.abs(dy) / span;
    if (u >= 1) return 0;
    return Math.pow(0.5 * (1 + Math.cos(Math.PI * u)), 1.35);
  }
  function railX(y) {
    let dx = 0;
    for (let i = 0; i < 8; i++) {
      if (bend[i] > 0.0005) dx += peakDx * bend[i] * bump(y - cy[i], halfSpan);
    }
    return BASE_X + dx;
  }
  ```
- **共享路径重绘**：按 `SAMPLE_STEP = 1.5px` 从 `y = 2` 采样到 `totalH - 2` 生成 `#bnavTrack`，再对完全相同的 `railX(y)` 在 `[segTop, segBot]` 窗口内采样生成 `#bnavActive`。
- **固定步长物理弹簧（`dt = 1/240`）**：
  - 每项节点 `bend[i]`：`k = 290, c = 24`，目标值：选中项 `1.0`、非选中悬停/键盘聚焦预览项 `0.58`、其余 `0.0`。
  - 活跃蓝段窗口 `[segTop, segBot]` 具方向前导/拖尾拉伸：向下切换时 `segBot` 用 `k = 360, c = 28` 领跑、`segTop` 用 `k = 230, c = 24` 紧随；向上切换时互换。全部误差 `< 0.001` 且速度 `< 0.005` 立即停帧。
- **交互**：点击切选中项；`@media (hover: hover) and (pointer: fine)` 悬停触发次级灰弯，移出归零；支持触屏或沿导轨按住纵滑擦洗；`↑ / ↓ / Home / End` 键盘移动焦点并支持 `Enter / Space` 选定；`prefers-reduced-motion: reduce` 直接落定几何保留 `120ms` 变色。

---

## 5. URL 确定性截图参数

- `?theme=light|dark`：强制浅/深主题。
- `?active=0..7`：选中索引（默认 `3` 即 `Glyphs`）。
- `?hover=0..7`：定格次级悬停灰弯索引（如 `5` 即 `Principles`）。
- `?travel=<float>`：将蓝段窗口中心定格于指定浮点索引以验证中途滑行拉直态。
- **主封面参数**：`?active=3&hover=5&theme=light`，视口 **`640×400`**（2× 输出 `1280×800`）。
