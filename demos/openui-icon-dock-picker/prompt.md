# 3D 磨砂玻璃托架应用图标选择器（3D Glass Shelf App Icon Dock Picker）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `App Icon Dock Picker`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0929/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文 100% 中性化虚构品牌（`Kino Studio`），严禁出现原 App 品牌名、手机边框或真实系统商标。

## 1. 字体与加载

- 通过 Google Fonts `<link>`（带 `preconnect` 与 `&display=swap`）加载固定字重：`Inter:wght@400;500;600;700`。
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 包含 `.sr-only` 四档字重（400/500/600/700）预热节点并在脚本启动时调用 `document.fonts.load(...)`。
- 所有包含 `font-variant-numeric: tabular-nums;` 的规则体内须写 `/* tnum-checked: verified clean separator spacing */`。
- 全局须写 `[hidden] { display: none !important; }`。

## 2. 双主题色板与类名规范

类名前缀统一 `.idp-`。按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本仅读取 `?theme=light|dark`（**严禁 `?scheme=`**）与 `?static=1`；同时监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以跟随系统浅深切换。

**浅色 (`light`)**：
- `--idp-bg: #EAECEF`、`--idp-bg-radial: radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.72), rgba(234, 236, 239, 0) 64%)`
- `--idp-card: #FFFFFF`、`--idp-card-border: rgba(15, 23, 42, 0.08)`、`--idp-card-shadow: 0 24px 54px -16px rgba(15, 23, 42, 0.14), 0 6px 16px -4px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)`
- `--idp-surface-well: #F5F6F9`、`--idp-surface-well-border: rgba(15, 23, 42, 0.06)`
- `--idp-fg: #14171F`、`--idp-fg-secondary: #475062`、`--idp-fg-muted: #657085`、`--idp-divider: rgba(15, 23, 42, 0.09)`
- `--idp-btn-bg: #F0F2F6`、`--idp-btn-hover: #E5E9F1`、`--idp-btn-active: #DBE0EB`、`--idp-pill-bg: #ECEFF5`
- `--idp-accent: #2563EB`、`--idp-accent-soft: rgba(37, 99, 235, 0.11)`、`--idp-accent-text: #1D4ED8`、`--idp-focus-ring: rgba(37, 99, 235, 0.56)`
- 指示蓝点：`--idp-dot-core: #60A5FA`、`--idp-dot-mid: #2563EB`、`--idp-dot-edge: #1D4ED8`、`--idp-dot-glow: rgba(37, 99, 235, 0.52)`
- 3D 磨砂玻璃托架：
  - 顶面 `--idp-shelf-top-bg: linear-gradient(180deg, rgba(216, 222, 234, 0.44) 0%, rgba(238, 241, 247, 0.86) 56%, rgba(255, 255, 255, 0.96) 100%)`
  - 前唇 `--idp-shelf-lip-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(232, 236, 244, 0.94) 55%, rgba(212, 218, 230, 0.90) 100%)`、`--idp-shelf-shadow: 0 12px 22px -6px rgba(15, 23, 42, 0.18), 0 4px 8px -2px rgba(15, 23, 42, 0.10), 0 1px 2px rgba(15, 23, 42, 0.08)`
- 弹窗：`--idp-scrim: rgba(15, 23, 42, 0.26)`、`--idp-modal-bg: rgba(250, 251, 253, 0.88)`、`--idp-modal-border: rgba(255, 255, 255, 0.84)`

**深色 (`dark`)**：
- `--idp-bg: #0B0D12`、`--idp-card: #161922`、`--idp-card-border: rgba(255, 255, 255, 0.10)`、`--idp-surface-well: #1D212D`
- `--idp-fg: #F3F5FA`、`--idp-fg-secondary: #C5CDDC`、`--idp-fg-muted: #8C96AA`、`--idp-divider: rgba(255, 255, 255, 0.10)`
- `--idp-btn-bg: #232836`、`--idp-btn-hover: #2C3345`、`--idp-pill-bg: #252B3B`
- `--idp-accent: #60A5FA`、`--idp-accent-soft: rgba(96, 165, 250, 0.15)`、`--idp-accent-text: #93C5FD`、`--idp-focus-ring: rgba(96, 165, 250, 0.62)`
- 玻璃托架切换为烟熏黑蓝半透玻璃（顶面 `rgba(56,65,86,0.34) → rgba(38,44,60,0.78) → rgba(64,74,98,0.88)`，前唇带 `rgba(255,255,255,0.28)` 顶高光与深投影），弹窗底 `rgba(28, 32, 44, 0.88)`。

## 3. 页面布局与精确几何

- **舞台 `.idp-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: clip;`
- **主卡片 `.idp-card`**：`position: relative; width: 100%; max-width: 516px; border-radius: 28px; padding: 20px 24px 22px; overflow: hidden;` 内含 `.idp-sheet-body`（`display: flex; flex-direction: column; gap: 16px;`）。
- **顶栏 `.idp-header`**：3 列网格 `1fr auto 1fr`（高 `30px`）：
  - 左：序号胶囊 `.idp-counter`（高 `24px; padding: 0 9px; border-radius: 9999px; font-size: 11px; font-weight: 600; tabular-nums;` 显示 `2 / 5`）。
  - 中：标题 `.idp-title`（`App Icon`，`15px; font-weight: 600; letter-spacing: -0.015em;`）。
  - 右：一对 `28×28` 圆形步进钮 `.idp-nav-btn`（左/右尖括号 SVG，`gap: 4px`）。
- **顶部当前图标预览区 `.idp-preview-well`**：
  - `padding: 16px 18px; border-radius: 20px; display: flex; align-items: center; gap: 18px; background: var(--idp-surface-well);`
  - 左侧 `.idp-preview-badge`：`76×76px; border-radius: 19px; overflow: hidden;` 渲染当前选中的高质感 SVG 图标，内置 `.idp-preview-sheen` 斜向高光扫光层（切换时触发一次性 `520ms` 扫光 + `340ms` 轻微回弹缩放，动画结束即移除类名，静止不运行）。
  - 右侧 `.idp-preview-meta`：
    - 眉标 `.idp-preview-eyebrow`：`6px` 蓝色实心圆点 + `ACTIVE BADGE`（`10.5px; font-weight: 600; letter-spacing: 0.08em; uppercase`）。
    - 主标题行：`19px; font-weight: 700; letter-spacing: -0.025em;` 图标主题名（默认 `Obsidian`）+ `12px; font-weight: 500;` 虚构工作室名 `Kino Studio`。
    - 描述 `.idp-preview-desc`：`12.5px` 单行材质说明。
    - 底部标签行：浅蓝工艺胶囊 `.idp-finish-pill`（高 `20px; padding: 0 8px; font-size: 11px; font-weight: 600;`）+ `11px` 键盘提示 `Use ← → or tap`。
- **拟物 3D 磨砂玻璃托架区 `.idp-dock-section`**（`padding-top: 12px;`）：
  - 底层 `.idp-shelf-wrap`（`position: absolute; left: 6px; right: 6px; bottom: 24px; height: 44px; z-index: 1;`）：
    - `.idp-shelf-perspective`（`height: 36px; perspective: 360px; perspective-origin: 50% 0%;`）内放 `.idp-shelf-deck`（`height: 46px; transform: rotateX(58deg); transform-origin: 50% 100%; backdrop-filter: blur(12px) saturate(140%);`）形成真实梯形透视玻璃台面，并叠斜向玻璃微高光。
    - `.idp-shelf-lip`（`height: 8px; border-radius: 1px 1px 5px 5px;`）表现玻璃前缘厚度、顶发丝亮边与底部多层软阴影。
    - `.idp-shelf-dot`（`width: 9px; height: 5px; bottom: 13px; border-radius: 9999px;`）发光钴蓝透视椭圆指示点，由物理弹簧（`k=360, d=28`）水平滑向当前选中图标正下方。
  - 上层 `.idp-dock-list`（`role="radiogroup"`，`grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; padding: 0 16px; z-index: 2;`）：
    - 5 枚 `.idp-dock-btn`（`role="radio"`，roving `tabindex`）：
      - 图标块 `.idp-tile-wrap`：`64×64px; border-radius: 16px;` 未选中 `scale(0.94)`，选中态弹性抬起 `translateY(-7px) scale(1.09)`（`320ms cubic-bezier(0.22, 1.32, 0.36, 1)`），按下态 `scale(0.90)`，仅在 `@media (hover: hover) and (pointer: fine)` 下未选中项悬停微抬 `translateY(-4px) scale(1.01)`。
      - 镜像倒影 `.idp-tile-reflection`：`60×20px; margin-top: 2px; overflow: hidden; opacity: 0.44; filter: blur(0.9px);`（内置 `60×60` SVG 沿 `50% 50%` 执行 `scaleY(-1)` 将图标底缘精准映射至倒影顶缘）并以 `mask-image: linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.24) 52%, transparent 94%)` 向下渐隐到玻璃台面；选中抬起时倒影变软下沉（`opacity: 0.30; translateY(3px) scaleX(1.02); filter: blur(1.4px)`）。
      - 底部标签 `.idp-dock-label`：`11.5px; margin-top: 8px;`，选中项加粗至 `600` 并转主前景色。
  - 移动端适配（`@media (max-width: 460px)`）：卡片内边距缩至 `18px 16px 20px`，预览图标 `64×64px`，托架图标 `52×52px`、`gap: 6px; padding: 0 8px`，确保 390px 宽度零横向溢出。

## 4. 5 套原创多图层内联 SVG 图标（`Kino Studio` 几何折带徽标）

每个图标均为 `viewBox="0 0 100 100"` 原创多图层 SVG（使用实例唯一渐变 ID 避免同页碰撞），含主底色渐变、光晕/材质层、带柔和投影的双片几何 `K` 折带徽标、顶弧高光玻璃层与内描边倒角环：

| idx | Name | Finish | 视觉配色与材质 |
|---:|---|---|---|
| 0 | `Prism` | `Iridescent Glass` | 深靛蓝渐变底 `#2B2E8F → #131245` + 青蓝/珊瑚粉双色折带 |
| 1 | `Obsidian` | `Matte Carbon` | **默认项**：哑光黑炭陶瓷 `#2D313C → #0B0C10` + 精加工铂银金属折带与细外环 |
| 2 | `Terracotta` | `Kiln Ceramic` | 窑变陶土赭红 `#E47A53 → #8A2B18` + 暖瓷白折带 |
| 3 | `Aurora` | `Emerald Foil` | 极光墨绿青渐变 `#0D5C54 → #132347` + 薄荷青玉折带与极光晕 |
| 4 | `Blueprint` | `Drafting Vellum` | 工程蓝图蓝 `#2563EB → #123487` + 20px 精细网格、虚线圆与白色线框折带 |

## 5. 毛玻璃确认弹窗与交互细节

- 点击任意托架图标或在聚焦图标上按 `Enter` / `Space`：立即切换选中态、驱动指示蓝点弹簧滑动、播放预览徽章高光扫光，并弹出居中于卡片内的毛玻璃确认弹窗 `.idp-modal-backdrop`（`backdrop-filter: blur(2.5px)` 遮罩 + `width: min(308px, 100%); border-radius: 20px; backdrop-filter: blur(22px) saturate(180%);`）：
  - 左 `52×52px` 当前图标 + 右标题 `App icon updated to "<Name>".` 与副文案 `Kino Studio badge and dock reflection refreshed.`
  - 底部 `1px` 分隔线 + 通栏 `44px` `OK` 主按钮。
  - 弹簧入场（`scale(0.92) translateY(8px) → scale(1) translateY(0)`，`260ms cubic-bezier(0.22, 1.28, 0.36, 1)`）。弹窗打开时背景设 `inert`；按 `Escape`、点击 `OK` 或遮罩防误关点击（按下与抬起均落于遮罩且位移 `< 8px`）后关闭并把焦点还给当前图标按钮。
- 支持左右拖动/轻甩托架（带橡胶阻力与弹簧回弹，超过阈值切换相邻图标）、点击左右步进按钮及键盘 `ArrowLeft` / `ArrowRight` / `Home` / `End` 浏览切换。
- 初始加载、`?static=1`、弹簧收敛后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`、`?icon=0..4`（默认 `1`，即 `Obsidian`）、`?confirm=0|1`（默认 `0`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?icon=1&static=1`，浅色模式。
