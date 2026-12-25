# 变形色块取色器（Morphing Color Picker）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Color Picker（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/color-picker`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--cpk-font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--cpk-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 内置隐藏字体预热节点（覆盖 Inter `400`/`500`/`600` 与 JetBrains Mono `400`/`500`）并调用 `document.fonts.load` 预热。
- 所有启用 `font-variant-numeric: tabular-nums` 的规则块内必须附带 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌与命名规范（浅 / 深双主题）

全部 CSS 类与自定义属性统一使用 `.cpk-` / `--cpk-` 前缀，并含 `[hidden] { display: none !important; }`。三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件，同步处理 `?static=1`。

- **浅色令牌**：
  - `--cpk-bg: #fcfcfc`、`--cpk-surface: #ffffff`、`--cpk-surface-subtle: #f4f4f5`、`--cpk-surface-hover: #eaecef`
  - `--cpk-fg: #171717`、`--cpk-fg-muted: #6b6b6b`
  - `--cpk-border: rgba(23, 23, 23, 0.10)`、`--cpk-border-strong: rgba(23, 23, 23, 0.24)`、`--cpk-socket-border: rgba(23, 23, 23, 0.22)`、`--cpk-ring-active: rgba(23, 23, 23, 0.76)`、`--cpk-focus: #171717`、`--cpk-inset-ring: rgba(0, 0, 0, 0.10)`
  - `--cpk-panel-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 32px -8px rgba(0, 0, 0, 0.16)`、`--cpk-pill-shadow: 0 1px 2px rgba(0, 0, 0, 0.07)`、`--cpk-trigger-shadow: 0 1px 2px rgba(0, 0, 0, 0.04)`
  - `--cpk-thumb-shadow: 0 0 0 1px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.26)`、`--cpk-loupe-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12), 0 6px 16px rgba(0, 0, 0, 0.28)`
  - `--cpk-success: #16a34a`、`--cpk-success-bg: rgba(22, 163, 74, 0.10)`、`--cpk-danger: #dc2626`
- **深色令牌**：
  - `--cpk-bg: #141415`、`--cpk-surface: #1c1c1f`、`--cpk-surface-subtle: #252529`、`--cpk-surface-hover: #2e2e34`
  - `--cpk-fg: #f4f4f5`、`--cpk-fg-muted: #9a9aa2`
  - `--cpk-border: rgba(255, 255, 255, 0.10)`、`--cpk-border-strong: rgba(255, 255, 255, 0.24)`、`--cpk-socket-border: rgba(255, 255, 255, 0.24)`、`--cpk-ring-active: rgba(244, 244, 245, 0.85)`、`--cpk-focus: #f4f4f5`、`--cpk-inset-ring: rgba(255, 255, 255, 0.12)`
  - `--cpk-panel-shadow: 0 1px 2px rgba(0, 0, 0, 0.30), 0 16px 40px -8px rgba(0, 0, 0, 0.56)`、`--cpk-pill-shadow: 0 1px 3px rgba(0, 0, 0, 0.36)`、`--cpk-trigger-shadow: 0 1px 2px rgba(0, 0, 0, 0.24)`
  - `--cpk-thumb-shadow: 0 0 0 1px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.44)`、`--cpk-loupe-shadow: 0 0 0 1px rgba(0, 0, 0, 0.24), 0 8px 18px rgba(0, 0, 0, 0.48)`
  - `--cpk-success: #4ade80`、`--cpk-success-bg: rgba(74, 222, 128, 0.14)`、`--cpk-danger: #f87171`

## 3. 精确页面布局与几何

- **居中舞台 `.cpk-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 24px 16px; background: var(--cpk-bg); overflow-x: clip;`
- **外框容器 `.cpk-shell`**：`width: 288px; max-width: 100%; min-height: 386px; display: flex; flex-direction: column; align-items: flex-start;`（保证展开前后触发钮不跳动，并在 `800×500` 中垂直水平居中）。
- **触发胶囊按钮 `.cpk-trigger`**：`height: 40px; width: fit-content; border-radius: 9999px; border: 1px solid var(--cpk-border); background: var(--cpk-surface); padding: 0 12px 0 8px; gap: 10px; box-shadow: var(--cpk-trigger-shadow);`
  - 色块槽 `.cpk-chip-slot`：`24×24px`，底层虚线空槽 `.cpk-chip-socket`（`1px dashed var(--cpk-socket-border)`，圆角 `9999px`），闭合时上覆 `.cpk-chip`（`border-radius: 12px`，`inset 0 0 0 1px var(--cpk-inset-ring)`，填充当前色；展开时隐藏露出虚线槽）。
  - 十六进制读数 `.cpk-trigger-hex`：JetBrains Mono `13px / 18px`，字重 `500`，`letter-spacing: 0.01em`，全大写，含 `tabular-nums` + `/* tnum-checked: Inter spacing verified */`。
  - 折叠箭头 `.cpk-trigger-chevron`：`14×14` SVG（`viewBox="0 0 24 24"`, `stroke-width="2"`, `d="M6 9l6 6 6-6"`），展开态旋转 `180deg`。
- **悬浮取色面板 `.cpk-panel`**（`role="dialog"`, `aria-label="Color picker"`）：`position: absolute; top: calc(100% + 8px); left: 0; width: 100%; max-width: 288px; padding: 12px; display: flex; flex-direction: column; gap: 12px;`；背景层 `.cpk-panel-bg` 独立淡入淡出（`border-radius: 16px; border: 1px solid var(--cpk-border); background: var(--cpk-surface); box-shadow: var(--cpk-panel-shadow);`）。
  1. **2D 饱和度 / 明度色域 `.cpk-area`**：`height: 160px; width: 100%; border-radius: 12px; cursor: crosshair;`（不设 `overflow: hidden` 避免边缘手柄被裁切）。背景为 `linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, hsl(H 100% 50%))`，内叠发丝环 `.cpk-area-ring` 与共享变形纯色遮罩 `.cpk-area-veil`。
     - 手柄 `.cpk-thumb`：`18×18px` 圆形，中心定位（`translate(-50%, -50%)`），内点 `.cpk-thumb-dot` 具 `3px solid #ffffff` 描边与 `var(--cpk-thumb-shadow)`。
     - 拖拽放大镜 `.cpk-loupe`：`40×40px` 水滴形（内层 `-45deg` 旋转，`border-radius: 50% 50% 50% 0`，`3px solid #ffffff` 与 `var(--cpk-loupe-shadow)`），位于手柄上方 `12px`。
  2. **色相光谱滑轨 `.cpk-hue`**：`height: 14px; width: 100%; border-radius: 9999px;`，背景 7 色标彩虹渐变（`#ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%`），内嵌轨 `.cpk-hue-rail` 左右各缩进 `9px` 使 `18×18px` 手柄贴齐圆角两端。
  3. **格式切换与编辑区 `.cpk-controls`**（`gap: 8px`）：
     - 分段切换条 `.cpk-format-bar`（`role="tablist"`）：3 等分网格（`HEX` / `RGB` / `HSL`），`padding: 2px; border-radius: 9999px; background: var(--cpk-surface-subtle); border: 1px solid var(--cpk-border);`，按钮高 `24px`、Inter `11px`、`font-weight: 600`、`letter-spacing: 0.04em`，底层 `.cpk-format-pill` 以弹簧滑移至激活项。
     - 值输入行 `.cpk-value-row`（`gap: 8px`）：
       - `HEX` 态：前缀 `#` + 胶囊输入框（`height: 36px; border-radius: 9999px; padding: 0 12px 0 25px;`，JetBrains Mono `13px/500`，全大写，`tabular-nums`）；合法 6 位即时预览，失焦/回车校验非法值时左右抖动 `300ms` 并还原。
       - `RGB` / `HSL` 态：3 列等宽数字胶囊框（`height: 36px; text-align: center;`）配底部 `10px` 通道标签（`R/G/B` 或 `H/S/L`），支持上下方向键微调（`±1` / `Shift ±10`）。
       - 一键复制按钮 `.cpk-copy-btn`：`36×36px` 圆形按钮，内嵌复制图标（`rect x="9" y="9" width="13" height="13" rx="2.5"` + `path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"`）与确认对勾图标（`path d="M5 12.5l4.5 4.5L19 7.5"`, `stroke-width="2.4"`），点击复制当前格式色值并切换绿底绿框确认态 `1600ms`。
  4. **6 个工作室预设色板 `.cpk-swatches`**：`padding: 3px; justify-content: space-between;`，6 枚 `26×26px` 圆形色块按序排列：
     1. `#4F6BFF`（Cobalt Indigo，默认色）
     2. `#0EA5E9`（Sky Cyan）
     3. `#10B981`（Emerald Mint）
     4. `#F59E0B`（Amber Gold）
     5. `#F43F5E`（Coral Rose）
     6. `#8B5CF6`（Violet Iris）
     - 选中环 `.cpk-swatch-ring`：`32×32px` 圆形（`2px solid var(--cpk-ring-active)`），切换预设时沿轻微上抛弧线弹簧滑跃；拖至非预设颜色时平滑淡出缩小。

## 4. 弹簧物理、交互与可访问性

- 弹簧常数：
  - `SPRING_MORPH`（色块 ↔ 2D 色域 FLIP 变形）：`stiffness: 320, damping: 28, mass: 1.0`
  - `SPRING_LAYOUT`（格式胶囊与预设选中环）：`stiffness: 360, damping: 32, mass: 0.6`
  - `SPRING_GLIDE`（色域与色相拖拽跟随）：`stiffness: 700, damping: 50, mass: 0.5`
  - `SPRING_PRESS`（手柄按压与倾斜归位）：`stiffness: 500, damping: 30, mass: 0.6`
  - `SPRING_LOUPE`（拖拽放大镜抬升过冲）：`stiffness: 520, damping: 24, mass: 0.6`
- 展开时触发色块通过 FLIP 变形为 2D 色域，同时纯色遮罩 `360ms` 淡出露出光谱，背景层延迟 `90ms` 淡入，下方 3 组控件以 `35ms` 错峰滑入；收起时反向收缩回虚线槽且随时可打断。
- 2D 色域支持指针拖拽与键盘方向键微调（`Arrow` `±1%`，`Shift+Arrow` `±5%`，`Home/End`、`PageUp/PageDown`）；色相滑轨支持拖拽与方向键（`±1°` / `Shift ±5°`）；拖拽时放大镜抬升并随水平速度摆动（`[-400, 400] %/s → [16deg, -16deg]`）。
- 支持点击触发钮切换收起、点击面板外部收起、`Escape` 收起并把焦点归还触发钮；`prefers-reduced-motion: reduce`、静止收敛态与 `?static=1` 严格 `0` 空转 `rAF`。

## 5. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1`、`?color=3B82F6`（不含 `#` 的 6 位或 3 位十六进制色值，默认 `4F6BFF`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?static=1&open=1&color=4F6BFF`，浅色模式。
