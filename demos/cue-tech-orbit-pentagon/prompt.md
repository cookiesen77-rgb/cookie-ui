# Prompt

> 技法参考 Cue 组件 Orbit Welcome Pentagon Card（https://www.cuedesign.space/?c=cue379），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张居中展示的正方形欢迎引导卡片。卡片内有 5 枚程序化绘彩发光球体，先错峰从底部穿过 4 层渐进毛玻璃面纱升起进入宽轨正五边形公转，随后向心聚拢成紧凑正五边形持续缓转，同时卡片下半区淡入居中欢迎文案与黑色胶囊主按钮。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 精确字号 / 字重 / 行高 / 字距：
  - 欢迎文案 `p.oic-copy`（`Welcome to Luma, let's set up your studio.`）：
    - 桌面（`> 420px`）：`18px` / `400` / `24.3px`（`1.35`）/ `-0.2px`
    - 手机（`<= 420px`）：`16px` / `400` / `21.6px`（`1.35`）/ `-0.2px`
  - 主按钮 `button.oic-cta`（`Begin setup`）：
    - 桌面（`> 420px`）：`15px` / `500` / `15px`（`1`）/ `normal`
    - 手机（`<= 420px`）：`14px` / `500` / `14px`（`1`）/ `normal`
- 浅色主题（默认）：
  - 舞台背景 `#f2f2f0`，卡片背景 `#ffffff`（**卡片无外投影、无描边**，纯净白块落在暖浅灰舞台上）；
  - 渐进模糊底部柔白遮罩渐变终点 `rgba(255, 255, 255, 0.35)`；
  - 欢迎文案 `#17181a`，主按钮底 `#1d1c20`（Hover `#323137`）、文字 `#ffffff`；
  - `:focus-visible` 焦点环：`2px solid #1d1c20`，`outline-offset: 3px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 舞台背景 `#111113`，卡片背景 `#1a1a1d`（微弱发丝边 `1px solid rgba(255,255,255,0.06)`）；
  - 渐进模糊底部遮罩终点 `rgba(26, 26, 29, 0.42)`；
  - 欢迎文案 `#f2f2f0`，主按钮底 `#f2f2f0`（Hover `#dcdcd8`）、文字 `#17181a`；焦点环 `#f2f2f0`。

## 结构与数值（1440×900 与 390×844 均无横向滚动）

- 舞台容器 `.oic`：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: clamp(24px, 6vh, 64px) 16px; background: var(--stage-bg);`
- 正方形卡片 `<section class="oic-card" role="group" aria-label="Welcome to Luma, let's set up your studio.">`：
  - `position: relative; width: min(420px, 100%); aspect-ratio: 1 / 1; border-radius: 28px; background: var(--card-bg); overflow: hidden;`
  - 桌面 `1440×900` 与 `800×500` 封面视口下均为 **`420×420`**；手机 `390×844` 下为 **`358×358`**。
- 轨道画布 `<canvas class="oic-canvas" aria-hidden="true">`：`position: absolute; inset: 0; width: 100%; height: 100%; display: block;`（初始缓存宽高从 `0` 起算，按 DPR 同步像素尺寸）。
- 底部 4 层渐进毛玻璃面纱 `.oic-blur`：
  - `position: absolute; left: 0; right: 0; bottom: 0; height: 35.7%; pointer-events: none; z-index: 1;`（`420px` 下高 `149.94px`）
  - 内叠 4 个 `<i>`（`position: absolute; inset: 0;`）与 `-webkit-mask-image` / `mask-image`：
    1. `backdrop-filter: blur(1px)`，`mask-image: linear-gradient(transparent 0%, #000 20%, #000 40%, transparent 60%)`
    2. `backdrop-filter: blur(3px)`，`mask-image: linear-gradient(transparent 20%, #000 40%, #000 60%, transparent 80%)`
    3. `backdrop-filter: blur(7px)`，`mask-image: linear-gradient(transparent 40%, #000 60%, #000 80%, transparent 100%)`
    4. `backdrop-filter: blur(14px)`，`mask-image: linear-gradient(transparent 60%, #000 80%)`
  - 顶层 `<b>`（`position: absolute; inset: 0; background: linear-gradient(transparent, var(--veil-end));`）。
- 欢迎文案 `p.oic-copy`：
  - 桌面（`> 420px`）：`position: absolute; left: 9.5%; right: 9.5%; bottom: 26.03%; margin: 0; text-align: center; color: var(--copy-fg); z-index: 2;`（`420px` 下宽 `340.2px`，自然两行折行：`Welcome to Luma, let's set up your` / `studio.`）；
  - 手机（`<= 420px`）：`left: 7%; right: 7%; bottom: 24.7%;`；
  - 显隐：初态 `opacity: 0; transform: translateY(8px);`，加 `.is-in` 后 `opacity: 1; transform: translateY(0); transition: opacity 0.6s ease, transform 0.6s ease;`。
- 主按钮 `button.oic-cta`：
  - 桌面（`> 420px`）：`position: absolute; left: 50%; bottom: 10.93%; height: 44px; padding: 0 22px; border-radius: 22px; border: 0; background: var(--cta-bg); color: var(--cta-fg); cursor: pointer; z-index: 2; white-space: nowrap;`
  - 手机（`<= 420px`）：`bottom: 8%; height: 40px;`
  - 显隐：初态 `opacity: 0; transform: translate(-50%, 8px); pointer-events: none;`，加 `.is-in` 后 `opacity: 1; transform: translate(-50%, 0); pointer-events: auto; transition: opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s, background-color 0.2s;`。

## 五球正五边形绘彩轨道 Canvas 规格

- **轨道圆心与半径（严格对齐卡片边长 `S`）**：
  - 正五边形圆心固定于 **`(0.50 * S, 0.37 * S)`**（`420px` 卡片上为 `(210, 155.4)`）；
  - 每枚彩球视觉直径 **`0.10 * S`**（`420px` 上 **`42px`**，半径 `r = 21px`）；
  - 宽轨半径 **`R_wide = 0.257 * S`**（`420px` 上 `108px`）；
  - 就位紧凑半径 **`R_tight = 0.1286 * S`**（`420px` 上 **`54px`**）。
- **5 枚绘彩球体（顺序与起始角严格固定，使用离屏 `128×128` Canvas 程序化绘制油画斜向笔触条纹 + 内部球体边缘暗角体积感，圆周外带同色柔和径向光晕 `shadowBlur ≈ 0.036 * S`）**：
  1. **鼠尾草青绿（Sage）**，基准角 **`-110°`**（左上方）：底 `#74b378`、斜向笔触 `#9fc69e` / `#d0e8c8` / `#4e9162`，外发光 `rgba(128, 194, 130, 0.6)`
  2. **炽烈橘红（Vermilion）**，基准角 **`-38°`**（右上方）：底 `#d44d1e`、斜向笔触 `#e67b4a` / `#f7b272` / `#a83210`，外发光 `rgba(235, 118, 56, 0.6)`
  3. **蔚蓝海洋（Cerulean）**，基准角 **`+34°`**（右下方）：底 `#1d6cc0`、斜向笔触 `#4b97cc` / `#7ad0eb` / `#134994`，外发光 `rgba(56, 155, 224, 0.6)`
  4. **橄榄金黄（Ochre）**，基准角 **`+106°`**（正下方偏左）：底 `#c89a38`、斜向笔触 `#d8be64` / `#97b552` / `#9c6d1c`，外发光 `rgba(202, 180, 74, 0.6)`
  5. **暮光紫罗兰（Violet）**，基准角 **`+178°`**（正左侧）：底 `#7b4ec4`、斜向笔触 `#a36ac7` / `#eb9ed8` / `#5a33a1`，外发光 `rgba(168, 104, 214, 0.6)`
  （相邻两球严格相差 `72°`，标准数学角 `x = cx + R * cos(θ), y = cy + R * sin(θ)`，`-90°` 为正上方。）
- **三阶段时间线**：
  1. `0 – 2.2s` 升起入轨：5 球以 `0.24s` 错峰自卡片底边下方穿过 `.oic-blur` 渐进毛玻璃弧线升至宽轨；
  2. `2.2 – 4.5s` 宽轨公转：以 `R_wide = 0.257 * S` 顺时针公转（`0.55 rad/s`）；
  3. `4.5 – 5.6s` 向心聚拢与文案显现：半径平滑收敛至 `R_tight = 0.1286 * S`，`4.9s` 时给卡片加 `.is-in` 让文案与按钮错峰上浮淡入，随后五球持续缓转（`0.42 rad/s`）。

## 交互、键盘、减少动态与截图参数

- 点击 `Begin setup`（反馈 `Starting…` 约 `0.6s`）、点击卡片空白处或按 `R` 键可重播完整升起→宽轨→收拢编排；非按钮聚焦时按 `Space` 切换暂停/继续旋转；悬停靠近彩球（`@media (hover: hover) and (pointer: fine)`）会使其轻微外推 `5px` 并增强光晕。
- `prefers-reduced-motion: reduce`：跳过升起与公转，首帧即静止处于 `.is-in` 紧凑正五边形就位态（基准角 `0°`），文案与按钮直接完全可见。
- URL 参数支持：
  - `?phase=rise|wide|settled`（`settled` 立即进入 `.is-in` 紧凑正五边形就位态）；
  - `?angle=<deg>`（叠加在五球基准角 `-110°/-38°/34°/106°/178°` 之上的旋转角偏移，默认 `0`）；
  - `?static=1`（冻结旋转，用于 `800×500` 视口 `1.6×` 截 `1280×800` 封面与逐像素对照）。

English summary: a centered square onboarding card (`420×420` desktop, `358×358` mobile, `border-radius: 28px`, pure `#ffffff` surface with NO drop shadow on `#f2f2f0`; dark `#1a1a1d` on `#111113`) using `Inter` 400/500. A full-card 2D Canvas animates five painterly, softly glowing orbs (diameter `0.10 × S`, i.e. `42px` on `420px` card, each procedurally painted with diagonal brushstroke textures and matching colored halo) rising staggered from below through a 4-layer progressive `backdrop-filter` blur veil (`1px/3px/7px/14px` over the bottom `35.7%`) into a wide regular pentagon (`R = 0.257 × S = 108px`), then smoothly contracting around center `(50%, 37%)` (`210, 155.4`) to a tight settled pentagon (`R = 0.1286 × S = 54px`) with fixed angles: Sage green `-110°`, Vermilion orange `-38°`, Cerulean blue `+34°`, Ochre gold `+106°`, Violet `+178°`. Once settled (`.is-in`), `Welcome to Luma, let's set up your studio.` (`18px/24.3px`, `-0.2px` tracking, `#17181a`, `bottom: 26.03%`) and a `44px` `#1d1c20` pill button `Begin setup` (`15px/500`, `bottom: 10.93%`) fade upward into place. Supports click/`R` replay, `Space` pause, hover orb repel, dark mode, reduced motion, and `?phase=settled&angle=0&static=1` captured at `800×500`.
