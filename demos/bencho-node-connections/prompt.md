# 发光能量流节点连线编辑器（Energy Node Editor Connections）

微点阵画布上的三节点能源路由连线编辑器（技法参考 Bencho Finds · *Node editor connections*，原设计 Anuar D.，风力发电源、缓冲储能与算力机柜设定 100% 原创自写）：3 张工程风暗色/浅色节点卡片通过高分 Canvas 2D 多层电浆发光三次贝塞尔线缆相连；点击底部 `▶ Send pulse [Space]` 或按 `Space` 发送洋红→电紫高能脉冲光弹依次沿连线穿梭，点亮途经节点发光边框、推进缓冲电量格并激活终端算力机柜的 `6.8 kW` 大读数与 20 根均衡柱状条；支持自由拖拽任意节点卡片、切换中节点 `Store / Relay / Hold` 路由模式、以及直接从端口拔断并拖拽自由发光电弧重新吸附连接。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），严格还原以下节点布局、双主题配色、电浆贝塞尔连线与脉冲状态机及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500` 并调用 `document.fonts.load`。
- 字体栈：`--ncon-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--ncon-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.ncon-*`，CSS 变量用 `--ncon-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 规则内必须附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Node editor connections」（Anuar D.，`https://bencho.dev/finds/anuar-node-connections`）与原创 MIT 声明。
- 静止态、脉冲流转结束与 URL 定格态严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘 Canvas 连线。

- **深色主题（主封面使用 `?theme=dark`）**：
  - `--ncon-stage: #050508`（配 `22px` 间距微点阵 `rgba(255, 255, 255, 0.09)`）、`--ncon-node: #0D0F14`、`--ncon-node-border: rgba(255, 255, 255, 0.09)`、`--ncon-sub: #13161F`、`--ncon-fg: #F4F5F8`、`--ncon-muted: #82899C`
  - `--ncon-bar-off: #1C202D`、`--ncon-bar-hi: #3B82F6`、`--ncon-cell-on: #F4F6FC`、`--ncon-cell-off: #1B1F2B`、`--ncon-mode-active-bg: rgba(59, 130, 246, 0.18)`、`--ncon-mode-active-border: rgba(96, 165, 250, 0.44)`、`--ncon-mode-active-fg: #93C5FD`、`--ncon-action-bg: #101218`、`--ncon-key-bg: #1B1E28`
- **浅色主题**：
  - `--ncon-stage: #F4F5F9`（配 `22px` 微点阵 `rgba(15, 23, 42, 0.11)`）、`--ncon-node: #FFFFFF`、`--ncon-node-border: rgba(15, 23, 42, 0.10)`、`--ncon-sub: #F4F6FB`、`--ncon-fg: #14161F`、`--ncon-muted: #5A6278`、`--ncon-cell-on: #1E293B`、`--ncon-cell-off: #E5E9F2`、`--ncon-action-bg: #FFFFFF`、`--ncon-key-bg: #EEF1F8`

---

## 3. 精确构图、三节点数据与电浆连线（基准 `1280×800`）

- **舞台 `.ncon-stage`**：`width: 100%; min-height: 100svh; position: relative;` 铺设 `22×22px` 径向点阵背景，内嵌满屏 2× DPR 连线与脉冲 `<canvas>`。
- **桌面端默认三节点阶梯定位**（`1280×800` 下，`marginX = round(vw * 0.105) ≈ 134px`；`≤ 720px` 移动端切换为居中纵向三节点堆叠 + 竖向贝塞尔连线）：
  1. **Node 1 · `Wind turbine`**（宽 `248px`，`left ≈ 134px, top ≈ 25.5% = 204px`，圆角 `14px`）：
     - 顶栏：琥珀状态点 `#F59E0B` + `Wind turbine` + 右侧 `6 blades`；
     - `OUTPUT` 双格：`Flow` **`5.4 kW`** | `Wind speed` **`11.2 m/s`**；
     - `TODAY` **`24.8 kWh`** + 10 根圆角产出柱（第 7 根高亮电蓝 `#3B82F6`）；
     - 右缘输出端口圆点 `out-1`。
  2. **Node 2 · `Grid buffer`**（宽 `256px`，`left ≈ (vw - 256) * 0.485 ≈ 497px, top ≈ 46.5% = 372px`）：
     - 顶栏：翠绿状态点 `#22C55E` + `Grid buffer` + 右侧 `16.0 kWh`；
     - `MODE` 三档按钮：`Store` / `Relay`（默认高亮）/ `Hold`；
     - `RESERVE` + 右侧百分比（待机 `68%` 8 格亮；`routing` `72%` 第 9 格粉紫闪框；`transfer/active` `75%` 9 格亮）+ 12 格圆角电量方块；
     - 底行状态：`Standby` / `Routing` / `Ready` + 水平细指示进度线；
     - 左右各 1 个端口圆点 `in-2`、`out-2`。
  3. **Node 3 · `Compute rack`**（宽 `268px`，`left ≈ vw - 134 - 268 = 878px, top ≈ 28.5% = 228px`）：
     - 顶栏：电蓝状态点 `#4F7CFF` + `Compute rack` + 右侧 `Bay 04`；
     - 居中圆环闪电 SVG 图标 + 大功率读数（待机 `0.0 kW` / `Awaiting power`；通电激活 **`6.8 kW`** / `Supplying rack, 64% of 85%`，`tabular-nums /* tnum-checked */`）；
     - 20 根均衡柱状条（待机低矮暗色；激活呈冰蓝渐变波峰长高）；
     - 底行左：`Not drawing` / `Est. 1 h 18 min`；底行右：`Idle` / 翠绿 **`Active`**；
     - 左缘输入端口圆点 `in-3`。
- **多层电浆发光贝塞尔连线与脉冲光弹**：
  - 水平切线三次贝塞尔曲线连接 `out-1 → in-2` 与 `out-2 → in-3`（控制点外延 `max(64, |dx| * 0.48)`）；叠绘宽外晕、蓝紫霓虹中层与高亮细白芯。
  - 点击底部悬浮指令胶囊（距底 `28px` 居中，包含 `▶ Send pulse` + 等宽键帽 `Space` + `Reset`）或按 `Space` 时，洋红→紫罗兰→白芯高能光弹用 `680ms` 沿 Edge 1 飞抵 Node 2 触发粉紫边框辉光，若处于 `Relay` 模式且 Edge 2 已连则继续用 `680ms` 沿 Edge 2 飞抵 Node 3 点亮紫蓝发光外框与 `6.8 kW Active` 态，结束后停止 `rAF`。
  - 支持拖动节点标题栏移动位置，以及按住端口拔断/拖出悬空发光线缆并磁吸重连（`detached=1` 冻结在 Edge 1 悬空电弧态）。

---

## 4. URL 确定性参数

- `?pulse=idle|routing|transfer|active`（默认 `active`；`transfer` 冻结在 Edge 2 中段 `56%` 粉紫脉冲光弹 + Node 3 激活紫蓝外框与 `6.8 kW` 柱状条；`routing` 冻结在 Edge 1 末端 + Node 2 粉紫辉光）
- `?mode=store|relay|hold`（默认 `relay`）
- `?detached=0|1`（默认 `0`）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?pulse=transfer&theme=dark`，视口 **`1280×800`**（DPR 1）。
