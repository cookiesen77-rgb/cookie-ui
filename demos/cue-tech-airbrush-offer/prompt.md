# Prompt

> 技法参考 Cue 组件 Airbrush Paint Offer Card（https://www.cuedesign.space/?c=cue393），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张带有实时颗粒点彩喷枪画布背景的优惠弹窗卡片。柔和灰白舞台中央压着一层半透明暗色遮罩与一张 `360×540`（`2:3` 竖卡、圆角 `26px`）深海军蓝优惠卡；卡片底层 2D Canvas 用颗粒感点彩喷雾（stippled airbrush mist）沿斜向 S 轨迹喷绘出蓬松的浅天粉蓝云雾与右下角电光钴蓝光晕，同时支持用户移动鼠标轻喷与拖拽浓喷；卡内排布标题副标题、右上电光蓝圆形关闭钮、按容器宽比例缩放的超大 `40% off`、一键复制优惠码行、等宽实时倒计时和底部白色胶囊主按钮。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 卡片 `.ofc-card` 声明 `container-type: inline-size;`，折扣主数字严格随卡片宽缩放：
  - 标题 `h2.ofc-title`（`A welcome perk`）：`32px` / `400` / `34.56px`（`1.08`）/ `-1.28px`（`-0.04em`）
  - 副标题 `p.ofc-sub`（`Save on your first year of Studio`）：`14px` / `400` / `19.32px`（`1.38`）/ `-0.14px`（`-0.01em`），`opacity: 0.8`
  - 主折扣数字 `.ofc-num`（`40`）：`42cqw`（`360px` 宽时 `151.2px`）/ `400` / `0.9`（`136.08px`）/ `-0.055em`（`-8.316px`），`font-variant-numeric: tabular-nums;`
  - 百分号 `.ofc-unit`（`%`）：`17cqw`（`61.2px`）/ `400` / `0.95`（`58.14px`）/ `-0.04em`（`-2.448px`）
  - 副标 `.ofc-off`（`off`）：`16px` / `500` / `normal` / `-0.16px`（`-0.01em`），`opacity: 0.92`
  - 优惠码行 `.ofc-code`：`Code` 与 `Click to copy`（复制后 `Copied`）为 `13px` / `400` / `opacity: 0.8`；码 `STARTER40` 为 `14px` / `500` / `letter-spacing: 1.26px`（`0.09em`）
  - 倒计时 `.ofc-ends`（`Ends in 23:59:56`）：`13px` / `400` / `opacity: 0.8`，开启 `font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums keeps colons compact */`
  - 底部主按钮 `.ofc-btn`（`Claim 40% off`）：`15px` / `500` / `-0.15px`（`-0.01em`）
  - 关闭后底部重开按钮 `.ofc-show`（`Show offer`）：`14px` / `400`
- 浅色主题（默认）：
  - 舞台背景 `#f4f4f1`，遮罩 `rgba(0, 0, 0, 0.45)`，重开按钮文字 `#6b6b70`；
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 舞台背景 `#111113`，遮罩 `rgba(0, 0, 0, 0.62)`，重开按钮文字 `#a1a1a8`；
- 卡片固定表面色（`/* theme: fixed */`）：
  - 卡片底色 `#0f1a5c`，卡内所有文字与分隔圆点 `#ffffff`；
  - 右上关闭圆钮背景 `#2d62ff`，居中白色 `×`（两条 `12px × 1.6px` 圆角白线交叉 `±45°`）；
  - 底部主按钮背景 `#ffffff`，文字 `#0d1640`；
  - 喷枪三色系：深海军蓝底 `#0f1a5c`、浅天粉蓝云雾 `#a9c4ff` / `#b6ceff`、电光钴蓝 `#2d62ff` / `#386eff`；
  - `:focus-visible` 焦点环：卡内控件 `2px solid #ffffff`、卡外重开钮 `2px solid #2d62ff`，`outline-offset: 2px`。

## 结构与数值（1440×900 与 390×844 均无横向滚动）

- 舞台容器 `.ofc`：`position: relative; width: 100%; height: 100dvh; overflow: hidden; background: var(--stage-bg);`
- 模态层 `.ofc-layer`：`position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 16px; z-index: 2;`（关闭态 `.ofc-closed` 设 `pointer-events: none`）。
- 遮罩 `button.ofc-scrim`：`position: absolute; inset: 0; border: 0; background: var(--scrim); transition: opacity 0.45s cubic-bezier(0.22, 0.9, 0.24, 1);`（关闭态 `opacity: 0`）。
- 优惠卡片 `<section class="ofc-card" role="dialog" aria-modal="true" aria-labelledby="ofcTitle">`：
  - `position: relative; width: min(360px, 100%); aspect-ratio: 2 / 3; container-type: inline-size; border-radius: 26px; background: #0f1a5c; color: #ffffff; overflow: hidden; box-shadow: none; z-index: 1;`（桌面 `360×540`，390 手机 `358×537`；**卡片不加外投影，边缘干净贴合暗色遮罩**）。
  - 开关过渡：打开态 `transform: translateY(0) scale(1); opacity: 1; transition: transform 0.62s cubic-bezier(0.22, 0.9, 0.24, 1), opacity 0.4s;`；关闭态 `.ofc-closed .ofc-card` 为 `transform: translateY(36px) scale(0.94); opacity: 0; transition: transform 0.3s ease-in, opacity 0.25s ease-in;`。
- 喷绘画布 `<canvas class="ofc-cv" aria-hidden="true">`：`position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none;`（按 DPR 同步分辨率，初始宽高从 `0` 起算）。
- 顶部标题区 `.ofc-head`：`position: absolute; top: 36px; left: 28px; right: 28px; text-align: center; pointer-events: none; z-index: 2;`
  - `h2.ofc-title`：`margin: 0 17px;`
  - `p.ofc-sub`：`margin: 9px auto 0; max-width: 240px;`
- 右上关闭按钮 `button.ofc-x`：`position: absolute; top: 14px; right: 14px; width: 32px; height: 32px; border-radius: 50%; border: 0; background: #2d62ff; display: grid; place-items: center; z-index: 3;`
- 中部折扣区 `.ofc-deal`：`position: absolute; left: 0; right: 0; bottom: 104px; display: flex; flex-direction: column; align-items: center; z-index: 2;`（打开延迟 `0.12s` 上浮 `18px → 0` 淡入，关闭态 `opacity: 0; transform: translateY(18px);`）：
  - `.ofc-amt`：`display: flex; flex-direction: row; align-items: flex-end;`；左侧 `40`，右侧 `.ofc-side`（`display: flex; flex-direction: column; margin: 0 0 1.4cqw 8px;`）上下排 `%` 与 `off`（`margin-top: 2px`）。
  - `button.ofc-code`：`display: flex; align-items: center; padding: 4px 6px; margin-top: 16px; border: 0; background: transparent; color: #ffffff; cursor: pointer; border-radius: 6px;`；依次排 `Code`、`STARTER40`（`margin-left: 8px`）、`3×3px` 白色 `opacity: 0.7` 圆点（`margin: 0 9px`）、`Click to copy`。
  - `.ofc-ends`：`margin-top: 6px;`（文案 `Ends in 23:59:56`）。
- 底部主按钮 `button.ofc-btn`：`position: absolute; bottom: 18px; left: 18px; right: 18px; height: 54px; border-radius: 27px; border: 0; background: #ffffff; color: #0d1640; z-index: 2; cursor: pointer; transition: transform 0.2s, opacity 0.2s;`
- 底部重开按钮 `button.ofc-show`：`position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%); padding: 10px 18px; border: 0; background: transparent; color: var(--show-fg); z-index: 1;`（仅在卡片关闭后显示）。

## 颗粒点彩喷枪 Canvas 技法

- **核心纹理（饱满柔雾核心 + 细腻点彩羽化边缘）**：
  - 底层铺满深海军蓝 `#0f1a5c`；
  - 绝不是稀疏零散的星尘细带，也不是毫无颗粒的纯 CSS 渐变！正确做法是先以密集叠加的柔雾云团/高斯密度场铺出**饱满连片、高亮度**的主色块核心，再在各色域过渡边缘以固定种子伪随机（Mulberry32）撒布大量 `1–2px` 颗粒微点（或采用噪声阈值抖动/高密度喷枪颗粒叠加），使云团内部明亮丰盈、边缘呈现真实喷枪点彩散射颗粒感。
- **开场构图（1.6s 自动喷绘，`?static=1` 瞬时绘完，四大色域比例明确）**：
  - **主亮浅天粉蓝云团（`#a9c4ff` / `#b6ceff`，饱满连片，横向覆盖卡片宽度的 `65–75%`）**：从顶部右半边缘（`y = 0`, `x = 55–100%`）倾泻而下，饱满包裹 `Save on your first year of Studio` 后方与超大数字 `40` 的中上半部，并向中下偏左（`x ≈ 18%, y ≈ 65%`）延展，核心区域呈柔和明亮的连片粉蓝雾面，四周边缘渐变为细腻喷枪颗粒；
  - **右下电光钴蓝底光（`#2d62ff` / `#386eff`，大片饱和亮蓝）**：自右下角向上延伸至卡片底部约 `35%` 高度（`y = 65–100%`、`x = 45–100%`），横扫 `Ends in 23:59:56` 后方以及白色按钮 `Claim 40% off` 右侧大半部区域，形成鲜亮通透的电光蓝光晕；
  - **深海军蓝留白口袋（`#0f1a5c`）**：仅保留 4 处紧凑高反差暗区——① 左上角三角区（`x = 0–50%, y = 0–22%`）、② 左侧中段窄弧带（`x = 0–20%, y = 26–52%`）、③ 右侧中段紧邻 `%` 旁的深蓝月牙凹口（`x = 72–100%, y = 42–66%`）、④ 左下角底块（`x = 0–42%, y = 78–100%`）。
- **互动喷绘**：在卡片空白处悬停移动（`@media (hover: hover)`）轻喷浅蓝微雾，按下拖拽（Pointer Capture）沿轨迹浓喷电光蓝与柔白点彩；双击空白或重开弹窗重置初始喷绘。

## 交互、键盘、减少动态与截图参数

- 点击 `.ofc-code` 复制 `STARTER40` 并将提示变为 `Copied`（`2000ms` 后复原）；点击 `.ofc-btn` 短暂变为 `Offer claimed` 并触发柔和点彩绽放（`2200ms` 后复原）。
- 点击 `.ofc-x`、遮罩或按 `Escape` 关闭卡片并显示 `Show offer`（焦点移至 `Show offer`）；点击 `Show offer` 重开卡片并重播喷绘入场。
- 倒计时每秒自 `23:59:59` 递减；`prefers-reduced-motion: reduce` 下取消位移动画、直接静态绘出完整点彩背景。
- URL 参数支持：
  - `?state=open|closed|copied|claimed`（默认 `open`）；
  - `?time=23:59:56`（锁定倒计时显示）；
  - `?static=1`（立即完成喷绘与过渡并冻结倒计时，供 `1024×640` 视口 `1.25×` 截 `1280×800` 封面对照）。

English summary: a modal promo offer card (`360×540` desktop, `358×537` mobile, `aspect-ratio: 2/3`, `border-radius: 26px`, `#0f1a5c` base, NO drop shadow) centered over a `#f4f4f1` stage (dark `#111113`) with a `rgba(0,0,0,0.45)` scrim, using `Inter` 400/500. A full-bleed 2D Canvas renders deterministic seeded stippled airbrush paint with dense, luminous cores and grainy stippled edges: a broad, full-bodied `#b6ceff`/`#a9c4ff` sky-blue cloud spanning 65–75% of the card width pours from the top-right edge (`y=0`) down across the subtitle and center behind `40` toward lower-left; a large saturated `#2d62ff`/`#386eff` electric-blue glow covers the bottom-right 35% of card height behind `Ends in 23:59:56` and the right two-thirds of the CTA; deep `#0f1a5c` navy remains only in four crisp pockets (top-left triangle, narrow left-mid edge, mid-right crescent notch beside `%`, and small bottom-left corner), with live hover/drag spraying. Inside sit `A welcome perk` (`32px/34.56px`, `-1.28px` tracking), `Save on your first year of Studio` (`14px`, `0.8` opacity), a `32×32` `#2d62ff` circular close button top-right (`14px`), container-scaled `40% off` (`42cqw` / `17cqw` via `container-type: inline-size`), a copyable `Code STARTER40 · Click to copy` row, a tabular-nums countdown (`Ends in 23:59:56` with `/* tnum-checked */`), and a `54px` white pill CTA (`Claim 40% off`, `#0d1640` text). Supports Escape/scrim close to `Show offer`, dark mode, reduced motion, and `?state=open&time=23:59:56&static=1` captured at `1024×640`.
