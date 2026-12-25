# 流体语音球（Voice Orb）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Voice Orb（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/voice-orb`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈（全部自定义属性统一 `--vor-` 前缀，全部类名统一 `.vor-` 前缀）：
  - `--vor-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--vor-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500`）并调用 `document.fonts.load` 预热。
- 所有含 `font-variant-numeric: tabular-nums` 的规则块内均标注 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 下 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 与 `?static=1`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件在切主题时同步重绘 Canvas。含 `[hidden] { display: none !important; }`。

- **浅色**：
  - `--vor-bg: #f6f7fa`，`--vor-bg-glow: radial-gradient(circle at 50% 42%, #ffffff 0%, #f6f7fa 62%, #eef0f6 100%)`
  - `--vor-fg: #12141a`，`--vor-fg-secondary: #4e5463`，`--vor-muted-fg: #6b7280`
  - `--vor-surface: rgba(255, 255, 255, 0.84)`，`--vor-surface-pill: #ffffff`，`--vor-border: rgba(18, 20, 26, 0.09)`，`--vor-border-strong: rgba(18, 20, 26, 0.16)`
  - `--vor-dock-shadow: 0 1px 2px rgba(15, 23, 42, 0.05), 0 10px 28px -10px rgba(15, 23, 42, 0.10)`
  - `--vor-pill-shadow: 0 1px 3px rgba(15, 23, 42, 0.09), 0 0 0 1px rgba(15, 23, 42, 0.05)`
  - `--vor-kbd-bg: rgba(18, 20, 26, 0.045)`，`--vor-kbd-border: rgba(18, 20, 26, 0.12)`，`--vor-focus: #12141a`，`--vor-swatch-ring: #12141a`
- **深色**：
  - `--vor-bg: #0a0b10`，`--vor-bg-glow: radial-gradient(circle at 50% 42%, #131624 0%, #0a0b10 58%, #07080c 100%)`
  - `--vor-fg: #f3f5fa`，`--vor-fg-secondary: #a4acb9`，`--vor-muted-fg: #7e8797`
  - `--vor-surface: rgba(20, 23, 33, 0.78)`，`--vor-surface-pill: rgba(255, 255, 255, 0.11)`，`--vor-border: rgba(255, 255, 255, 0.09)`，`--vor-border-strong: rgba(255, 255, 255, 0.18)`
  - `--vor-dock-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 16px 36px -12px rgba(0, 0, 0, 0.65)`
  - `--vor-pill-shadow: 0 1px 2px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.10) inset`
  - `--vor-kbd-bg: rgba(255, 255, 255, 0.06)`，`--vor-kbd-border: rgba(255, 255, 255, 0.13)`，`--vor-focus: #f3f5fa`，`--vor-swatch-ring: #f3f5fa`

## 3. 四种智能体状态与四种棚拍配色

**不调用任何真实麦克风 API**，全部由确定性合成包络驱动：

| 状态 Key | 标签 | `speed` | `warp` | `twist` | `wobble` | 静态 `baseLevel` | `ripple` |
|---|---|---|---|---|---|---|---|
| `idle` | `Idle` | `0.42` | `0.56` | `0.68` | `0.008` | `0.14` | `0.00` |
| `listening` | `Listening` | `0.88` | `0.82` | `0.95` | `0.022` | `0.46` | `0.65` |
| `thinking` | `Thinking` | `1.38` | `1.08` | `1.48` | `0.016` | `0.64` | `0.42` |
| `speaking` | `Speaking` | `1.62` | `1.24` | `1.18` | `0.032` | `0.84` | `1.00` |

四种棚拍配色（切换时按指数阻尼 `rate = 5.8` 做连续 RGB 插值）：
1. `aurora`（`Aurora`）：`deep [10,14,48]`、`c1 [59,109,255]`（钴蓝）、`c2 [155,92,255]`（紫罗兰）、`c3 [92,236,255]`（青蓝）、`glow [76,124,255]`、`dot #5cecff`
2. `solstice`（`Solstice`）：`deep [44,12,18]`、`c1 [255,94,77]`（珊瑚）、`c2 [255,155,61]`（琥珀）、`c3 [255,225,140]`（鎏金）、`glow [255,122,69]`、`dot #ffb35c`
3. `glacier`（`Glacier`）：`deep [6,34,41]`、`c1 [20,184,166]`（青绿）、`c2 [78,240,200]`（薄荷）、`c3 [214,251,255]`（冰蓝）、`glow [45,212,191]`、`dot #4ef0c8`
4. `obsidian`（`Obsidian`）：`deep [14,16,28]`、`c1 [99,102,241]`（靛蓝）、`c2 [188,202,222]`（银灰）、`c3 [246,250,255]`（珍珠白）、`glow [148,163,184]`、`dot #cbd5e1`

## 4. 确定性多层次 HiDPI Canvas 2D 流体球算法

- **舞台尺寸**：按钮 `.vor-orb-btn` 宽高 `min(276px, 74vw)`，内部 `<canvas class="vor-canvas">` 按 `dpr = min(devicePixelRatio, 2.5)` 缩放；球心 `(cx = 0.5 * size, cy = 0.475 * size)`，基准半径 `R = 0.345 * size`（约 `95.2px`）。
- **有机轮廓谐波**：`contourScale(θ, ph, wob) = 1 + wob * (0.52 sin(2θ + 1.45ph) + 0.32 cos(3θ - 1.95ph) + 0.16 sin(5θ + 1.15ph))`，其中 `wob = morph.wobble * (0.55 + 0.65 * activity)`。
- **渲染五层（由后向前）**：
  1. **环境背光**：半径 `1.46R` 径向渐变（`glow → c2 → 0`），深色中心不透明度 `0.34 + 0.12*activity`，浅色 `0.18 + 0.08*activity`。
  2. **地面反光**：置于 `(cx, cy + 1.09R)`，纵横比 `1 : 0.22` 椭圆径向渐变（半径 `1.12R`，`c3 → glow → c2 → 0`）；浅色模式在 `cy + 1.04R` 补一层柔和接触阴影（`rgba(15,23,42,0.12)`）。
  3. **声波细环**：`morph.ripple > 0.04` 时绘 2 条 `1px` 同心细环，沿 `1.03R → 1.37R` 正弦渐隐。
  4. **离屏 192×192 体积流体核**：逐像素求单位球法线 `(nx, ny, nz)`、球面折射投影 `lens = 1 / (0.60 + 0.54*nz)` 与旋涡偏转 `rot = 0.34*ph + (1-nz)*0.88*twist`，经两级三角函数域扭曲（`q1, q2 → wx, wy → w1, w2, ribWave`）生成 smoothstep 流体暗谷与 `caustic = (0.5+0.5*ribWave)^4` 焦散丝带，乘以玻璃内部折射暗带 `0.72 + 0.28*nz^0.55`；叠加左上主光 `(-0.46,-0.56,0.69)` 漫射与高光（`pow(ndh, 42)`）、右下内部反光 `(0.54,0.58,0.61)`、菲涅尔边缘高光 `pow(1-nz, 3.2)` 及确定性细缎微颗粒（`sin(12.9898x + 78.233y)*43758.5453`），经柔和肩部色调映射绘制到主画布。
  5. **裁切内 HiDPI 羽化丝带与玻璃高光**：裁切至球体轮廓，`screen` 混合沿球面曲率绘 3 条三层羽化二次贝塞尔发光轨道丝带（宽柔纱 `0.22R` + 中光带 `0.10R` + 细亮芯 `0.032R`）、右下内部焦散柔斑、左上 `-41°` 柔光箱弯曲镜面高光与针尖反射亮点，最后以 `1.6px` 渐变描边勾出锐利菲涅尔玻璃边缘。
- **外层果冻形变（beUI `SPRING_GLIDE`：`k=700, d=50, m=0.5`）**：动态态下对 `.vor-orb-motion` 应用 `translate3d(0, -v*2px, 0) scale(1 + v*0.04, 1 - v*0.018)` 叠加按压弹簧 `SPRING_PRESS (k=500, d=30, m=0.6)`（按下目标 `0.945`）。

## 5. 精确布局、交互与降级规则

- **居中舞台 `.vor-stage`**：`min-height: 100vh; padding: 20px 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; overflow-x: clip;`。
- **实时状态行 `.vor-status`**（`margin-top: 8px; gap: 10px;`）：发光 `7px` 状态点 + 加粗状态名（`13px / 600`） + `1px×11px` 分隔线 + 等宽语音强度读数 `LVL 0.84`（`JetBrains Mono 12px / 500`, `tabular-nums`） + 分隔线 + 当前配色名（`12.5px / 500`）。
- **控制底座 `.vor-dock`**（`margin-top: 16px; padding: 5px 8px 5px 5px; border-radius: 9999px; backdrop-filter: blur(16px);`）：
  - 左侧分段器 `.vor-segmented`：4 个 `32px` 高按钮（`Idle / Listening / Thinking / Speaking`，`padding: 0 13px; font-size: 13px / 500`），底层绝对定位 `.vor-pill` 按 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 平滑滑移。
  - `1px×18px` 竖分隔线 `.vor-divider`。
  - 右侧 4 枚 `20×20px` 圆形渐配色卡 `.vor-swatch`（`::before` 扩 `6px` 触控热区，选中态双环 `box-shadow: 0 0 0 2px var(--vor-bg), 0 0 0 3.5px var(--vor-swatch-ring)`）。
  - 窄屏 `@media (max-width: 500px)`：底座切为圆角 `20px` 两行纵向堆叠（最大宽 `342px`），保证 `390px` 手机视口零横向溢出。
- **快捷键与辅助提示 `.vor-hints`**（`margin-top: 14px; font-size: 11.5px;`）：`Space` 循环状态、`1–4` 直达状态、点击球体循环；支持方向键在分段器与色卡内移动，含 `aria-live="polite"` 播报与清晰 `:focus-visible`。
- **静态与减少动态**：`?static=1` 或 `prefers-reduced-motion: reduce` 下严格 **0 空转 `rAF`**，在确定性时刻 `t = 2.4s`（`phase = 2.4 * state.speed`）一次性同步渲染完满中段旋涡帧。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?state=idle|listening|thinking|speaking`（默认 `speaking`）、`?palette=aurora|solstice|glacier|obsidian`（默认 `aurora`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&state=speaking&palette=aurora&static=1`。
