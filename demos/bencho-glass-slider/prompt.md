# 光学材质玻璃球滑块（Optical Glass Material Slider）

雕塑感横向光学玻璃球滑块（技法参考 Bencho Finds · *Glass slider*，原设计 Dev，代码与 5 种程序化光学材质着色器 100% 原创自写，零外链图片与第三方依赖）：5 颗不同物理光学材质的球体（`Frosted Quartz`、`Prism Dichroic`、`Molten Amber`、`Obsidian Mirror`、`Emerald Jade`）排成一列滑过画面中央的精密光学对焦镜环；拖拽、滚轮、点按两侧球体/圆点或键盘切换由可中断固定步长物理弹簧驱动，球体滑入中央镜环时平滑放大、从景深虚化中锐化清晰、激发完整材质内部折射与底部焦散光斑，并连续插值更新背景环境色晕与下方折射率参数读数。

请产出**单个自包含 HTML 文件**（仅允许 Google Fonts `<link>`，零外链图片/图标/JS 库），严格遵循以下排版、双主题、构图几何、5 颗材质球程序化 Canvas 2D 着色器、弹簧物理与 URL 参数规范。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与固定字重 Google Fonts `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1×1px` 不可见预热节点覆盖 `Inter 400/500/600/700` 与 `JetBrains Mono 400/500`，并调用 `document.fonts.load(...)`。
- 字体栈：
  - `--gsl-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--gsl-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 所有 CSS 类名以 `.gsl-` 开头，所有 CSS 自定义属性以 `--gsl-` 开头。
- 顶部 `<head>` 保留中英双语 MIT 技法复刻声明，署名 `Bencho Finds · Glass slider（原设计 Dev）`（`https://bencho.dev/finds/imsethidev-glass-slider`）。
- 包含 `[hidden] { display: none !important; }`；所有使用 `font-variant-numeric: tabular-nums` 的规则内注明 `/* tnum-checked: verified clean separator spacing */`。
- 弹簧收敛后、静止态及 `?static=1` 下严格 **`0` 空转 `rAF`**。

---

## 2. 三层双主题与动态环境色晕（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**）写入 `document.documentElement.dataset.theme`，同时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘 Canvas。

- **浅色主题（默认封面使用浅色）**：
  - 舞台背景径向渐变：`radial-gradient(ellipse 84% 68% at 50% 40%, #FAFBFE 0%, #F2F3F7 58%, #E6E9F0 100%)`
  - `--gsl-fg: #141722`、`--gsl-fg-secondary: #4B5266`、`--gsl-muted: #5F677D`
  - `--gsl-surface: rgba(255, 255, 255, 0.78)`、`--gsl-surface-strong: rgba(255, 255, 255, 0.92)`、`--gsl-border: rgba(20, 23, 34, 0.10)`
  - `--gsl-lens-ring: rgba(255, 255, 255, 0.86)`、`--gsl-lens-stroke: rgba(20, 23, 34, 0.13)`、`--gsl-lens-tick: rgba(20, 23, 34, 0.30)`
  - `--gsl-focus: #2563EB`
- **深色主题（`@media (prefers-color-scheme: dark)` 配 `:root:not([data-theme="light"])` 以及 `:root[data-theme="dark"]`）**：
  - 舞台背景径向渐变：`radial-gradient(ellipse 84% 68% at 50% 40%, #141824 0%, #0A0C12 58%, #07090E 100%)`
  - `--gsl-fg: #F4F6FB`、`--gsl-fg-secondary: #B4BCD0`、`--gsl-muted: #8E97AE`
  - `--gsl-surface: rgba(22, 26, 38, 0.72)`、`--gsl-surface-strong: rgba(30, 35, 50, 0.90)`、`--gsl-border: rgba(255, 255, 255, 0.10)`
  - `--gsl-lens-ring: rgba(255, 255, 255, 0.14)`、`--gsl-lens-stroke: rgba(255, 255, 255, 0.18)`、`--gsl-lens-tick: rgba(255, 255, 255, 0.34)`
  - `--gsl-focus: #60A5FA`
- **动态环境色晕 `.gsl-ambient-glow`**：`position: fixed` 背景层内居中 `min(760px, 118vw) × min(460px, 84svh)` 柔焦双径向光晕（`filter: blur(56px)`），随连续弹簧位置 `pos` 线性插值当前与相邻材质的双色色晕。

---

## 3. 构图布局、光学对焦镜环与信息层级（基准 `800×500`）

整页为居中纵列 `.gsl-shell`（`max-width: 1040px; padding: 18px 20px 20px; gap: 8px`），无冗余卡片嵌套，严格零横向溢出（覆盖 `1440×900`、`800×500`、`390×844`）：

1. **顶部克制编号胶囊 `.gsl-eyebrow`**：半透明圆角胶囊（`padding: 5px 12px; font-family: var(--gsl-mono); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase`），显示 `03 / 05`（等宽数字）`· OPTICAL MATERIAL LENS`。
2. **交互光学舞台 `.gsl-viewport`**：`width: 100%; height: clamp(248px, 53svh, 316px); touch-action: pan-y; cursor: grab;`（`role="slider"`，`tabindex="0"`）：
   - 铺满 HiDPI `<canvas class="gsl-canvas">`（`dpr = Math.min(2, devicePixelRatio || 1)`）。
   - 正中叠加光学对焦镜环 `.gsl-lens`（桌面 `214×214px`，窄屏 `≤600px` 缩至 `170×170px`，定位于 `left: 50%; top: 47%`）：同心双发丝环、柔和内高光、外圈 11 条径向校准刻度（避开 12 点位，确保与顶部徽标零重叠），以及居中于 12 点缺口的微标胶囊 `50mm · f/1.4`（`9.5px` 等宽字、`z-index: 2`）。镜环随对焦锁定度 `lock` 做微幅呼吸缩放（`0.978 → 1.000`）。
3. **材质规格读数区 `.gsl-readout`**：
   - 主标题行：材质名 `.gsl-title`（`Inter 600, 21px, letter-spacing: -0.026em`）并排基线对齐工艺副称 `.gsl-finish`（`13px, var(--gsl-muted)`）。
   - 光学参数行 `.gsl-specs`（`JetBrains Mono 500, 12px, tabular-nums`）：`IOR 1.62 · Dispersion 0.028 · Transmission 86%`，滑动过程中三项数值随 `pos` 连续线性插值。
4. **底部触感导航栏 `.gsl-nav`**：左右圆形箭头钮（`34×34px`，`::before` 扩展 `-5px` 热区，按压 `scale(0.92)`）夹持 5 枚圆点胶囊 `.gsl-dots`（选中项宽度平滑展宽为 `22px` 带材质强调色与柔光）。下方一行静默操作提示 `Drag, scroll, or ← → · Keys 1–5`（`10.5px` 等宽弱化字）。

---

## 4. 5 颗光学材质球参数与程序化 Canvas 2D 着色器

按固定顺序排列 5 颗球体（默认居中 `index = 2` `Molten Amber`，使 `0..4` 五颗球体在 `800×500` 中左右完全对称入画）：

| 索引 | 材质名称 | 工艺副称 | IOR | Dispersion | Transmission | 主色标与光学特征 |
|---|---|---|---|---|---|---|
| `0` | `Frosted Quartz` | `Satin Acid-Etched Silica` | `1.46` | `0.013` | `78%` | 暖白 `#FFFFFF` → 冰蓝灰 `#BDCBDD` → `#8FA3BC`，叠 Mulberry32（种子 `0x51A7F00D`）`160×160` 确定性磨砂微颗粒与宽柔柔光箱高光 |
| `1` | `Prism Dichroic` | `Thin-Film Optical Crown` | `1.54` | `0.042` | `94%` | 冰青 `#96DAFF` → 鸢尾紫 `#8E88F4` → 深靛 `#3C3478`，叠加 `screen` 混合薄膜干涉青/紫/玫/暖桃光谱带与左右分离的羽化色散菲涅耳弧 |
| `2` | `Molten Amber` | `Hand-Cast Honey Resin` | `1.62` | `0.028` | `86%` | 炽金核 `#FFF8D6` → 蜂蜜琥珀 `#FCD34D` / `#EA7C14` → 深干邑边 `#9A3412` / `#431407`，叠加左上吸收暗面、右下透射炽光核与羽化内部焦散弧 |
| `3` | `Obsidian Mirror` | `Polished Volcanic Glass` | `2.42` | `0.008` | `12%` | 液态黑曜石 `#06080D` → `#2B3447`，叠加顶部弯曲天空地平线反射、底部银灰反光与高对比弯曲柔光箱窗影 |
| `4` | `Emerald Jade` | `Translucent Imperial Beryl` | `1.66` | `0.018` | `68%` | 薄荷透光核 `#D1FAE5` → 帝王翠绿 `#34D399` / `#059669` → 深松墨绿 `#022C22`，叠内部矿物云絮与柔和玉石焦散弧 |

**几何投影与物理层次（按 `focus = exp(-delta² * 1.55)` 驱动）**：
- 桌面基准半径：`centerR = clamp(min(stageW * 0.106, stageH * 0.305), 72, 86)`，`sideR = centerR * 0.635`，`farR = centerR * 0.46`，步距 `step = clamp(stageW * 0.252, 186, 224)`，水平透视压缩 `x = cx + delta * step * (1 - 0.055 * min(2.2, |delta|))`；窄屏 `≤540px` 对应缩小半径与步距。
- **景深虚化与中心材质觉醒**：离焦球体施加 `ctx.filter = blur(clamp((1 - focus) * 3.8, 0, 4.6)px)` 并叠一层柔和中性透明玻璃薄纱；进入中心镜环后模糊归零（`0px`）、材质内部饱和度与焦散强度由 `0.38` 升至 `1.0`，柔光箱与内反射随 `parallax = clamp(-delta * 0.7, -1, 1)` 产生真实球面视差。
- **无硬边展台与落地焦散影**：在 `horizonY = cy + centerR * 0.88` 处绘制两端及底部平滑淡出至完全透明的展台细线与柔面，球体正下方绘制三层投影（环境软影、底极接触闭塞影、偏移至右下方的彩色透射焦散光斑，`Prism Dichroic` 额外叠加粉橘色散边缘）。
- **通用光学外轮廓**：球内叠加径向菲涅耳掠射高光环（`0.70R → 1.00R`）及 `0.85px` 外缘极细镜面描边，所有弯曲柔光箱高光采用双三次贝塞尔拱形月牙路径，所有内部焦散弧与色散边缘采用双层 `shadowBlur` 羽化描边。

---

## 5. 可中断弹簧物理、完整交互与 URL 参数

- **弹簧物理**：`k = 220`、`d = 24`、固定子步长 `dt = 1 / 240`；满足 `|pos - target| < 0.0004 && |vel| < 0.0008` 即精准吸附 `pos = target, vel = 0`、重绘终帧并彻底停止 `rAF`。
- **交互**：
  - 指针水平拖拽即时打断弹簧（1:1 跟手，超出 `[0, 4]` 呈 `0.32×` 橡皮筋阻尼），松手按滑动速度惯性投射吸附；短按无位移时命中左右侧球体即直接弹簧滑向该球体。
  - 滚轮横向或纵向滚动（节流 `220ms`）顺滑步进相邻球体。
  - 完整键盘操作：`ArrowLeft` / `ArrowUp`、`ArrowRight` / `ArrowDown`、`Home`、`End`、数字键 `1`–`5`；所有控件具清晰 `:focus-visible` 焦点环与 ARIA 朗读；`prefers-reduced-motion: reduce` 下跳过弹簧振荡直接定格切换。
- **URL 参数**：
  - `?index=0..4`（默认 `2`，即 `Molten Amber`）
  - `?theme=light|dark`
  - `?static=1`（冻结在初始状态，零 `rAF`）
- **主封面参数**：`?index=2&static=1`，视口 **`800×500`**（按 `1.6×` DPR 输出 `1280×800`）。
