# Prompt

> 技法参考 Cue 组件 Beat-Driven Bars Hero（https://www.cuedesign.space/?c=cue359），本文按公开预览实测数值重写，代码与 Canvas 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：全视口编排式细线边框 Hero（`Velo.`），底部铺展一块与舞台等宽、高度为舞台一半（`1440×900` 下 `1190×414`）的 2D Canvas 节拍驱动版画颗粒彩条天际线。顶栏内置太阳/新月主题切换钮（支持 `T` 键快捷键），点击时触发独具标志性的约 `2.2s` 全屏「穿越彩条」主题转场：数十根高饱和彩条沿管风琴曲线自底部冲顶遮蔽画面 → 镜头指数加速水平光速穿过彩条狭缝并绽放中央白光 → 在最亮瞬间翻转深/浅主题并平滑消散显影新主题。底部彩条以 Mulberry32 确定性算法按离散建筑宽度（`6/9/12/16/20/26px`）与间距（`3/5/8/12px`）排布，叠合离屏 Risograph 噪点颗粒，并由 120/136 BPM 节拍引擎与指针悬停/点击实时驱动脉动。

## 字体与双主题色值

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 统一字体栈：`'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，开启 `-webkit-font-smoothing: antialiased;`。
- 未传 `?theme` 时遵循 `@media (prefers-color-scheme: light)` 切浅色、否则默认深色，并支持 `html[data-theme="dark|light"]` 显式覆写：
  - **深色主题**：`--bg: #141414`、`--fg: #ededed`、`--muted: #9a9a9a`、`--line: #262626`、`--strong: #ffffff`、`--btn-bg: #ffffff`、`--btn-fg: #111111`、`--ghost: #333333`。
  - **浅色主题**：`--bg: #ffffff`、`--fg: #17181a`、`--muted: #6f6e69`、`--line: #ebebeb`、`--strong: #17181a`、`--btn-bg: #17181a`、`--btn-fg: #ffffff`、`--ghost: #d6d5cf`。

## 布局、精确几何与原创文案（`1280×800` 封面与 `1440×900` / `390×844` 零溢出）

- 根容器 `.hero-root`：`height: 100vh; height: 100svh; min-height: 560px; display: flex; flex-direction: column; background: var(--bg); color: var(--fg); overflow: hidden;`
- 居中外壳 `.hero-wrap`：`width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 24px; flex: 1; min-height: 0; display: flex; flex-direction: column;`
- 顶部导航栏 `.hero-nav`：`flex: none; height: 72px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;`
  - 左品牌 `.nav-brand`：`Velo.`（`17px`、`500`、`letter-spacing: -0.03em`、`var(--strong)`）。
  - 中链接 `.nav-links`（`gap: 32px`）：`Blocks`、`Guide`、`Plans`（`14px`、`400`、`letter-spacing: -0.01em`、`var(--muted)`，悬停 `var(--strong)`）。
  - 右控制组 `.nav-right`（`gap: 16px`）：
    - 圆形主题切换钮 `.theme-btn`：`34×34`、`border-radius: 50%`、`border: 1px solid var(--ghost)`，内嵌自绘 `16×16` 太阳（深色显）/ 新月（浅色显）SVG。
    - 登录链接 `.nav-sign`：`Log in`（`14px`、`400`、`var(--fg)`）。
    - 实心胶囊 `.nav-cta`：`Go Pro`（`13.5px`、`500`、`padding: 8px 15px`、`border-radius: 999px`、`var(--btn-bg)` / `var(--btn-fg)`）。
  - 响应式断点：`≤720px` 隐藏 `.nav-links` 并改为 `grid-template-columns: 1fr auto`；`≤560px` 隐藏 `.nav-sign` 且 Hero 底内边距改 `calc(var(--bars-h) * 0.9 + 24px)`。
- 细线边框容器 `.hero-frame`：`flex: 1; min-height: 0; display: flex; border: 1px solid var(--line); border-bottom: 0;`（`1440×900` 下 `1192×828` 于 `(124, 72)`；`390×844` 下 `342×772` 于 `(24, 72)`）。
- Hero 主舞台 `.hero-stage`：`position: relative; flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 40px 24px calc(var(--bars-h) * 0.82 + 32px); overflow: hidden;`
  - `--bars-h`：由 JS 同步为 `Math.round(heroStage.clientHeight * 0.5)`（`1440×900` 下精确 `414px`、`390×844` 下 `386px`）。
  - 主标题 `<h1>`：`The visual craft<br>your UI is missing`（`margin: 0; font-weight: 400; font-size: clamp(34px, 5.4vw, 54px); line-height: 1.05; letter-spacing: -0.045em;`）。
  - 副标题 `.hero-sub`：`280+ web and 50+ app patterns, ready to ship fast.<br>Made for teams who build with care.`（`margin: 18px auto 0; max-width: 440px; font-size: 14px; line-height: 1.4; color: var(--muted);`）。
  - 按钮组 `.hero-ctas`：`margin-top: 22px; gap: 10px;`：主钮 `Start building`（实心，点击在 120/136 BPM 间切换律动并激发节拍脉冲）与次钮 `Explore patterns`（描边，点击换随机种子重排彩条），均 `font: 500 12.5px; padding: 9px 16px; border-radius: 999px;`。
- 底部彩条容器 `.bars-wrap`：`position: absolute; left: 0; right: 0; bottom: 0; height: var(--bars-h);`，内铺 `<canvas class="bars-canvas">`（按 `devicePixelRatio` 缩放）。

## 节拍彩条画布、全屏穿越转场、无障碍与 URL 参数

- **建筑比例彩条 + Risograph 颗粒**：用 Mulberry32 确定性 PRNG（默认种子 `2026359`）从离散宽 `[6, 9, 12, 16, 20, 26]` 与间距 `[3, 5, 8, 12]` 铺满画布宽；基础高占画布 `46%–90%`（略呈两端微翘 U 形天际线）；每柱分 `1–3` 段（中间裁出 `7–20px` 背景缺口）；垂直双色渐变取自 8 组高饱和配色（珊瑚红 `#f04c42→#d63b5c`、朱砂橙 `#f27238→#e8453c`、蜜桃粉 `#f26b91→#ed8560`、紫罗兰 `#9d64e8→#c45fe6`、电光蓝 `#4758f2→#2a9df4`、青碧绿 `#20b8c9→#2fd18c`、琥珀金 `#efb437→#f07b38`、洋红紫 `#e655b8→#8c5cf2`），并叠加 `160×160` 离屏黑白噪点纹理（`globalCompositeOperation = 'source-atop'`）。
- **120 BPM 节拍脉冲与指针交互**：每 `0.5s` 产生主拍与切分拍包络，按指数衰减驱动高低频柱条起伏；指针移入彩条区在 `130px` 半径内产生柔和抬升涟漪，点击或画布聚焦按 `Space` 激发强脉冲。
- **全屏「穿越彩条」主题转场（`2200ms`）**：固定覆盖层 `.fly-overlay` 含 `#050506` 暗幕与全屏 `<canvas>`：前 `750ms` 44 根彩条沿中央最高曲线冲顶覆盖全屏；`750–1500ms` 彩条沿中心 `(50%, 58%)` 指数级横向加速扩张飞掠并绽放中央白光通道；约 `1500ms` 峰值瞬间切换 `data-theme`（`dark ↔ light`），`1500–2200ms` 白光与余影平滑淡出。
- **无障碍与降级**：全部链接/按钮/画布具清晰 `:focus-visible`；按 `T` 切换主题；`@media (prefers-reduced-motion: reduce)` 或 `?static=1` 下定格于黄金节拍帧，切换主题跳过穿越动画即时完成。
- **URL 参数**：`?theme=dark|light`、`?static=1`。封面截图采用 `1280×800` + `?theme=dark&static=1`。

English summary: a full-viewport framed editorial hero (`Velo.`, `Inter` 400/500 via Google Fonts) inside a `max-width: 1240px` (`padding: 0 24px`) container (`#141414` dark / `#ffffff` light, `1px` `#262626` / `#ebebeb` hairline frame). The `72px` 3-column navbar holds `Velo.`, `Blocks / Guide / Plans`, a `34×34` circular sun/moon theme toggle (`T` shortcut), `Log in`, and `Go Pro`. Inside the framed stage sit the centered `clamp(34px, 5.4vw, 54px)` two-line headline (`The visual craft / your UI is missing`), `14px` muted subtitle (`280+ web and 50+ app patterns, ready to ship fast. / Made for teams who build with care.`), `Start building` / `Explore patterns` pill CTAs, and a bottom 50%-height 2D Canvas (`1190×414` at `1440×900`) rendering deterministic Mulberry32 architectural-width (`6–26px`) segmented vertical gradient bars overlaid with Risograph stipple grain (`source-atop`), driven by a 120/136 BPM beat pulse engine and pointer hover ripples. Clicking the theme button triggers a `2200ms` fullscreen fly-through warp transition where vertical color bars surge up, accelerate past the camera in a luminous white rift, flip the theme at peak flash, and dissolve smoothly. Captured at `1280×800` with `?theme=dark&static=1`.
