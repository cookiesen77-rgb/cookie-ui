# Prompt

> 技法参考 Cue 组件 Numbered Member Orb Card（https://www.cuedesign.space/?c=cue372），本文按公开预览实测数值重写，代码、SVG 与 Web Audio 提示音全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中展示的 3D 透视悬浮编号成员卡组件（`Kova Audio · member pass`）。整张卡片宽 `min(340px, calc(100vw - 40px))`、高 `464px`、圆角 `28px`，包在 `perspective: 900px` 容器中随鼠标移动做轻柔 3D 俯仰倾斜，中央徽章舞台以 `translateZ(40px)` 产生立体悬浮景深。舞台内叠放径向渐隐 `32px` 细方格背景、22 瓣圆形扇贝印章与左右燕尾飘带 SVG，以及一枚 `140×140` 旋转锥形渐变光球；光球内部含两层不同模糊度的呼吸核心并居中展示 `#7` 成员编号，点击或键盘触发时通过原生 Web Audio API 合成玻璃铃铛三和弦并释放同心脉冲环，底部提供 `Download`（离屏 Canvas 导出 PNG 回执 `Saved`）与 `Share`（剪贴板复制回执 `Copied`）双按钮。

## 字体与双主题色值

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 统一字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`（含所有按钮与球体数字），开启 `-webkit-font-smoothing: antialiased;`。
- 颜色 Token（全部采用语义 CSS 自定义属性）：
  - **浅色主题**（`:root` 默认及 `html[data-theme="light"]`）：
    - `--page-bg: #e4e5e8`、`--card-bg: #ffffff`、`--card-border: #e9e9ec`
    - `--fg: #111113`、`--fg-body: #55555d`、`--fg-sub: #77777f`、`--fg-brand-sub: #8a8a93`、`--fg-muted: #9a9aa2`
    - `--grid-line: #e8e8ee`、`--btn-bg: #f2f2f4`、`--btn-hover: #eaeaee`、`--btn-primary-bg: #111113`、`--btn-primary-fg: #ffffff`、`--btn-primary-hover: #2a2a2e`
    - `--seal-ribbon: #e9f9fb`、`--seal-lobe: #c9f1f7`、`--seal-ring: #ffffff`、`--orb-core: #ffffff`
    - `--orb-c1: #3fdbf3`、`--orb-c2: #88ecfc`、`--orb-c3: #1ab8d1`、`--orb-gleam-hi: rgba(255,255,255,0.95)`、`--orb-gleam-mid: rgba(255,255,255,0.35)`、`--focus: #1ab8d1`
  - **深色主题**（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）：
    - `--page-bg: #0f1014`、`--card-bg: #17181d`、`--card-border: #272932`
    - `--fg: #f2f2f5`、`--fg-body: #a6a7b2`、`--fg-sub: #8c8e99`、`--fg-brand-sub: #888a96`、`--fg-muted: #787a86`
    - `--grid-line: #23252f`、`--btn-bg: #23252e`、`--btn-hover: #2d303c`、`--btn-primary-bg: #f2f2f5`、`--btn-primary-fg: #111113`、`--btn-primary-hover: #dcdde4`
    - `--seal-ribbon: #142a31`、`--seal-lobe: #1a3e48`、`--seal-ring: #17181d`、`--orb-core: #17181d`
    - `--orb-c1: #38d9f2`、`--orb-c2: #7ce9fb`、`--orb-c3: #159db3`、`--orb-gleam-hi: rgba(190,248,255,0.55)`、`--orb-gleam-mid: rgba(124,233,251,0.22)`、`--focus: #5fe2f7`

## 布局、精确几何与原创文案（`1024×640` 封面与 `1440×900` / `390×844` 零溢出）

- 页面容器 `.page`：`min-height: 100vh; min-height: 100dvh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 48px 16px; background: var(--page-bg);`
- 透视外壳 `.card-wrap`：`perspective: 900px;`
- 卡片 `.member-card`：`width: min(340px, calc(100vw - 40px)); background: var(--card-bg); border-radius: 28px; border: 1px solid var(--card-border); padding: 20px 20px 22px; position: relative; overflow: hidden; transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transform-style: preserve-3d; transition: transform 0.9s cubic-bezier(0.2, 0.9, 0.25, 1);`（指针悬停挂 `.live` 改为 `0.12s ease-out`）。`1440×900` 下居中于 `(550, 218)`，尺寸 `340×464`；`390×844` 下居中于 `(25, 190)`，零溢出。
- 顶部信息栏 `.card-top`：`display: flex; align-items: baseline; justify-content: space-between; gap: 8px;`
  - 左侧 `.card-brand`：`Kova Audio <span>· member pass</span>`，`14px`、`font-weight: 500`、`letter-spacing: -0.01em`、单行省略（`min-width: 0`）；`span` 为 `400`、`var(--fg-brand-sub)`。
  - 右侧 `.card-credit`：`Audio by Kova Lab`，`11.5px`、`400`、`var(--fg-muted)`（悬停变 `var(--fg)` 加下划线，点击切换和弦变体并试听）。
- 姓名 `.member-name`（`<h1>`）：`Nora Hayes`，`margin: 20px 0 0; text-align: center; font-size: 22px; font-weight: 400; letter-spacing: -0.02em;`
- 日期 `.member-since`：`Member since 4 Nov 2026`，`margin: 5px 0 0; text-align: center; font-size: 13px; color: var(--fg-sub);`
- 徽章舞台 `.badge-stage`：`position: relative; height: 236px; margin-top: 4px; transform: translate3d(var(--bx, 0px), var(--by, 0px), 40px);`
  - 背景网格 `.badge-grid`：`32px × 32px` 双轴 `1px` `var(--grid-line)` 细线，`mask-image: radial-gradient(closest-side, #000 40%, transparent)`。
  - 扇贝印章 SVG `.badge-seal`：居中 `310×226`，`viewBox="-155 -113 310 226"`：
    - 左燕尾带：`M -148 -21 H -80 V 21 H -148 L -136 0 Z`（`var(--seal-ribbon)`）
    - 右燕尾带：`M 80 -21 H 148 L 136 0 L 148 21 H 80 Z`（`var(--seal-ribbon)`）
    - 22 瓣圆润扇贝路径：由数学公式 `r(θ) = 94 + 9 * |cos(11θ)|^0.85` 采样闭合，底垫 `var(--card-bg)` 再叠 `var(--seal-lobe)`。
    - 中心白圈：`<circle cx="0" cy="0" r="76" fill="var(--seal-ring)" />`。
  - 旋转光球按钮 `.orb-btn`（`aria-label="Play member #7's chime"`）：居中 `140×140` 正圆，`overflow: hidden`，背景叠加底部高光椭圆 `radial-gradient(ellipse 62% 34% at 50% 100%, var(--orb-gleam-hi), var(--orb-gleam-mid) 42%, transparent 72%)` 与旋转锥形渐变 `conic-gradient(from var(--orb-spin, 0deg), var(--orb-c1), var(--orb-c2), var(--orb-c3), var(--orb-c1))`，`filter: saturate(1.25)`，配 `@property --orb-spin` `6.7s linear infinite` 旋转。
    - 内叠两层 `.orb-soft`（`transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.25, 1)`）：外层 `blur(9px)` 含 `inset: 10%; opacity: 0.85; border-radius: 50%; background: var(--orb-core)`；内层 `blur(2.5px)` 含 `inset: 19%; border-radius: 50%; background: var(--orb-core)`。
    - 空闲态 `.idle` 呼吸动画 `2.8s ease-in-out infinite`（`0%, 62%, 100%` 为 `scale(1)`，`78%` 收缩至 `scale(0.86)`）；精细指针悬停缩至 `scale(0.84)`；点击播放态 `.ringing` 缩至 `scale(0.80)` 并触发外扩 `140×140` 脉冲环（`scale(1 → 1.46)`，`0.95s`）。
    - 居中编号 `.orb-num`：`40px`、`400`、`letter-spacing: -0.04em`、`color: var(--fg)`、`font-variant-numeric: tabular-nums /* tnum-checked: single member index */`、`padding-bottom: 4px`；前导 `#` 用 `<small>`（`19px`、`var(--fg-muted)`、`margin-right: 1px`、`transform: translateY(-7px)`），默认显示 `#7`。
- 提示行 `.card-hint`：`Tap the orb to hear your chime`，`12px`、`var(--fg-muted)`（悬停或敲击光球时变 `var(--fg)`）。
- 说明行 `.card-line`：`One of the first 50 charter members`，`margin-top: 6px; font-size: 14px; color: var(--fg-body);`
- 底部双按钮 `.card-actions`：`display: flex; gap: 8px; margin-top: 18px;`，各高 `40px`、`flex: 1`、`border-radius: 12px`、`font: 500 13.5px/1`、`gap: 8px`、按压 `scale(0.97)`：
  - 左钮（`var(--btn-bg)` / `var(--fg)`）：自绘 `16×16` 下载箭头图标 + `Download`。
  - 右钮（`.primary`，`var(--btn-primary-bg)` / `var(--btn-primary-fg)`）：自绘 `16×16` 分享箭头图标 + `Share`。

## 交互、音效、无障碍与 URL 参数

- **3D 倾斜与景深**：精细指针在卡片内移动时将归一化偏移 `nx, ny ∈ [-1, 1]` 映射为 `--rx: (-ny * 6.4)deg`、`--ry: (nx * 7.0)deg` 及舞台微视差 `--bx: (nx * 4.2)px`、`--by: (ny * 4.2)px`；移出后 `0.9s` 弹性回正。
- **Web Audio 合成和弦**：点击光球（或按 Enter/Space）合成 4 音阶玻璃铃铛三和弦（正弦基波 + 三角波二次泛音、指数包络，约 `1.05s`）。
- **下载与分享**：点击 `Download` 通过离屏 Canvas 渲染卡片 PNG 并下载，按钮切换为对勾 + `Saved` 维持 `1.8s`；点击 `Share` 复制 `Kova Audio · Member #7 — Nora Hayes`（带降级处理），切换为对勾 + `Copied` 维持 `1.8s`。
- **焦点与降级**：全部交互元素配 `2px solid var(--focus)` `:focus-visible`；`@media (prefers-reduced-motion: reduce)` 关闭倾斜、旋转、呼吸与脉冲。
- **URL 参数**：`?theme=light|dark`、`?static=1`（冻结旋转与呼吸于第 0 帧、倾斜归零）、`?num=<整数>`（默认 `7`）。封面截图采用 `1024×640`（缩放 1.25× 输出 `1280×800`）+ `?theme=light&static=1`。

English summary: a centered single-file HTML 3D-tilting numbered membership orb card (`Inter` 400/500 via Google Fonts) sized `min(340px, calc(100vw - 40px))` × `464px` with `28px` radius inside a `perspective: 900px` wrapper (`#e4e5e8` light / `#0f1014` dark page; `#ffffff` light / `#17181d` dark card). Top bar shows `Kova Audio · member pass` and `Audio by Kova Lab`, followed by `Nora Hayes` (`22px`) and `Member since 4 Nov 2026` (`13px`). A `236px`-tall stage floats at `translateZ(40px)` containing a radially masked `32px` grid, a `310×226` self-authored SVG 22-lobe scalloped rosette (`r = 94..103`, `#c9f1f7` light / `#1a3e48` dark) with swallowtail ribbons (`#e9f9fb` light / `#142a31` dark) and `r=76` inner cutout ring, and a `140×140` spinning conic-gradient cyan orb (`#3fdbf3/#88ecfc/#1ab8d1`, `6.7s linear`) with dual blurred breathing cores (`blur(9px)` & `blur(2.5px)`) framing `#7` (`40px`). Below sit `Tap the orb to hear your chime`, `One of the first 50 charter members`, and `Download` / `Share` (`40px`, `12px` radius) buttons with Web Audio bell-chord chime synthesis, offscreen PNG export, clipboard copy feedback, dual themes, reduced-motion fallback, and `?theme=light&static=1` captured at `1024×640`.
