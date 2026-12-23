# 立体硬币叠堆积分互换（Credit Stack Swap）

移动端三阶段积分互换微交互（技法参考 Bencho Finds · *Coin stack swap*，原设计 Sasha，强制中性化为虚构工作室算力积分 `ARC / VLT / NRD`，零真实代币、ETF、券商与美元文案）：居中窄边移动机壳内包含三个无缝衔接阶段——① 底部兑换抽屉（双积分圆徽选择器、180° 旋转换向钮、超大等宽滚轮数值、41 格触感标尺拨条与换算预估），② 核心 **3D 立体银边硬币叠堆抛物翻转互换**（左侧 8 枚立体圆柱 `ARC` 硬币逐枚沿高耸抛物弧跃起、空中绕三维倾斜轴翻转 180° 蜕变为钴蓝 `VLT` 落叠至右侧并带落地回弹），③ 完成回执页（重叠双徽、三步状态时间轴与摘要卡）。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下结构、双主题配色、3D 硬币圆柱绘制参数与 URL 确定性定格态。

---

## 1. 字体、命名与强制中性化门禁

- **强制中性化**：仅使用三组虚构工作室算力积分池与原创几何徽标，严禁出现任何真实股票/ETF/代币/券商或 `$` 符号：
  - `ARC`（Arc Compute）：酒红币面 `#8C2D3D`（亮 `#AF3C50`、暗 `#631D29`），双切几何拱门 `A` 徽标，汇率基数 `1.00`
  - `VLT`（Volt Render）：电光钴蓝币面 `#3B3CEB`（亮 `#5D5FFF`、暗 `#2627B5`），三折电流波纹徽标，汇率 `1.42`（`2,500 ARC → 3,550.0 VLT`）
  - `NRD`（Nord Node）：翡翠青绿币面 `#188867`（亮 `#24A882`、暗 `#0F6149`），三角棱镜徽标，汇率 `0.78`
- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600/700` 并调用 `document.fonts.load`。
- 字体栈：`--cswp-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`。
- 所有类名用 `.cswp-*`，CSS 变量用 `--cswp-*`（严禁 `--ink*`、`--toast*`）；所有非等宽 `tabular-nums` 规则均附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名 Bencho Finds「Coin stack swap」（Sasha，`https://bencho.dev/finds/builtbysasha-etf-swap`）与虚构积分原创 MIT 声明。
- 静止态、过渡收敛后与 URL 定格态严格 `0` 空转 `rAF`。

---

## 2. 双主题配色（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以重绘 Canvas 与同步主题。

- **浅色主题（默认）**：
  - `--cswp-stage: #F3F3F6`、`--cswp-bezel: #1B1B20`、`--cswp-bezel-ring: rgba(255, 255, 255, 0.14)`、`--cswp-screen: #F6F6FA`
  - `--cswp-sheet: #FFFFFF`、`--cswp-card: #EFEFF5`、`--cswp-divider: rgba(20, 20, 28, 0.08)`、`--cswp-fg: #141418`、`--cswp-muted: #6E6E7A`
  - `--cswp-cta-bg: #141418`、`--cswp-cta-fg: #FFFFFF`、`--cswp-green: #16A34A`、`--cswp-amber: #D97706`、`--cswp-focus: #2563EB`
- **深色主题（主封面使用 `?theme=dark`）**：
  - `--cswp-stage: #0B0B0E`、`--cswp-bezel: #27272E`、`--cswp-bezel-ring: rgba(255, 255, 255, 0.14)`、`--cswp-screen: #08080A`
  - `--cswp-sheet: #141418`、`--cswp-card: #1E1E24`、`--cswp-divider: rgba(255, 255, 255, 0.08)`、`--cswp-fg: #F4F4F7`、`--cswp-muted: #8E8E9B`
  - `--cswp-cta-bg: #FFFFFF`、`--cswp-cta-fg: #0D0D10`、`--cswp-green: #22C55E`、`--cswp-amber: #F59E0B`、`--cswp-focus: #60A5FA`

---

## 3. 手机终端壳与 3D 硬币叠堆互换精确参数（基准 `1280×800`）

- **舞台 `body`**：`min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 16px 12px; background: var(--cswp-stage);`
- **移动机壳 `.cswp-phone`**：`width: min(352px, calc(100vw - 24px)); height: 700px; border-radius: 48px; border: 8px solid var(--cswp-bezel); background: var(--cswp-screen); box-shadow: var(--cswp-phone-shadow), inset 0 0 0 1px var(--cswp-bezel-ring); display: flex; flex-direction: column; overflow: hidden;`（`≤ 420px` 视口切 `border-width: 6px; border-radius: 38px; height: 676px;`）。
- **状态栏 `.cswp-statusbar`**（`height: 44px; padding: 12px 24px 0;`）：左 `9:41`（`13px / 600`, `tabular-nums /* tnum-checked */`），中灵动岛胶囊 `96×26px`（`#040406`），右信号/Wi-Fi/电池小 SVG。
- **底部 Home 条 `.cswp-homebar`**（`height: 18px`）：居中 `116×4px` 圆角条（`opacity: 0.24`）。

### Phase 2（主封面态）：3D 硬币叠堆抛物翻转舞台 `.cswp-phase-swap`
- 居中布局（`padding: 12px 16px 36px;`），上方 `<canvas class="cswp-swap-canvas" width="640" height="720">`（CSS 尺寸 `320×360px`，2× DPR 绘制），下方 `Swapping...`（`16px / 500`, `margin-top: 6px`）与副行 `2,500 ARC → 1,846.0 VLT`（`12.5px`, `--cswp-muted`, `margin-top: 5px`, `tabular-nums /* tnum-checked */`）。
- **精确 3D 圆柱硬币与轨迹方程**（逻辑坐标系 `320×360`，共 `COIN_COUNT = 8` 枚硬币）：
  - 左叠堆中心 `(leftX = 104, leftBaseY = 166)`，缩放 `0.88`；右叠堆中心 `(rightX = 198, rightBaseY = 236)`，缩放 `1.00`；硬币半径 `R = 36`、厚度 `THICK = 7.4`、堆叠竖间距 `STACK_PITCH = 6.6`、俯仰基角 `BASE_TILT = 0.82 rad`。
  - 8 枚硬币错峰发射：`t0 = 0.02 + order * 0.10`、单枚飞行时长 `dur = 0.28`、`u = (p - t0) / dur`：
    - `u <= 0` 留在左叠堆（底到顶叠放 `ARC` 酒红硬币）；
    - `u >= 1` 落于右叠堆（底到顶叠放 `VLT` 钴蓝硬币，落地 `0.09` 窗口内触发 `sin(s/0.09*PI)*3.2px` 微幅压缩回弹）；
    - `0 < u < 1` 处于空中抛物翻转：`ease = easeInOutQuad(u)`，`cx = leftX + (rightX - leftX)*ease + sin(u*PI)*10`，`cy = startY + (endY - startY)*ease - sin(u*PI)*102`，旋转角 `ry = u * PI`、`rx = BASE_TILT - sin(u*PI)*0.28`、`rz = sin(u*PI)*-0.34`，缩放 `sc = 0.88 + 0.12*ease + sin(u*PI)*0.06`。
  - 当 `progress = 0.52`（主封面参数）时：左侧剩 3 枚 `ARC` 叠堆、空中恰好 2 枚硬币倾斜翻转过渡（后枚仍显 `ARC` 酒红面、前枚已翻过 90° 显 `VLT` 钴蓝面与拉丝银侧壁）、右侧已叠 3 枚 `VLT` 叠堆，底部计数精确显示 `2,500 ARC → 1,846.0 VLT`。
  - 每枚 3D 硬币通过正交旋转基 `(U, V, W)` 投影绘制：56 段拉丝银色锯齿金属柱壁（按外法线方向明暗着色 + 奇偶明暗细棱）+ 正反面银色外圈斜边 + 彩色珐琅径向渐变币面 + 投影到倾斜币面的几何徽标（背面自动水平翻转防镜像）+ 左上弧形高光线。

### Phase 1（`form`）与 Phase 3（`placed`）
- **Phase 1**：顶部池余额胶囊 `Pool available · 10,000 ARC`；底部圆角抽屉（`border-radius: 32px 32px 0 0`）含抓手条、`×` 复位钮、`Swap` 标题、`From ARC` / `⇄`（点击旋转 180° 互换） / `To VLT` 选择行、`52px / 700` 等宽大数字 `2,500` + `ARC credits` + `Enter amount` 切换输入框、41 根竖刻度标尺拨条（支持拖拽/点击/方向键调节 `0..10,000`，刻度标 `0 / 2,500 / 5,000 / 7,500 / All`）、`≈ 3,550.0 VLT · next batch 14:00` 换算预估与满宽 `Swap` 按钮。
- **Phase 3**：左上 `×` 返回钮、`Swap placed`（`24px / 700`）与右上重叠双圆徽、三步竖向状态时间轴（绿勾 `Transfer queued` → 琥珀钟 `Batch allocation` → 灰箭头 `Pool settled`）、三行摘要卡片（`From` / `Est. rate` / `Allocation`）、取消截止脚注与 `Done` 按钮。

---

## 4. URL 确定性参数

- `?phase=form|swapping|placed`（默认 `form`）
- `?progress=0..1`（`phase=swapping` 冻结 3D 硬币翻转进度并停 `rAF`，默认 `0.52`）
- `?amount=0..10000`（默认 `2500`）、`?from=ARC|VLT|NRD`、`?to=ARC|VLT|NRD`
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?phase=swapping&progress=0.52&theme=dark`，视口 **`1280×800`**（DPR 1）。
