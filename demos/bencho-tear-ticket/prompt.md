# 可撕式演出入场券（Tear-Off Concert Pass）

借鉴 Bencho Finds「Tear-off ticket」（原设计 justyna，`https://bencho.dev/finds/justyna_framer-tear-ticket`）的可撕纸质票券微交互技法：左浅纸卡与右黑存根以半圆缺口与 30 孔穿孔缝拼接，指针移动驱动金属箔标题、序号与防伪微字条的斜向银箔光泽及轻度 3D 倾斜；拖拽或点击右存根撕开后，接缝呈现带有浅色纸芯纤维边缘的不规则手撕锯齿，右存根以弹簧微倾脱离，左侧主券随之盖下 `-8deg` 双框橡胶印章。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确尺寸、色表、SVG 几何、动效与 URL 定格参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载 `Inter:wght@300;400;500;600`（`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap`
- 在页面隐藏 1px 不可见预载元素（`fp-300` / `fp-600`），确保 `document.fonts` 中 `300/400/500/600` 全部标记 `loaded`。
- 主字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（禁止声明未加载字体）。
- CSS 变量使用 `--fg-*` / `--paper-*` / `--stub-*` 等语义命名，严禁出现未定义或空声明。
- `.meta-val` 与 `.serial` 开启 `font-variant-numeric: tabular-nums` 时，须在对应规则体内附 `/* tnum-checked: Inter 冒号等宽字形未撑开 */` 注释。

---

## 2. 视口、布局与响应式

- 封面视口：`960×600`（缩放 1.333× 输出 `1280×800`）。
- 页面 `body` 与 `.stage` 全屏居中（`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 14px; overflow: hidden;`）。
- 完整票券逻辑尺寸：**`620px × 296px`**（左主券 `460px × 296px`，右黑存根 `160px × 296px`，四角外圆角 `14px`）。
- 使用 `--ticket-scale: min(1, max(0.38, (vw - 28) / 684))` 实时缩放包裹容器 `.ticket-scale-wrap`，确保 `1440×900`、`960×600` 与 `390×844` 窄屏均**零横向滚动**（`scrollWidth <= clientWidth`）。
- 布局居中盒 `.ticket-viewport-box`：完好态宽 `calc(620px * var(--ticket-scale))`、高 `calc(296px * var(--ticket-scale))`；撕开态加类名 `.is-torn-layout`，宽变为 `calc(674px * var(--ticket-scale))`，内部 `.ticket-scale-wrap` 向左偏移 `translateX(calc(-22px * var(--ticket-scale))) scale(var(--ticket-scale))`，使分离后的整票视觉居中。
- 底部操作栏 `.reset-bar`（高 `32px; margin-top: 22px`）内放药丸按钮 `Reattach stub`，仅在交互撕开后淡入；**当 URL 带有 `?state=torn` 或 `?state=intact` 时必须隐藏 `.reset-bar`（`display: none`）**，保持封面画面纯净居中。

---

## 3. 配色与深浅双主题

支持 `prefers-color-scheme: dark` 以及 `?theme=light|dark` / `?scheme=light|dark` 覆盖（写入 `document.documentElement.dataset.theme`）。

### 浅色主题（默认）
- 舞台背景 `--stage-bg`: `#EEEBE8`
- 左侧纸卡渐变：`linear-gradient` `0% #F6F5F2` → `55% #EFEFEA` → `100% #E9E8E3`
- 左侧纸卡描边 `--paper-border`: `rgba(28, 25, 23, 0.085)`，顶部 `1.2px` 高光边 `--paper-rim`: `rgba(255, 255, 255, 0.90)`
- 纸纤维毛边 `--paper-pulp-fringe`: `rgba(246, 245, 241, 0.86)`，纤维投影线 `--paper-fiber-shadow`: `rgba(24, 21, 18, 0.13)`
- 文字：`--fg-primary: #18181A`、`--fg-secondary: #56565B`、`--fg-muted: #74747A`
- 水印 `04`：`--watermark-fill: #E4E3DE`，浮雕高光 `--watermark-hi: rgba(255, 255, 255, 0.82)`，暗边 `--watermark-lo: rgba(24, 21, 18, 0.055)`
- 右侧黑存根渐变：`0% #28282B` → `58% #1D1D20` → `100% #151517`，描边 `--stub-rim: rgba(255, 255, 255, 0.07)`
- 黑存根白纸芯撕裂底边：`--stub-pulp: #E2E0DA`，外层毛纤维 `--stub-pulp-hi: #EEECE7`
- 黑存根文字：`--stub-fg: #E6E6EA`、`--stub-muted: #9E9EA6`、`--stub-hint: #96969F`、条码 `--barcode-fill: #C0C1C7`
- 双框印章 `--stamp-color: #2B2B2E`
- 投影：
  - 主券：`drop-shadow(0 18px 30px rgba(24, 21, 18, 0.12)) drop-shadow(0 4px 10px rgba(24, 21, 18, 0.07))`
  - 撕开后存根：`drop-shadow(0 24px 36px rgba(24, 21, 18, 0.22)) drop-shadow(0 8px 14px rgba(24, 21, 18, 0.14))`
- 焦点环 `--focus-ring: #2563EB`

### 深色主题
- `--stage-bg: #131211`
- 左侧纸卡：`#ECEAE5 → #E3E1DB → #DAD8D1`，水印 `#D5D3CC`
- 右侧黑存根：`#2D2D31 → #202023 → #17171A`，`--stub-rim: rgba(255, 255, 255, 0.13)`，纸芯 `#CFCBC3 / #DFDDD6`
- 加深投影透明度至 `0.56 / 0.72`，`--focus-ring: #60A5FA`

---

## 4. 票面结构、文案与排版数值

### 左侧主券（`460×296`，内边距 `28px 46px 26px 32px`）
1. **顶行 `.top-row`**（`flex; justify-content: space-between`）：
   - 左眉标：`Soraia Ensemble · Autumn series`（`11.5px / 400 / lh 1.3`，`--fg-muted`）
   - 右编号：`No. 0382 / 1000`（`11.5px / 400`，`tabular-nums`）
2. **金属箔主标题**（`margin-top: 19px`）：
   - 文案：`Still Water`（`38px / 400 / lh 1.08 / ls -0.03em`）
   - 动态银箔渐变（`background-clip: text; color: transparent`，默认 `--foil-pos: 18%`）：
     `linear-gradient(108deg, #757982 0%, #959AA3 calc(var(--foil-pos) - 22%), #C9CED6 calc(var(--foil-pos) - 8%), #E6E9EF var(--foil-pos), #AFB4BD calc(var(--foil-pos) + 11%), #747881 calc(var(--foil-pos) + 28%), #90959E 100%)`
     配 `filter: drop-shadow(0 0.5px 0.3px rgba(28, 30, 36, 0.22))`。
3. **两行副标题**（`margin-top: 14px`，`13px / 400 / lh 1.52`，`max-width: 245px`，`--fg-secondary`）：
   - `Solo cello and tape loops, staged`
   - `in the nave. One night only.`
4. **底部三列信息 `.meta-row`**（`margin-top: auto; display: flex; gap: 34px`）：
   - 标签 `10.5px / 400 / margin-bottom 5px`（`--fg-muted`），值 `13.5px / 500 / ls -0.01em`（`--fg-primary`，`tabular-nums`）：
     - `When` → `Sat 22.11`
     - `Doors` → `20:00`
     - `Where` → `Kulturkirche, Zurich`
5. **巨型凹压水印 `04`**（置于主券 SVG 内部并由主券轮廓 `<clipPath>` 裁切）：
   - `x="415.5" y="303" text-anchor="end" font-size="192" font-weight="300" letter-spacing="-8"`，三层叠画（暗边偏移 `-0.5,-1`，亮边偏移 `+0.5,+1`，主填色 `--watermark-fill`）。
6. **右侧银箔防伪微字条 `.foil-strip`**：
   - `position: absolute; top: 0; left: 433px; width: 18px; height: 296px;`
   - 垂直银箔高光渐变随 `--foil-pos` 联动 + 叠加 `-38deg` 细斜纹；内部 `writing-mode: vertical-rl` 重复排版 `NO. 0382 / 1000`（`6.2px / 500 / ls 0.13em`，`rgba(88,92,102,0.68)`）。
7. **双框橡胶印章 `.admission-stamp`**：
   - 位于 `right: 54px; top: 132px; padding: 2.5px; border: 1.25px solid var(--stamp-color); border-radius: 3.5px; transform: rotate(-8deg)`；
   - 内框 `.admission-stamp-inner`：`padding: 5px 15px 5.5px; border: 1px solid var(--stamp-color); border-radius: 2px; font-size: 12.5px; font-weight: 500`，文案：`See you inside`。
   - 完好态隐藏（`opacity: 0; scale(1.24)`），撕开后稳定于 `opacity: 0.80; transform: rotate(-8deg) scale(1)`。

### 右侧黑存根（`160×296`，`left: 460px`，内边距 `28px 20px 23px 24px`）
- 顶部：`Admit one`（`11px / 400`，`--stub-muted`）
- 中部（`margin-top: 44px`）：
  - 银箔大字 `382`（`45px / 400 / lh 1 / ls -0.03em`，渐变 `112deg, #888C95 → #C4C8D0 → #F6F7FA var(--foil-pos) → #B0B4BC → #7B7F88`）
  - 席位：`Row D · Seat 18`（`12px / 400 / margin-top 9px`，`--stub-muted`）
- 底部（`margin-top: auto`）：
  - 确定性内联 SVG 条形码（`112×24`，49 段明暗宽窄交替，Mulberry32 种子 `0x38201000` 分配条纹透明度 `0.82–1.0`；撕开态 `.barcode-wrap` 柔和下移 `translateY(8px)` 视觉居中）
  - 完好态底行提示 `Tear to enter` + 右箭头 SVG（`10.5px / 400 / margin-top 10px`，撕开时淡出至 `opacity: 0`）

---

## 5. 穿孔接缝与手撕纤维锯齿 SVG 几何

两张卡片底板均由内联 `<svg>` `<path>` 绘制（左主券 `viewBox="-2 0 472 296"`，右存根 `viewBox="-10 0 172 296"`）：
- 接缝上下两端各有一个半径 `R_NOTCH = 7px` 的半圆切口。
- **完好态（`unzip = 0`）**：`y = 14.5..281.5` 均匀分布 `30` 个半径 `1.95px` 的半圆穿孔（左右拼合成完整圆孔）与 `1px` 细压痕线。
- **撕开态（`unzip = 1`）**：使用 Mulberry32 确定性种子 `0x7EA419C3` 沿 `y = 7..289` 生成随机步长 `1.6–4.8px` 的多尺度手撕纸纤维齿廓（左卡右缘 `dx ∈ [-3.6, +5.2]`，右存根左缘匹配互补锯齿），并在黑存根撕裂边缘下方叠加两层略向左偏移的浅色纸芯纤维路径（`--stub-pulp` 与 `--stub-pulp-hi`），真实还原黑卡纸撕开后露出的白色纸浆毛边；左卡撕边后方叠加微弱浅纸毛边与 `1px` 纤维暗线。

---

## 6. 交互状态机、物理参数与无障碍

1. **指针光泽与 3D 微倾**：监听 `.ticket-viewport-box` 上 `pointermove`，归一化 `nx, ny ∈ [-1, 1]` 并以系数 `0.14` 帧间平滑插值，驱动 `perspective(1100px) rotateY(nx * 3.2deg) rotateX(-ny * 2.2deg)`、银箔 `--foil-pos`（`18% + (nx + 1) * 34%`）及柔和径向高光 `--sheen-x / --sheen-y`。
2. **拖拽渐进撕裂 + 点击弹簧撕开**：
   - 右存根为 `<button>`（`transform-origin: 18px 260px`），支持 `pointerdown` 拖拽向右下方拉动（`d = max(0, dx * 0.85 + dy * 0.35)`，`pull = clamp(d / 64, 0, 1.35)`）：拉动期间沿 `y` 轴渐进拉链式撕开穿孔缝、存根跟手偏移并顺时针倾转 `pull * 7.5deg`、`Tear to enter` 渐隐；未过阈值 `0.72` 松手用弹簧 `k=360, c=28` 弹回完好；超过 `0.72` 或直接点击 / 键盘 `Enter`/`Space` 触发撕开完成。
   - **撕开完成序列**：右存根以 `k=240, c=20` 弹簧（点击给初速 `vx=280, vy=40, vrot=38`）落位至 **`translate3d(46px, 8px, 0) rotate(5.5deg)`**；左主券给 `vx=-68` 后坐力（`k=340, c=24` 回位）；`200ms` 后 `See you inside` 印章以 `k=440, c=26` 弹簧从 `scale(1.24)` 砸落至 `scale(1.0)`、透明度至 `0.80`。
   - **复原**：点击已撕开的存根、点击 `Reattach stub` 或按 `R` 键，以 `k=260, c=26` 弹簧复原并淡出印章。
3. **无障碍与减少动态降级**：清晰 `:focus-visible` 焦点环；`prefers-reduced-motion: reduce` 下禁用 3D 倾斜与弹簧过冲，直接切换至目标位置并保留短时淡入淡出。

---

## 7. URL 截图定格参数

- `?state=torn`（**主封面截图参数**）：页面载入即定格于**已撕开稳态**——左主券居中偏左、银箔光泽 `--foil-pos: 18%`、手撕纤维锯齿与黑存根白色纸芯毛边完整可见、右黑存根停在 `translate3d(46px, 8px, 0) rotate(5.5deg)`、`See you inside` 印章定格在 `rotate(-8deg) scale(1)`（`opacity: 0.80`）、`Tear to enter →` 隐藏、`.reset-bar` 隐藏。
- `?state=intact`：定格于完好穿孔态，`--foil-pos: 18%`，`.reset-bar` 隐藏。
- `?foil=<0..100>`：覆盖银箔高光位置。
- `?theme=light|dark`：强制浅/深主题。
