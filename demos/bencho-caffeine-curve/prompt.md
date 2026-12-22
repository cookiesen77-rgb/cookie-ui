# Prompt · 咖啡因半衰期点阵曲线（Caffeine Half-Life Curve）

> 技法参考 Bencho Finds「Caffeine Curve」（原设计 Charles Postiaux，`https://bencho.dev/finds/postiauxcharles-caffeine-curve`）：只借鉴「单室药代动力学吸收-半衰期衰减曲线 + 吸收脉冲亮柱与半色调点阵渲染 + 可拖拽摄入时间圆点与电光蓝选中羽流 + 睡眠残留与最晚摄入时刻计算」的结构与视觉编排；标题、文案、剂量参数全部自拟，代码自写，MIT。

做一个单文件 HTML，居中展示一张 `560×352` 的咖啡因体内负荷点阵曲线卡片：标题与剂量汇总、带半衰期点阵的 24 小时药代曲线、峰值标注、睡眠 23:00 剩余量竖线、50 mg 阈值虚线、底部可拖拽剂量圆点句柄、悬停游标读数，以及底部最晚摄入时刻建议。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；通过 `<head>` 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 双主题配色（正文与辅助文字对比度均 ≥ 4.5:1）：
  - **浅色（默认）**：`--stage: #f3f3f4; --slab: #ffffff; --on: #17181a; --muted: #575b63; --hairline: rgba(23, 24, 26, 0.12); --border: rgba(23, 24, 26, 0.08); --accent: #2563eb; --focus: #2231dd`，卡片阴影 `0 1px 2px rgba(23, 24, 26, 0.04), 0 8px 24px rgba(23, 24, 26, 0.05)`。
  - **深色（`prefers-color-scheme: dark`）**：`--stage: #111113; --slab: #16171a; --on: #f4f4f6; --muted: #9398a3; --hairline: rgba(244, 244, 246, 0.16); --border: rgba(244, 244, 246, 0.09); --accent: #3b82f6; --focus: #8f98ff`，卡片阴影 `0 1px 2px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.4)`。
- 卡片容器宽 `min(560px, calc(100vw - 24px))`，`min-height: 352px; padding: 20px 22px 18px; border-radius: 18px; border: 1px solid var(--border); background: var(--slab)`，纵向 flex、`justify-content: space-between; gap: 10px`。桌面 `1440`、组件 `640`、手机 `390` 均无横向溢出。
- 弹簧写法：`a = k·(目标 − x) − c·v`（`k = 280, c = 26`），固定小步长积分，所有弹簧收敛后停止 `requestAnimationFrame`；`prefers-reduced-motion: reduce` 时直达终态。

## 结构与排版
1. **顶部头部（Header）**：左右两端对齐。
   - 左上标题：`CAFFEINE LOAD`（`JetBrains Mono 500 13px/18px; letter-spacing: 0.06em; color: var(--on)`）。
   - 标题下方副行：`3 DOSES · 270 MG · HALF-LIFE 5H`（`JetBrains Mono 400 11px/16px; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; color: var(--muted)`；单剂显示 `1 DOSE`）。
   - 右上轻量重置钮：`Reset`（`Inter 500 11px`，高 `24px`，`padding: 0 8px`，圆角 `6px`，透明底、`color: var(--muted)`，悬停淡灰底 + `var(--on)`，按下 `scale(0.96)`）。
2. **主图表区（Plot Stage）**：
   - 宽 `100%`（桌面 `516px`），高 `232px`，`position: relative`。
   - 内含高分 `<canvas>`（按 `devicePixelRatio` 渲染，初始 `width="0" height="0"` 并在 `ResizeObserver` 中按容器实际尺寸更新）+ 刻度层 + 句柄按钮层。
   - 时间窗口为 24 小时：`06:00` 至次日 `06:00`（`t ∈ [6, 30]` 小时）。画布左右边距 `xLeft = 12px`、`xRight = width - 28px`（右侧留 `28px` 给 `50` 阈值标签）。
   - 横轴基线在 `y = 186px`（`1px` 实线，`--hairline`），每隔 3 小时向下画 `4px` 短刻度（共 9 根：06, 09, 12, 15, 18, 21, 00, 03, 06）。大刻度 `06`、`12`、`18`、`00`、`06` 标注在 `y = 219px`（`JetBrains Mono 400 10px`，`--muted`，水平居中）。
   - 剂量圆点句柄轨在 `y = 198px`：每个句柄是 `28×28` 透明 `<button role="slider">`，中心 `10×10` 实心圆点。未选中圆点为 `color-mix(in srgb, var(--on) 85%, var(--slab))`；选中圆点为 `var(--accent)` 并带 `0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent)` 光环。
   - 选中句柄正下方 `y = 206px` 显示该剂时间 `HH:MM`（`JetBrains Mono 500 10px; color: var(--accent)`）。当某大刻度文字与该选中时间水平距离 `< 26px` 时，将对应大刻度淡化至 `opacity: 0.18` 避免文字叠压。
3. **底部栏（Footer）**：左右两端对齐。
   - 左侧建议结论（`JetBrains Mono 500 11px/16px; letter-spacing: 0.04em; color: var(--on)`）：
     - 若 `C(23:00) <= 50`：`CLEAR FOR SLEEP · UNDER 50 MG`；
     - 否则保持其余剂量不变，从最后一剂当前时刻向下按 15 分钟步长找最晚使 `C(23:00) <= 50` 的时间：找到则显示 `LAST DOSE BY HH:MM`（默认 `08:00, 11:00, 12:15` 下为 `LAST DOSE BY 11:45`）；若移除最后一剂后 `C(23:00)` 仍 `> 50` 则显示 `OVER 50 MG EVEN WITHOUT LAST DOSE`。
   - 右侧操作提示（`Inter 400 10px/16px; color: var(--muted)`）：桌面显示 `Drag dots · Click chart to add`，窄屏（`< 460px`）缩写为 `Drag · Click`。

## 药代动力学模型
- 每剂固定 `D = 90 mg`，半衰期 `5h`（消除速率常数 $k_e = \ln 2 / 5 \approx 0.138629\text{ h}^{-1}$），吸收速率常数 $k_a = 2.75\text{ h}^{-1}$（单剂达峰约 48 分钟）。
- 单剂在摄入后 $\Delta t = t - t_i > 0$ 小时的浓度：
  $$c_i(t) = 90 \cdot \frac{k_a}{k_a - k_e}\left(e^{-k_e \Delta t} - e^{-k_a \Delta t}\right)$$
- 总浓度 $C(t) = \sum c_i(t)$。默认 3 剂时间：`08:00`、`11:00`、`15:30`，默认选中第 0 剂（`08:00`）。
- 纵轴范围：`0 mg` 在 `y = 180px`，`yMax` 在 `y = 36px`（绘图有效高 `144px`）。常规 `yMax = 250 mg`；若全局峰值 `> 235 mg`，平滑扩至 `peak × 1.12`。

## 半衰期点阵与标注绘制
1. **点阵网格**：
   - 正交均匀网格，步距 `pitch = 4.5px`（每列间距 `4.5px`，每行间距 `4.5px`）。每列维护总浓度 `c`、吸收脉冲强度 `surge`、选中剂羽流包络 `selEnv` 的弹簧状态。
   - 仅在曲线下方（$m \le C$）绘圆点：
     - **衰减尾（普通区）**：按归一化高度 $u = m / \max(C, 1)$ 编码点径与透明度——半径 `0.55–1.35px`，透明度 `0.09–0.48`，靠近顶部轮廓更清晰、靠近基线逐渐细淡。
     - **吸收脉冲光柱（Surge）**：每剂摄入后上升段（按单剂正导数 $dc_i/dt / 130$ 及达峰后 0.65h 余辉计算），将对应高度区间（该剂之前累积基底之上至总曲线）的点径显著放大至 `1.9–2.0px`（直径约 `3.9px`，几乎贴合 4.5px 格距），不透明度提升至 `0.94`，形成每个剂量摄入后清晰醒目的明亮垂直圆点光柱；摄入瞬间左侧边缘点向下延伸至基线。
     - **选中剂量电光蓝羽流**：当前选中剂量的吸收上升段及达峰后约 1.25h 内的上部区域（该剂贡献区间），按 `selEnv` 将圆点颜色从 `--on` 平滑插值至 `--accent`（浅色 `#2563eb` / 深色 `#3b82f6`），形成醒目的蓝色吸收羽流。
2. **垂直点状引线**：每个句柄中心向上画竖直点线（半径 `0.8px`、间距 `4px`）直达该剂吸收起点；选中剂用 `--accent`（opacity 0.72），其余用 `--on`（opacity 0.24）。
3. **50 mg 水平虚线**：在 `y = mgToY(50)` 横穿绘图区画虚线（`setLineDash([2, 4])`），右侧 `xRight + 7px` 处标 `50`（`JetBrains Mono 400 10px; --muted`）。
4. **峰值标注（PEAK）**：在全局最高点 `(tPeak, cPeak)` 上方画 `22px` 细竖线，竖线右侧 `6px` 排两行：`PEAK 192 MG`（`JetBrains Mono 500 11px; --on`）与 `13:04`（`JetBrains Mono 400 10px; --muted`）；若靠近睡眠线 `< 96px` 自动向左避让。
5. **睡眠参考线（SLEEP 23:00）**：在 `t = 23.0` 画 `1px` 实竖线（`y = 32px` 至 `y = 182px`），顶端右侧 `6px` 排两行：`SLEEP 23:00`（`JetBrains Mono 500 11px; --on`）与 `XX MG REMAINING`（`JetBrains Mono 400 10px`，超 50mg 用 `--on`，否则 `--muted`）。
6. **悬停游标读数**：指针位于绘图区（或通过 `?hover=HH:MM` 定格）时，在曲线上 `(tHover, C(tHover))` 画直径 `6px` 的实心圆点（`--on`），右侧 `9px` 处（靠右边界则翻到左侧）带柔和卡片底色衬垫显示 `18:00 · 102 MG`（`JetBrains Mono 500 11px; --on`）。

## 交互与无障碍
- 拖拽句柄：水平拖动实时调整摄入时间（`06:00`–`23:00`，1 分钟精度），自动选中并弹簧更新曲线与全部数值。
- 点击绘图区空白处（距已有句柄 `> 16px`）：在该时间点新增 1 剂（最多 6 剂）并选中。
- 双击句柄、右键句柄，或键盘聚焦句柄按 `Delete` / `Backspace`：移除该剂（最少保留 1 剂）。
- 键盘操控：句柄支持 `Tab` 聚焦、`←/→` 微调 ±15 分钟、`Shift + ←/→` 微调 ±5 分钟；`:focus-visible` 显示 `2px solid var(--focus)` 外环；增删与变更写入 `aria-live="polite"`。

## 截图定格参数
- `?doses=08:00,11:00,12:15`：覆盖默认剂量时间列表（逗号分隔 `HH:MM`）。
- `?select=2`：指定初始选中的剂量索引（0-based）。
- `?hover=18:00`：定格悬停游标在该时间点并展示 `18:00 · 102 MG` 读数。
- 封面截图使用视口 `640×400`（2× 输出 `1280×800`）、query `?doses=08:00,11:00,12:15&select=2&hover=18:00`，首屏同步直达稳态。
