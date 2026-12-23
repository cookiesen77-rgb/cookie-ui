# 多选标签下拉框（Multi Select）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Multi Select（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/multi-select`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。

## 2. 颜色令牌（浅 / 深双主题）

采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.msl-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--fg-10: rgba(23, 23, 23, 0.1)`，`--fg-07: rgba(23, 23, 23, 0.07)`
- `--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`，`--focus-ring: rgba(23, 23, 23, 0.24)`，`--focus-solid: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--fg-10: rgba(242, 242, 242, 0.12)`，`--fg-07: rgba(242, 242, 242, 0.08)`
- `--card: #1c1c1c`，`--muted: #222222`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`，`--focus-ring: rgba(242, 242, 242, 0.28)`，`--focus-solid: #f2f2f2`

## 3. 中性团队选项数据

默认已选 `["design", "engineering"]`，6 个团队分 2 组：
- **`Product teams`**：
  1. `design` — `"Design"`（圆点 `#f43f5e`）
  2. `engineering` — `"Engineering"`（圆点 `#0ea5e9`）
  3. `product` — `"Product"`（圆点 `#f59e0b`）
  4. `research` — `"Research"`（圆点 `#06b6d4`）
- **`Business teams`**：
  5. `marketing` — `"Marketing"`（圆点 `#10b981`）
  6. `operations` — `"Operations"`（圆点 `#64748b`）

## 4. 精确页面布局与几何

- **居中舞台 `.msl-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: flex-start; justify-content: center; padding: 48px 20px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **组件外框 `.msl-shell`**：`width: 100%; max-width: 384px; min-width: 0;`
- **触发框 `.msl-trigger`**：`position: relative; z-index: 20; display: flex; align-items: center; gap: 8px; min-height: 44px; width: 100%; border-radius: 22px; border: 1px solid var(--border); background: transparent; padding: 6px 10px; cursor: text;`（悬停 `border-color: var(--border-strong)`，`:focus-within` 显 `box-shadow: 0 0 0 2px var(--focus-ring)`）。
  - 折行芯片区 `.msl-chips`：`position: relative; display: flex; flex: 1; min-width: 0; flex-wrap: wrap; align-items: center; gap: 6px;`
  - **已选胶囊芯片 `.msl-chip`**：`display: inline-flex; height: 28px; max-width: 100%; align-items: center; gap: 4px; border-radius: 9999px; background: var(--muted); padding: 0 10px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--fg);`
    - 删除按钮 `.msl-chip-remove`（带 `data-multi-select-remove` 属性与 `aria-label="Remove <label>"`）：`margin-right: -4px; display: grid; width: 20px; height: 20px; place-items: center; border: 0; border-radius: 9999px; background: transparent; color: var(--muted-fg);`（内含 `12×12 X` SVG，悬停 `background: var(--fg-10); color: var(--fg);`）。
  - 内联搜索框 `.msl-input`（`role="combobox" aria-autocomplete="list"`）：`height: 28px; min-width: 64px; flex: 1; border: 0; padding: 0 2px; background: transparent; font-size: 14px; line-height: 20px; color: var(--fg); outline: none;`（未选任何项且关闭时 placeholder 为 `"Choose teams"`，未选且展开时为 `"Search…"`，有已选项时为空）。
  - 右侧 `16×16 ChevronsUpDown` SVG（`color: var(--muted-fg)`）。
- **弹出多选面板 `.msl-panel`**：`position: fixed; z-index: 50; width: <triggerWidth>; border-radius: 16px; border: 1px solid var(--border); background: var(--bg); overflow: hidden;`
  - 列表容器 `.msl-list`（`role="listbox" aria-multiselectable="true" aria-label="Teams"`）：`position: relative; max-height: 268px; overflow-y: auto; overscroll-behavior: contain; padding: 8px; scrollbar-width: none;`
  - 共享活动高亮滑块 `.msl-active-pill`：`position: absolute; left: 8px; right: 8px; top: 0; height: 32px; border-radius: 8px; background: var(--fg-07); pointer-events: none; z-index: 0;`，由 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 在活动行间平滑滑移。
  - 组容器 `.msl-group`：`padding: 2px 0; border: 0; margin: 0;`；组标题 `.msl-group-label`：`padding: 6px 12px; font-size: 11px; line-height: 16px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.12em; color: var(--muted-fg);`
  - 选项行 `.msl-item`（`role="option"`）：`position: relative; z-index: 1; display: flex; width: 100%; align-items: center; gap: 10px; border: 0; border-radius: 8px; background: transparent; padding: 6px 12px; text-align: left; font-size: 14px; line-height: 20px; color: var(--muted-fg);`（活动态或已选态呈 `color: var(--fg)`）。
    - 左侧 `10×10` 圆形色点 + 团队名 + 右侧 `20×20` 勾选槽（`16×16 Check` SVG，选中 `opacity: 1; scale(1)`，未选 `opacity: 0; scale(0.82)`，`140ms EASE_OUT`）。
  - 空状态 `.msl-empty`（`role="status"`）：无匹配项时显示 `"No teams found."`（`padding: 32px 12px; text-align: center; font-size: 14px; color: var(--muted-fg);`）。

## 5. 芯片进退场、多选逻辑与键盘

1. **芯片进场与裁切退场**：新芯片以 `SPRING_SWAP (k=460, d=30, m=0.55)` 从 `translateY(6px) scale(0.92)` 弹入并 `180ms EASE_OUT` 淡入；删除芯片时通过 `clip-path: inset(0 0 0 0% round 8px) → inset(0 0 0 100% round 8px)`（`160ms EASE_OUT`）离场，同时其余芯片经 FLIP + `SPRING_LAYOUT (k=360, d=32, m=0.6)` 平滑补位。
2. **`ListboxPanel` 揭示与动态锚定**：由 `SPRING_MORPH (k=280, d=26, m=1.0)` 驱动 `clip-path`、`opacity` 与 `±6px` 位移；触发框因芯片折行增高或减矮时面板实时跟随定位，贴边自动翻转至上方并保留 `8px` 视口边距。
3. **多选与键盘**：点选或 `Enter`（判 `isComposing`）切换选中项并**保持下拉开启**、清空搜索词、焦点维持在输入框；搜索词为空按 `Backspace` 移除最后一个芯片；支持模糊子序列过滤、`ArrowDown`/`ArrowUp`/`Home`/`End`/`Escape` 与外部点击关闭；收敛、静止、`?static=1` 及减少动态严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1|0`（默认 `0`）、`?values=design,engineering`（空串表示 0 项）、`?active=<value>`、`?query=<text>`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&open=1&values=design,engineering&active=product`，浅色模式。
