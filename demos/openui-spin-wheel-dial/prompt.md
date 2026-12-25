# 工作室调色转盘拨轮（Studio Wheel Clapper Dial）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Spin Wheel Clapper Dial`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0953/DESIGN.md`）的公开视频与可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原游戏/博彩文案或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@500;600`
- CSS 字体栈：
  - `--swd-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
  - `--swd-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.swd-sr-only` 六档字重预热节点（Inter 400/500/600/700 + JetBrains Mono 500/600）与脚本启动 `document.fonts.load(...)`。
- 所有包含 `font-variant-numeric: tabular-nums;` 的 CSS 规则体内必须紧跟 `/* tnum-checked: verified clean separator spacing */`。
- 全局样式包含 `[hidden] { display: none !important; }`；所有 CSS 类名与自定义属性一律使用 `.swd-` / `--swd-` 前缀。

## 2. 三层双主题色板

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（严禁 `?scheme=`）与 `?static=1`，未显式传 `?theme=` 时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时同步。

**浅色 (`light`)**：
- `--swd-bg: #ECEEF2`、`--swd-card: #FFFFFF`、`--swd-card-elevated: #F4F6FA`
- `--swd-border: rgba(15, 23, 42, 0.09)`、`--swd-border-strong: rgba(15, 23, 42, 0.16)`
- `--swd-fg: #14171F`、`--swd-fg-muted: #4E5668`、`--swd-fg-subtle: #606A7E`
- `--swd-btn-bg: #F1F4F9`、`--swd-btn-hover: #E5E9F2`、`--swd-btn-active: #DBE1EE`
- `--swd-brass-accent: #A97B2C`、`--swd-brass-soft: rgba(169, 123, 44, 0.14)`、`--swd-focus-ring: rgba(43, 92, 200, 0.52)`
- `--swd-bezel-outer: #262A34`、`--swd-bezel-inner: #14171E`、`--swd-hub-bg: #1B1F29`、`--swd-hub-bg-hover: #232836`、`--swd-hub-fg: #F8FAFC`
- `--swd-clapper-accent: #C84537`、`--swd-clapper-accent-dark: #972E23`、`--swd-swatch-ring: rgba(255, 255, 255, 0.9)`
- `--swd-kbd-bg: #FFFFFF`、`--swd-kbd-border: rgba(15, 23, 42, 0.14)`
- `--swd-shadow-card: 0 22px 48px -14px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06)`
- `--swd-shadow-wheel: 0 18px 34px -10px rgba(15, 23, 42, 0.24), 0 4px 12px rgba(15, 23, 42, 0.10)`

**深色 (`dark`)**：
- `--swd-bg: #0B0D12`、`--swd-card: #151821`、`--swd-card-elevated: #1D212D`
- `--swd-border: rgba(255, 255, 255, 0.10)`、`--swd-border-strong: rgba(255, 255, 255, 0.18)`
- `--swd-fg: #F3F5FA`、`--swd-fg-muted: #9BA4B6`、`--swd-fg-subtle: #8892A6`
- `--swd-btn-bg: #1F2431`、`--swd-btn-hover: #293041`、`--swd-btn-active: #323A4E`
- `--swd-brass-accent: #DFB66A`、`--swd-brass-soft: rgba(223, 182, 106, 0.16)`、`--swd-focus-ring: rgba(107, 149, 242, 0.62)`
- `--swd-bezel-outer: #2A303E`、`--swd-bezel-inner: #0F1218`、`--swd-hub-bg: #222735`、`--swd-hub-bg-hover: #2B3244`、`--swd-hub-fg: #F8FAFC`
- `--swd-clapper-accent: #D95344`、`--swd-clapper-accent-dark: #A13327`、`--swd-swatch-ring: rgba(21, 24, 33, 0.92)`
- `--swd-kbd-bg: #252A38`、`--swd-kbd-border: rgba(255, 255, 255, 0.14)`
- `--swd-shadow-card: 0 26px 56px -14px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.44)`
- `--swd-shadow-wheel: 0 20px 38px -8px rgba(0, 0, 0, 0.76), 0 6px 14px rgba(0, 0, 0, 0.48)`

## 3. 页面布局与精确几何

- **居中舞台 `.swd-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 14px 16px; background: var(--swd-bg); overflow-x: clip;`
- **主卡片 `.swd-card`**：`width: 100%; max-width: 416px; border-radius: 26px; padding: 16px 20px 18px; background: var(--swd-card); border: 1px solid var(--swd-border); box-shadow: var(--swd-shadow-card); display: flex; flex-direction: column; align-items: center; gap: 10px;`（在 `800×500` 视口下总高约 `454px`，上下余量均衡、零滚动溢出）。
- **顶栏 `.swd-header`**（`width: 100%; height: 28px; display: flex; align-items: center; justify-content: space-between;`）：
  - 左侧 `.swd-brand`：`7×7` 黄铜状态圆点（带 `3px` 柔环）+ 大写标题 `STUDIO WHEEL`（`11px; font-weight: 700; letter-spacing: 0.14em;`）。
  - 右侧 `.swd-header-actions`（`gap: 8px`）：等宽索引读数 `.swd-index-readout`（`JetBrains Mono 600 11px tabular-nums`，显示 `01 / 08`）+ 音效开关胶囊按钮 `.swd-sound-btn`（`height: 28px; border-radius: 9999px; padding: 0 10px 0 8px;`，带 `::before` 扩展热区、内联扬声器 SVG 与 `Tick`/`Muted` 文案，`aria-pressed` 同步）。
- **转盘装配区 `.swd-wheel-stage`**（`width: 284px; height: 294px; position: relative; display: flex; align-items: flex-end; justify-content: center; margin-top: -2px;`）：
  - **外框底壳 `.swd-wheel-shell`**（`276×276` 圆形，`role="slider"`, `tabindex="0"`, `touch-action: none`）：深色径向金属底壳与多层投影。
  - **旋转转子 `.swd-rotor`**（`268×268` 内联 `<svg viewBox="0 0 320 320">`）：
    - 外圈拉丝黄铜金属框（圆心 `160,160`，外半径 `156`，内半径 `136`，斜向金属渐变 `#F5E4B8 → #C89E4F → #F8EBC7 → #9D7531 → #E5C682` 与内外倒角描边）。
    - 8 个等分扇区（每区 `45°`，外半径 `136`，内半径 `40`，径向釉面渐变 + `1.15px` 浅金分隔线）；扇区 `i` 以 `i * 45°` 居中排布，正立状态含两行居中标签（主名 `y=45, 11px 700`、副词 `y=57.5, 10px 500`）与 `y=84` 处独特几何线框 SVG 图标。选中扇区叠加 `.swd-wedge-active` 亮边与柔和内光，落定时执行一次 `420ms` 轻微脉冲。
    - 8 枚圆顶黄铜外缘立柱（轨道半径 `146`，位于 8 条扇区边界 `22.5° + i×45°`，半径 `4.9px`，带偏置阴影、金属径向渐变与高光点）。
  - **静止漫反射罩 `.swd-sheen`**：顶左微柔高光叠加层（`pointer-events: none`），保持环境光源静止。
  - **中央 `SPIN` 轮毂按钮 `.swd-hub-ring` + `.swd-hub-btn`**：`78×78` 圆形拉丝黄铜锥形渐变外环包覆 `70×70` 深色缎面按键，内置光学居中 `SPIN`（`12px 700 letter-spacing: 0.16em`）与 `16×2px` 细黄铜指示条；按下时缩放至 `0.93` 并收紧阴影。
  - **顶部弹簧棘爪 `.swd-clapper-mount` + `.swd-clapper-pivot`**（`34×46`，悬停于 12 点钟外缘正上方，`transform-origin: 50% 13px`）：黄铜外壳 + 暖朱红内芯水滴状拨片与顶部轴销，尖端探入外缘立柱轨道；旁配落定一次性 6 线星芒闪烁 `.swd-burst`。
- **底部色板结果卡 `.swd-result`**（`width: 100%; min-height: 76px; border-radius: 16px; padding: 12px 14px; background: var(--swd-card-elevated); border: 1px solid var(--swd-border);`）：
  - 左：`40×40` 圆角 `11px` 主题色块 `.swd-result-swatch`（内嵌当前扇区几何 SVG 图标）+ 标题 `.swd-result-name`（`15px 700`）+ 等宽十六进制色值 `.swd-result-hex`（`JetBrains Mono 500 11px tabular-nums`）+ 单行创意短述 `.swd-result-prompt`（`12px 500`）。
  - 右：3 枚重叠 `15×15` 配套色点 `.swd-chip-row`（`-4px` 间距，`2px` 表面色环）+ 左右微调小按钮 `.swd-nudge-group`（`24×22` 圆角 `6px`，带 `::before` 扩展热区）。

## 4. 8 组工作室色板扇区数据

| idx | 名称 | 两行标签 | 主色 Hex | 渐变（内 → 外） | 配套三色 | 短述 | 几何图标 |
|---:|---|---|---|---|---|---|---|
| 0 | `Cobalt Grid` | `Cobalt` / `Grid` | `#2B5CC8` | `#366BE0` → `#1D4196` | `#2B5CC8`, `#6B95F2`, `#DCE7FF` | `Blueprint ink · Structural grid` | 2×2 建筑方格 |
| 1 | `Amber Film` | `Amber` / `Film` | `#C4681A` | `#D87A28` → `#994B0E` | `#C4681A`, `#EFA85D`, `#FCE7CE` | `Tungsten 35mm · Golden hour` | 胶片画幅与光圈 |
| 2 | `Emerald Ink` | `Emerald` / `Ink` | `#1C785D` | `#249171` → `#125541` | `#1C785D`, `#4EB896`, `#D5F2E7` | `Botanical press · Mineral ink` | 钢笔墨尖菱形 |
| 3 | `Coral Clay` | `Coral` / `Clay` | `#CC5140` | `#DF6452` → `#9E3729` | `#CC5140`, `#F09788`, `#FDE2DD` | `Kiln terracotta · Matte clay` | 陶艺双拱门 |
| 4 | `Slate Mono` | `Slate` / `Mono` | `#3E4758` | `#4F5A6E` → `#272E3A` | `#3E4758`, `#7C889E`, `#E3E8F0` | `Swiss editorial · Crisp graphite` | 同心圆与横轴 |
| 5 | `Violet Mist` | `Violet` / `Mist` | `#694BB3` | `#7E5EC9` → `#4A3188` | `#694BB3`, `#A68CE3`, `#ECE5FC` | `Twilight wash · Soft diffusion` | 三层弧波与星点 |
| 6 | `Ochre Print` | `Ochre` / `Print` | `#A97E18` | `#C09222` → `#805C0B` | `#A97E18`, `#E2BF5E`, `#FBF1CE` | `Letterpress cotton · Warm ochre` | 套印十字准星 |
| 7 | `Teal Glass` | `Teal` / `Glass` | `#197988` | `#2391A2` → `#105763` | `#197988`, `#56B8C6`, `#D4F1F5` | `Refractive glass · Cool prism` | 折面菱形棱镜 |

## 5. 物理模型、音频与零空转门禁

- **旋转减速与凹槽微弹簧**：点击中央 `SPIN`（或 `Space`/`Enter`）赋予 `1080–1620 deg/s` 顺时针角速度，按粘滞阻尼 + 库仑摩擦减速，低速经过立柱时施加正弦立柱阻力，角速度低于 `26 deg/s` 后切换至凹槽微弹簧（`k=190, d=21`）平稳落定至最近扇区中心并点亮结果卡；单次旋转期间阻止 `SPIN` 重复提交，切向拖拽转盘可随时捕获、反转或甩动。
- **顶部棘爪弹簧**：每当 8 枚外缘立柱越过 12 点钟位置，按旋转方向向棘爪施加反向偏转冲量（顺时针转盘将下垂尖端拨向右侧即负角度），由 Hooke 弹簧（`k=620, d=16`）高频回弹归零。
- **Web Audio 合成咔嗒声**：首次用户手势后惰性创建 `AudioContext`，用带通滤波短噪声 + 衰减三角波合成木质/金属拨片声，落定播放柔和双音和弦；支持右上角按钮或 `M` 键静音切换，页面初始加载与 `?static=1` 不创建音频上下文。
- **无障碍与降级**：支持 `Space`/`Enter` 旋转、`ArrowLeft`/`ArrowRight` 步进微调、`Home`/`End` 跳首尾、`M` 切音效；`aria-live="polite"` 落定播报一次；`prefers-reduced-motion: reduce` 移除过冲与动画直接切换；静止、`?static=1` 与收敛后严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?segment=0..7`（默认 `0`，对应扇区正对 12 点钟棘爪并显示结果卡）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?segment=0&static=1`，浅色模式。
