# 动态灵动胶囊（Dynamic Island）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Dynamic Island（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/dynamic-island`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。界面保持纯中性展示，不出现任何手机边框或真实硬件/系统商标。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体变量（全站统一 `--din-` 变量前缀与 `.din-` 类前缀）：
  - `--din-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--din-font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 Inter 400/500/600 与 JetBrains Mono 400/500）并调用 `document.fonts.load` 预热。
- 所有含 `font-variant-numeric: tabular-nums` 的 CSS 规则块内均写 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题 + 固定黑曜石胶囊）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。包含 `[hidden] { display: none !important; }`。

- **浅色画布**：`--din-bg: #f6f6f7`，`--din-fg: #171717`，`--din-muted-fg: #66666d`，`--din-dock-bg: #ffffff`，`--din-dock-border: rgba(23, 23, 23, 0.08)`，`--din-dock-pill: #171717`，`--din-dock-pill-fg: #fafafa`，`--din-dock-hover: rgba(23, 23, 23, 0.045)`，`--din-dock-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 6px 20px rgba(0, 0, 0, 0.05)`，`--din-kbd-bg: rgba(23, 23, 23, 0.06)`，`--din-kbd-fg: #5c5c66`，`--din-kbd-active-bg: rgba(255, 255, 255, 0.16)`，`--din-kbd-active-fg: rgba(255, 255, 255, 0.82)`，`--din-focus: #171717`
- **深色画布**：`--din-bg: #131315`，`--din-fg: #f2f2f4`，`--din-muted-fg: #94949e`，`--din-dock-bg: #1c1c20`，`--din-dock-border: rgba(255, 255, 255, 0.09)`，`--din-dock-pill: #f4f4f6`，`--din-dock-pill-fg: #131315`，`--din-dock-hover: rgba(255, 255, 255, 0.06)`，`--din-dock-shadow: 0 1px 2px rgba(0, 0, 0, 0.32), 0 10px 26px rgba(0, 0, 0, 0.38)`，`--din-kbd-bg: rgba(255, 255, 255, 0.08)`，`--din-kbd-fg: #a1a1ac`，`--din-kbd-active-bg: rgba(19, 19, 21, 0.13)`，`--din-kbd-active-fg: rgba(19, 19, 21, 0.72)`，`--din-focus: #f4f4f6`
- **固定黑曜石胶囊表面（`/* theme: fixed */`）**：`--din-shell-bg: #0c0c0e`，`--din-shell-fg: #f8f8fa`，`--din-shell-muted: #9898a2`，`--din-shell-soft: rgba(255, 255, 255, 0.09)`，`--din-shell-soft-hover: rgba(255, 255, 255, 0.16)`，`--din-shell-track: rgba(255, 255, 255, 0.16)`，`--din-amber: #f59e0b`，`--din-amber-soft: rgba(245, 158, 11, 0.18)`，`--din-emerald: #34d399`，`--din-emerald-soft: rgba(52, 211, 153, 0.15)`，`--din-emerald-border: rgba(52, 211, 153, 0.28)`
  - 浅色页阴影与发丝环：`--din-shell-ring: rgba(255, 255, 255, 0.11)`，`--din-shell-shadow: 0 2px 5px rgba(0, 0, 0, 0.14), 0 14px 30px rgba(0, 0, 0, 0.2), 0 28px 56px -14px rgba(0, 0, 0, 0.24)`
  - 深色页阴影与发丝环：`--din-shell-ring: rgba(255, 255, 255, 0.14)`，`--din-shell-shadow: 0 0 0 1px rgba(255, 255, 255, 0.09), 0 14px 34px rgba(0, 0, 0, 0.56), 0 30px 60px -12px rgba(0, 0, 0, 0.68)`

## 3. 页面舞台与顶缘锚定布局

- **居中舞台 `.din-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--din-bg); color: var(--din-fg); overflow-x: clip;`
- **主列 `.din-workspace`**：`width: 100%; max-width: 440px; display: flex; flex-direction: column; align-items: center; gap: 24px;`
- **顶部固定锚井 `.din-well`**：`width: 100%; height: 168px; padding-top: 6px; display: flex; align-items: flex-start; justify-content: center;`。胶囊始终顶缘对齐，切态时向下/向两侧展开，下方切换条零上下跳动。
- **胶囊外壳 `.din-shell`**：`position: relative; display: flex; align-items: flex-start; justify-content: center; overflow: hidden; background: var(--din-shell-bg); color: var(--din-shell-fg); box-shadow: inset 0 0 0 1px var(--din-shell-ring), var(--din-shell-shadow);`
- **内容槽 `.din-slot`**：`position: absolute; top: 0; left: 50%; transform-origin: top center;`

## 4. 五个中性实时活动视图规格

1. **`idle`（`126×36px`，`radius: 18px`）**：
   - `padding: 0 14px`，左右两端分布：左侧中性细长条 `30×5px`（`rgba(255, 255, 255, 0.08)`），右侧 `14×14px` 中性同心镜头指示器（径向渐变 `#252c40 → #11131b → #090a0e`，`inset 0 0 0 1.5px rgba(255, 255, 255, 0.1)`，左上 `3×3px` 淡蓝反光点 `rgba(147, 197, 253, 0.55)`）。点击可展开至 `audio`。
2. **`timer`（`248×44px`，`radius: 22px`）**：
   - `padding: 0 8px 0 11px`。左侧 `26×26px` 琥珀色进度环 SVG（`r="11"`，周长 `69.115`，底轨 `rgba(245, 158, 11, 0.22)`，进度弧 `#f59e0b`，内含 `10×10px` 指针图标）+ `JetBrains Mono 16px/500` 倒计时 `12:48`（总时长 `15:00`，初始剩余 `768s`，`dashoffset = 10.14`，`?static=1` 下严格静止）；右侧两枚 `28×28px` 圆形按钮（琥珀浅底暂停/继续 + 浅灰底取消复位回 `idle`）。
3. **`audio`（`356×156px`，`radius: 32px`，默认态与封面态）**：
   - `padding: 16px 18px 14px`，竖向三行 `justify-content: space-between`（窄屏 `≤ 440px` 宽收至 `348px`）。
   - **顶行（`gap: 12px`）**：
     - 左侧 `48×48px`（`border-radius: 12px`）原创几何 SVG 专辑封面：斜向渐变夜空 `#1b1f38 → #432344 → #9a3448`、半径 `17.5` 白色细轨道圆 `rgba(255,255,255,0.22)`、半径 `11` 日出渐变圆 `#fde047 → #fb923c → #f97316`、底部两层深色曲线山脊 `#211c33` 与 `#11121d`、右上星点 `(35.5, 12.5)`。
     - 中间曲目信息：主标题 `Solstice Tape`（`Inter 14px/600`，`#f8f8fa`）+ 副标题 `Mira Sol`（`Inter 12px/400`，`#9898a2`）；支持上一首/下一首在 3 首原创中性曲目间切换。
     - 右侧 6 柱均衡器 `.din-eq`（柱宽 `2.5px`，间距 `3px`，总高 `20px`，渐变 `#f97316 → #fbbf24`，静态/基准高度 `[7, 15, 20, 11, 17, 9]`px；播放时纯 CSS `@keyframes` 律动，`?static=1` 或减少动态下完全静止）。
   - **中行进度条（`gap: 10px`）**：`JetBrains Mono 11px/400` 已播 `1:42` + 可点击跳转的 `4px` 高圆角进度轨（`42.15%` 白色进度条）+ 总长 `4:02`。
   - **底行控制区（`gap: 20px`）**：`32×32px` 上一曲 + `36×36px` 白底黑标主暂停/播放钮（播放三角光学右移 `translateX(1px)`，默认播放态显示暂停双竖条）+ `32×32px` 下一曲。
4. **`deploy`（`292×46px`，`radius: 23px`）**：
   - `padding: 0 11px 0 13px`。左侧 `20×20px` 翡翠绿旋转加载环 SVG（`r="9"`，底轨 `rgba(52, 211, 153, 0.22)`，弧段 `#34d399`，`920ms linear infinite`，`?static=1` 冻结）+ `"Deploying build #418"`（`Inter 13px/500`）；右侧翡翠绿进度胶囊按钮 `78%`（`height: 24px; padding: 0 9px; JetBrains Mono 12px/500`，可点击步进 `78% → 86% → 94% → 100%`）。
5. **`alert`（`340×84px`，`radius: 28px`）**：
   - `padding: 0 16px; gap: 12px`。左侧 `40×40px` 翡翠绿圆徽（内嵌 `18×18px` 对勾 SVG）+ 中间 `"Export ready"`（`14px/600`）与 `"studio-pack.zip · 24.6 MB"`（`12px/400`）+ 右侧 `30px` 高白底黑字 `"Open"` 胶囊按钮（点击切 `"Opened"` 翡翠绿回执态）。

## 5. 分段切换条、物理弹簧与键盘交互

- **分段器 `.din-dock`**（`role="tablist"`）：`padding: 4px; gap: 2px; border-radius: 9999px`，含 5 枚 `34px` 高标签按钮（`Idle 1`、`Timer 2`、`Audio 3`、`Deploy 4`、`Alert 5`；`≤ 440px` 隐藏键帽保证 390px 零溢出）与一枚由 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 驱动 `translate3d` 与 `width` 的滑行高亮胶囊 `.din-dock-pill`。底部配单行轻量快捷键说明（`1–5 switch · ← → step · Space play / pause`）。
- **可中断物理弹簧**：
  - 胶囊外壳（`width`、`height`、`borderRadius`）：`SHELL_SPRING (stiffness: 260, damping: 24, mass: 0.85)`，连续切态保留当前位置与速度即时重定向。
  - 内容入场：`CONTENT_SPRING (stiffness: 300, damping: 21, mass: 0.85)`，从 `opacity: 0; scale(0.9); translateY(-8px); blur(5px)` 弹入至静止态。
  - 内容退场：`90ms EASE_OUT` 无模糊上收（`opacity: 0; scale(0.9); translateY(-6px)`），退场期间禁用指针事件。
- **键盘快捷键**：`1–5` 直切五态，`ArrowLeft`/`ArrowRight` 循环切换，`Space` 播放/暂停 `audio` 或 `timer`（输入法组字与修饰键组合时忽略）。
- **性能与无障碍**：全部弹簧收敛后立即停止 `rAF`；`?static=1`、`prefers-reduced-motion: reduce` 与空闲态严格 `0` 空转 `rAF`；支持 `cui:pause` / `cui:resume` 与 `aria-live="polite"` 播报。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?view=idle|timer|audio|deploy|alert`（默认 `audio`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&view=audio`，浅色模式。
