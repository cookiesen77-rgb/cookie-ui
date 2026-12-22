# 3D 纬度点阵全球节点监控卡（Edge Nodes · 3D Dot-Matrix Globe）

借鉴 Bencho Finds「Planet」（原设计 Khalid，`https://bencho.dev/finds/khaliddevlog-planet`）的交互式 3D 点阵地球与多区域状态联动技法：双层嵌套监控卡片左侧承载可拖拽、滚轮旋转与按钮步进的 Canvas 2D 纬度环点阵地球（含真实大洲矢量陆地轮廓、10 枚全球状态针、活跃节点厚光环与浮动城市气泡），右侧联动展示实时状态文案、基线对齐的等宽延迟读数与 2×5 节点矩阵。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、尺寸、色表、陆地矢量点阵、物理弹簧与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 加载 Google Fonts `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置一个不可见 1px `font-weight: 600` 预载字符确保即使初始落在离线节点时 `Inter 600` 也保持 `loaded`。
- 字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--fg-*` / `--shell-*` / `--well-*` / `--globe-*` / `--status-*` 等语义命名，严禁空声明。
- `.shell-counter` 与 `.latency-num` 开启 `font-variant-numeric: tabular-nums` 时附 `/* tnum-checked: Inter 纯数字无分隔符撑开 */`。

---

## 2. 视口、双层嵌套卡片布局与响应式

- 封面视口：`960×600`（缩放 1.333× 输出 `1280×800`）。
- `.stage` 全屏居中（`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 20px 12px;`）。
- **外层壳卡片 `.shell-card`**：
  - `width: min(740px, calc(100vw - 24px)); border-radius: 18px; padding: 0 8px 8px 8px; background: var(--shell-bg); border: 1px solid var(--shell-border); box-shadow: var(--shell-shadow);`
- **顶部标题条 `.shell-header`**：
  - `height: 52px; padding: 0 18px; display: flex; align-items: center; justify-content: space-between;`
  - 左标题：`Edge Nodes`（`15px / 500 / ls -0.01em`，`--fg-primary`）
  - 右统计：`7 of 10 online`（`13.5px / 400`，`--fg-muted`，`tabular-nums`）
- **内层下凹内容井 `.inner-well`**：
  - `border-radius: 12px; background: var(--well-bg); border: 1px solid var(--well-border); padding: 28px 30px 26px 26px;`
  - 桌面两栏：`display: grid; grid-template-columns: 272px minmax(0, 1fr); gap: 34px; align-items: center;`
  - 窄屏重排（`@media (max-width: 680px)`）：切为单栏（`grid-template-columns: minmax(0, 1fr); gap: 22px; padding: 22px 16px 20px`），地球缩至 `224×224`，确保 `1440×900`、`960×600` 与 `390×844` 均**零横向滚动**。

### 左栏：3D 点阵地球 + 分段旋转胶囊
- 画布容器 `.globe-stage` 与 `<canvas class="globe-canvas">`：`264px × 264px`（球体半径 `R = 115px`）。
- 底部居中分段旋转控制胶囊 `.spin-pill`（`margin-top: 14px; width: 84px; height: 34px; border-radius: 10px; background: var(--ctrl-bg); border: 1px solid var(--ctrl-border); display: inline-grid; grid-template-columns: 1fr 1fr; overflow: hidden;`）：
  - 左钮 `←`（西旋）、右钮 `→`（东旋），中间 `1px` 竖隔线，内嵌 `14×14` 线性箭头 SVG。

### 右栏：状态读数头 + 2×5 节点矩阵
- **读数头 `.readout-header`**（`display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid var(--divider);`）：
  - 左侧两行：上行节点名（`13px / 400`，`--fg-muted`，`margin-bottom: 5px`），下行状态文案（`15.5px / 500 / ls -0.01em`，`--fg-primary`）：
    - `healthy` → `Responding normally`
    - `slow` → `Elevated latency`
    - `down` → `Not responding`
  - 右侧读数（`display: flex; align-items: baseline; gap: 4px;`）：
    - 在线/偏慢：大数字 `30px / 600 / lh 1 / ls -0.03em`（`tabular-nums`）+ `ms` 单位（`13px / 400`，`--fg-muted`）；
    - 离线：宽 `24px × 2.5px` 圆角横杠（`border-radius: 2px; background: var(--fg-primary)`）。
- **2×5 节点网格 `.node-grid`**（`margin-top: 16px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: repeat(5, auto); grid-auto-flow: column; gap: 6px 12px;`）：
  - 每项 `<button class="node-btn">`：`padding: 8.5px 12px; border-radius: 9px; gap: 10px; border: 1px solid transparent;`
  - 左侧 `6.5px` 状态圆点 + 城市名（`13.5px / 400`，`--fg-secondary`）；选中态 `aria-pressed="true"` 叠底 `--row-active-bg` 与 `--row-active-border`，文字转为 `500` 字重与 `--fg-primary`。

---

## 3. 10 个原创全球节点数据（严格 2 列 × 5 行顺序）

- **左列（1–5）**：
  1. `Reykjavik`（`id: "reykjavik"`, lat `64.15`, lon `-21.94`, `healthy`, `34 ms`）
  2. `Cape Town`（`id: "capetown"`, lat `-33.92`, lon `18.42`, `slow`, `386 ms`）
  3. `Tokyo`（`id: "tokyo"`, lat `35.68`, lon `139.65`, `healthy`, `42 ms`）*（默认选中）*
  4. `Bangkok`（`id: "bangkok"`, lat `13.76`, lon `100.50`, `healthy`, `58 ms`）
  5. `Toronto`（`id: "toronto"`, lat `43.65`, lon `-79.38`, `healthy`, `39 ms`）
- **右列（6–10）**：
  6. `Zurich`（`id: "zurich"`, lat `47.37`, lon `8.54`, `healthy`, `29 ms`）
  7. `Bengaluru`（`id: "bengaluru"`, lat `12.97`, lon `77.59`, `healthy`, `64 ms`）
  8. `Melbourne`（`id: "melbourne"`, lat `-37.81`, lon `144.96`, `down`, `null`）
  9. `Santiago`（`id: "santiago"`, lat `-33.45`, lon `-70.67`, `healthy`, `76 ms`）
  10. `Seattle`（`id: "seattle"`, lat `47.61`, lon `-122.33`, `slow`, `318 ms`）

---

## 4. 深浅双主题色表

支持 `prefers-color-scheme: dark` 与 `?theme=light|dark` / `?scheme=light|dark`。

### 浅色主题（默认封面）
- `--stage-bg: #F2F2F4`、`--shell-bg: #FFFFFF`、`--shell-border: rgba(17,17,19,0.08)`、`--shell-shadow: 0 18px 40px -12px rgba(17,17,19,0.08), 0 2px 6px rgba(17,17,19,0.04)`
- `--well-bg: #F8F8FA`、`--well-border: rgba(17,17,19,0.06)`、`--divider: rgba(17,17,19,0.075)`
- `--fg-primary: #111113`、`--fg-secondary: #5C5C66`、`--fg-muted: #767680`
- `--row-active-bg: #ECECF0`、`--row-active-border: rgba(17,17,19,0.06)`、`--row-hover-bg: rgba(17,17,19,0.04)`
- `--ctrl-bg: #FFFFFF`、`--ctrl-border: rgba(17,17,19,0.10)`、`--ctrl-hover: #F1F1F4`
- 地球：`--globe-center: #E8E8EE`、`--globe-edge: #F4F4F7`、`--globe-rim: rgba(17,17,19,0.09)`、`--globe-dot-rgb: 38, 38, 46`、`--globe-pin-ring: #F5F5F8`、`--stem-color: rgba(17,17,19,0.30)`
- 气泡：`--tooltip-bg: #18181B`、`--tooltip-fg: #F8F8FA`、`--tooltip-border: rgba(255,255,255,0.10)`
- 状态色：`--status-ok: #16A34A`、`--status-slow: #E5850B`、`--status-down: #DC2626`、`--focus-ring: #2563EB`

### 深色主题
- `--stage-bg: #0F0F10`、`--shell-bg: #19191B`、`--shell-border: rgba(255,255,255,0.065)`、`--shell-shadow: 0 24px 56px -12px rgba(0,0,0,0.65), 0 4px 12px rgba(0,0,0,0.45)`
- `--well-bg: #141416`、`--well-border: rgba(255,255,255,0.055)`、`--divider: rgba(255,255,255,0.065)`
- `--fg-primary: #F3F3F5`、`--fg-secondary: #8E8E96`、`--fg-muted: #707078`
- `--row-active-bg: rgba(255,255,255,0.065)`、`--row-active-border: rgba(255,255,255,0.045)`、`--row-hover-bg: rgba(255,255,255,0.035)`
- `--ctrl-bg: #18181A`、`--ctrl-border: rgba(255,255,255,0.085)`、`--ctrl-hover: #222226`
- 地球：`--globe-center: #212125`、`--globe-edge: #151517`、`--globe-rim: rgba(255,255,255,0.075)`、`--globe-dot-rgb: 218, 218, 226`、`--globe-pin-ring: #151518`、`--stem-color: rgba(255,255,255,0.36)`
- 气泡：`--tooltip-bg: #232327`、`--tooltip-fg: #F4F4F6`、`--tooltip-border: rgba(255,255,255,0.11)`
- 状态色：`--status-ok: #22C55E`、`--status-slow: #F59E0B`、`--status-down: #EF4444`、`--focus-ring: #60A5FA`

---

## 5. Canvas 2D 3D 点阵地球渲染与交互

1. **内嵌真实世界大陆矢量轮廓**：内置覆盖北美、格陵兰、冰岛、南美、欧亚大陆、英伦/北欧、非洲、马达加斯加、印度/斯里兰卡、日本三岛、东南亚/印尼、澳大利亚/新西兰与南极洲的多边形（含黑海/里海/波罗的海水域扣除），确保无需任何外链资源即可绘出高度可辨的真实地球大陆。
2. **纬度环均匀采样**：纬度从 `-81°` 到 `+81°` 每 `3.0°` 一环，每环按 `round((360 * max(0.16, cos(lat))) / 3.05)` 均匀采点并过滤陆地，共约 `2,900` 个 3D 单位球向量。
3. **正交投影与景深**：
   - 球面底盘径向渐变（中心偏移 `(-0.22R, -0.22R)`）+ `1px` `--globe-rim` 轮廓线；
   - 绕 Y 轴旋 `-rotLon` 再仰俯 `rotLat`，剔除 `z <= -0.03` 的背面点；前景深度 `depth = clamp((z + 0.03) / 1.03, 0, 1)`，点半径 `0.68 + 0.56 * depth^0.72` px，透明度 `0.08 + 0.80 * depth^0.84`。
4. **状态针、活跃光环与气泡**：
   - 非活跃可见针：`6.2px` `--globe-pin-ring` 隔离底圈 + `4.6px` 状态实心圆；地平线边缘（`z ∈ [-0.05, 0.13]`）柔和渐隐。
   - 活跃可见针：外部呼吸波环（`r: 12.5 → 18px`，`alpha: 0.22 → 0.06`）、`12.6px` 隔离底圈、`r = 10.4px` 线宽 `4px` 半透明状态厚光环（`alpha: 0.30`）、`5.2px` 亮核心；上方以 `7px` 细竖线连接圆角深色气泡（高 `23px`、圆角 `6.5px`、`padding: 0 9.5px`、`500 11.5px Inter`，靠顶边自动向下翻转且左右限幅在画布内）。
5. **交互与弹簧物理（`k = 110, c = 20`）**：
   - 点击右侧任意节点或直接点击地球上可见针点：按经度最短弧差值平滑弹簧旋转至目标区域，同时读数头做 `150ms` 轻微纵向淡切；
   - 指针拖拽地球实现 1:1 轨迹球旋转（`0.42 deg/px`，俯仰限幅 `[-62°, +62°]`）并带松手惯性滑行；
   - 地球上**鼠标滚轮 / 触控板滚动**按 `0.28 deg/px` 平滑驱动经度弹簧旋转；
   - 底部 `←` / `→` 单击步进 `±55°`，长按超过 `170ms` 连续旋转（`115 deg/s`）；画布聚焦时支持方向键旋转；
   - `prefers-reduced-motion: reduce`：停用呼吸波与弹簧过冲，切换节点直接定位。

---

## 6. URL 截图定格参数

- `?region=tokyo&lon=98&lat=24`（**主封面截图参数**）：选中 `Tokyo`，镜头定格于经度 `98°`、纬度 `24°`，半球清晰呈现欧亚大陆、印度、东南亚、日本、澳大利亚与边缘欧洲/非洲，活跃 `Tokyo` 翡翠绿光环与 `Tokyo` 气泡悬于右侧，同时可见 `Zurich`、`Reykjavik`、`Bengaluru`、`Bangkok` 与 `Melbourne`（红点）状态针，右侧展示 `Tokyo / Responding normally / 42 ms` 及高亮选中的 `Tokyo` 行。
- `?region=capetown`：展示 `Cape Town / Elevated latency / 386 ms` 琥珀色光环态。
- `?region=melbourne`：展示 `Melbourne / Not responding / —` 红色离线态。
- `?theme=light|dark`：强制浅/深主题。
