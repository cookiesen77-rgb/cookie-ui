# 中心绽放弹簧网格菜单（Center-Out Spring Bloom Menu）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Bloom Menu（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

使用 Google Fonts（带 `preconnect` 与 `display=swap`，**严禁**声明任何可变字重后缀的自托管字体名）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)` 自动深色，并用 `html[data-theme="light"|"dark"]` 覆盖（由 URL 参数 `?theme=light|dark` 在 `<head>` 内联脚本设置）。禁止使用任何私有变量前缀。

**浅色主题**：
- `--bg`: `#fcfcfc`
- `--fg`: `#0b0b0b`
- `--card`: `#f5f5f5`
- `--muted-hover`: `rgba(11, 11, 11, 0.045)`
- `--muted-fg`: `#636363`
- `--border`: `rgba(11, 11, 11, 0.08)`
- `--border-strong`: `rgba(11, 11, 11, 0.14)`
- `--shadow-card`: `0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px -6px rgba(0, 0, 0, 0.06)`
- `--focus-ring`: `#171717`
- `--status-fg`: `#636363`

**深色主题**：
- `--bg`: `#151515`，`--fg`: `#f2f2f2`，`--card`: `#1c1c1c`
- `--muted-hover`: `rgba(255, 255, 255, 0.06)`，`--muted-fg`: `#8c8c8c`
- `--border`: `rgba(255, 255, 255, 0.07)`，`--border-strong`: `rgba(255, 255, 255, 0.14)`
- `--shadow-card`: `0 1px 2px rgba(0, 0, 0, 0.25), 0 12px 28px -8px rgba(0, 0, 0, 0.45)`
- `--focus-ring`: `#f5f5f5`，`--status-fg`: `#8c8c8c`

## 3. 页面布局与精确几何

- 居中舞台 `.stage`：`min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px; overflow: hidden;`
- 锚点容器 `.bloom-root`：`position: relative; display: inline-flex; align-items: center; justify-content: center;`，内部占位块 `.bloom-anchor-spacer` 固定 `width: 168px; height: 52px;`。
- 居中形变舞台 `.bloom-stage`：`position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(90vw, 500px); height: 340px; pointer-events: none; z-index: 30;`
- **共享形变壳体 `.bloom-surface`**：
  - `position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(1); overflow: hidden; border: 1px solid var(--border); background: var(--card); box-shadow: var(--shadow-card); pointer-events: auto;`
  - **收起态（触发胶囊）**：`width: 168px; height: 52px; border-radius: 26px;`
    - 内部触发钮 `.bloom-trigger` 居中铺满 `168×52px`，`gap: 9px; font-size: 16px; line-height: 22px; font-weight: 500; color: var(--fg);`
    - 文案 `New` + 右侧 `18×18` 加号 SVG（`viewBox="0 0 24 24"`, `stroke-width="1.75"`, `<path d="M5 12h14"/><path d="M12 5v14"/>`）。
  - **展开态（绽放面板）**：`width: min(90vw, 500px)`（`640×400` 与 `1440×900` 下为 `500px`，`390×844` 下为 `351px`），高度贴合内部面板内容（`~285px`），`border-radius: 26px`。
    - 内部内容容器 `.bloom-panel` 始终绝对居中（`left: 50%; top: 50%; transform: translate(-50%, -50%);`）且宽度锁死为 `targetW - 2`（如 `498px`），确保壳体形变缩放过程中文字与图标**零拉伸变形**。
- **面板顶栏 `.bloom-header`**：
  - `display: flex; align-items: center; justify-content: space-between; padding: 15px 20px; border-bottom: 1px solid var(--border);`
  - 左侧标题：`New item`（`16px / 22px`, `font-weight: 500`, `color: var(--muted-fg)`）
  - 右侧关闭钮 `.bloom-close`：`28×28px` 圆形按钮（`::before { inset: -6px }` 扩热区），内含 `18×18` `×` SVG（`<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`），默认 `--muted-fg`，悬停 `--fg` + `--muted-hover`。
- **3×2 动作网格 `.bloom-grid`**（`role="menu"`）：
  - `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));`
  - 6 枚单元格 `.bloom-item`（`role="menuitem"`）：`display: flex; align-items: center; justify-content: center; padding: 30px 14px; border: 0; background: transparent; color: var(--muted-fg); cursor: pointer;`
  - 静态极细发丝分割线（避免入场动画导致线条闪烁）：
    - 非第 3 列（`:not(:nth-child(3n))`）：`border-right: 1px solid var(--border);`
    - 第 1 行（`:nth-child(-n+3)`）：`border-bottom: 1px solid var(--border);`
  - 悬停（`@media (hover: hover) and (pointer: fine)`）：`color: var(--fg); background: var(--muted-hover);`
  - `:focus-visible`：`color: var(--fg); background: var(--muted-hover); box-shadow: inset 0 0 0 2px var(--focus-ring);`
  - 单元格内层 `.bloom-item-inner`：`display: flex; flex-direction: column; align-items: center; gap: 10px;`
  - 图标 `24×24` 线性几何 SVG（`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`），标签 `16px / 22px`, `font-weight: 500`。
- **6 项中性动作与 SVG 路径**（按行优先顺序）：
  1. `Note`：`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`
  2. `Canvas`：4 枚 `7×7` 圆角 `rx="1"` 矩形，位于 `(3,3)`、`(14,3)`、`(14,14)`、`(3,14)`
  3. `Sheet`：`<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>`
  4. `Space`：`<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>`
  5. `Alert`：`<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>`
  6. `Bookmark`：`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`
- **底部静音回执文字 `.status-note`**：`position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); font-size: 12px; color: var(--status-fg);` 默认隐藏（`opacity: 0`），点击某项后短暂显示 `Selected: <Name>` 2.6 秒后淡出。

## 4. 弹簧形变与中心向外虹膜编排

使用 `requestAnimationFrame` 物理弹簧积分器（4 子步），所有过渡均可随时打断反向：
1. **壳体形变弹簧 `SPRING_FOLDER`**：`stiffness = 300, damping = 32, mass = 0.9`，同步积分 `width`（`168 ↔ targetW`）、`height`（`52 ↔ targetH`）与 `borderRadius`（`26 ↔ 26`），展开带轻微过冲，收起沿同一路径平滑归位。
2. **触发钮按压弹簧 `SPRING_PRESS`**：`stiffness = 500, damping = 30, mass = 0.6`，`pointerdown` 缩至 `0.97`，抬起弹回 `1`。
3. **内容淡入与虹膜裁切**：
   - 展开时触发钮 `90ms` 淡出，面板整体延迟 `120ms` 后经 `200ms` `cubic-bezier(0.16, 1, 0.3, 1)` 淡入；
   - 网格区延迟 `80ms` 后经 `450ms` `cubic-bezier(0.16, 1, 0.3, 1)` 从 `clip-path: inset(45% 34% 45% 34%)` 中心向外打开至 `inset(0% 0% 0% 0%)`。
   - 收起时面板 `100ms` 淡出，触发钮延迟 `70ms` 后 `140ms` 淡入。
4. **径向中心向外交错 `SPRING_SWAP`**：`stiffness = 460, damping = 30, mass = 0.55`。每项延迟 `100ms + Math.hypot(col - 1, row - 0.5) * 70ms`（中列 `135ms`，四角 `178ms`），从 `opacity: 0; scale(0.85); blur(6px)` 弹入终态 `opacity: 1; scale(1); blur(0px)`。

## 5. 键盘导航、减少动态与 URL 参数

- 触发钮：`Enter`/`Space`/`ArrowDown`/`ArrowUp` 展开并聚焦首项 `Note`；鼠标点击打开后也将焦点移入首项（`preventScroll: true`）以支持紧接键盘漫游，且不触发多余键盘焦点框。
- 菜单内 roving `tabindex`：`ArrowLeft`/`ArrowRight`（±1）、`ArrowUp`/`ArrowDown`（±3）钳位在 `0..5`，`Home`/`End` 跳首尾；`Enter`/`Space` 选中并回执关闭、焦点归还触发钮；`Escape` 关闭并归还焦点；点击外部或焦点移出外部静默关闭。
- `prefers-reduced-motion: reduce`：跳过弹簧过冲、虹膜裁切、缩放与模糊，改为 `150ms` 纯透明度切换。
- URL 参数：`?theme=light|dark`、`?open=1`（初始展开）、`?static=1`（跳过入场动效直接静止落定）、`?selected=<Name>`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?open=1&static=1`，浅色模式。
