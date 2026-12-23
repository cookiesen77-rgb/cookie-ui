# 可搜索下拉框（Combobox）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Combobox（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/motion/combobox`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。

## 2. 颜色令牌（浅 / 深双主题）

采用三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.cbx-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`，`--focus-ring: rgba(23, 23, 23, 0.24)`，`--focus-solid: #171717`
- 徽章色：amber（`rgba(251,191,36,0.2)` / `#b45309`）、sky（`rgba(56,189,248,0.2)` / `#0369a1`）、emerald（`rgba(52,211,153,0.2)` / `#047857`）、rose（`rgba(251,113,133,0.2)` / `#be123c`）

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #222222`，`--muted-fg: #949494`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`，`--focus-ring: rgba(242, 242, 242, 0.28)`，`--focus-solid: #f2f2f2`
- 徽章色：amber（`rgba(251,191,36,0.2)` / `#fcd34d`）、sky（`rgba(56,189,248,0.2)` / `#7dd3fc`）、emerald（`rgba(52,211,153,0.2)` / `#6ee7b7`）、rose（`rgba(251,113,133,0.2)` / `#fda4af`）

## 3. 中性工作区选项数据

标签 `"Workspace"`，默认选中 `"studio"`，4 个工作区分 2 组（`Recent` 与 `Workspaces`，组间含 `1px` 分隔线）：
1. `studio` — `"Design studio"` / `"12 projects"` | 组 `Recent` | amber 徽章 + `Component` 菱格内联 SVG
2. `product` — `"Product team"` / `"8 projects"` | 组 `Recent` | sky 徽章 + `Layers3` 叠层内联 SVG
3. `playground` — `"Playground"` / `"24 experiments"` | 组 `Workspaces` | emerald 徽章 + `Blocks` 拼块内联 SVG
4. `archive` — `"Component archive"` / `"41 components"` | 组 `Workspaces` | rose 徽章 + `Box` 立方体内联 SVG

## 4. 精确页面布局与几何

- **居中舞台 `.cbx-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: flex-start; justify-content: center; padding: 36px 20px 24px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **组件外框 `.cbx-shell`**：`width: 100%; max-width: 288px; min-width: 0;`
- **字段标签 `.cbx-field-label`**：`margin: 0 0 8px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg);`（文案 `Workspace`）。
- **触发胶囊框 `.cbx-trigger`**：`position: relative; z-index: 20; display: flex; align-items: center; justify-content: space-between; gap: 10px; height: 48px; width: 100%; border-radius: 9999px; border: 1px solid var(--border); background: transparent; padding: 0 12px; cursor: text;`（悬停 `border-color: var(--border-strong)`，`:focus-within` 显 `box-shadow: 0 0 0 2px var(--focus-ring)`）。
  - 内部左行 `.cbx-input-row`：`display: flex; flex: 1; min-width: 0; align-items: center; gap: 8px;`
  - 含 `16×16 Search` SVG + `<input class="cbx-input" role="combobox" aria-autocomplete="list">`（`height: 40px; flex: 1; min-width: 0; border: 0; background: transparent; font-size: 14px; line-height: 20px; color: var(--fg);`，placeholder `"Search workspaces…"`；关闭态显示当前选中名称，展开态显示实时搜索词）+ 右侧 `16×16 ChevronsUpDown` SVG。
- **弹出列表面板 `.cbx-panel`**：`position: fixed; z-index: 50; width: <triggerWidth>; border-radius: 16px; border: 1px solid var(--border); background: var(--bg); overflow: hidden;`
  - 列表容器 `.cbx-list`（`role="listbox"`, `aria-label="Workspaces"`）：`position: relative; max-height: 276px; overflow-y: auto; overscroll-behavior: contain; padding: 8px; scrollbar-width: none;`
  - 共享活动高亮滑块 `.cbx-active-pill`：`position: absolute; left: 8px; right: 8px; top: 0; border-radius: 8px; background: var(--muted); pointer-events: none; z-index: 0;`，由 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 在活动行间平滑滑移。
  - 组标题 `.cbx-group-label`：`padding: 5px 12px; font-size: 11px; line-height: 16px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.12em; color: var(--muted-fg);`
  - 组分隔线 `.cbx-sep`：`height: 1px; background: var(--border); margin: 4px -4px;`（仅当上下两组均有可见项时显示）。
  - 选项行 `.cbx-item`（`role="option"`）：`position: relative; z-index: 1; display: flex; width: 100%; align-items: center; gap: 10px; border: 0; border-radius: 8px; background: transparent; padding: 6px 12px; text-align: left;`
    - 左侧 `28×28` 圆形色彩徽章（内含 `14×14` 图标）+ 中间双行文案（标题 `14px/18px font-weight: 500 color: var(--fg)` + 详情 `12px/16px color: var(--muted-fg)`）+ 右侧 `20×20` 勾选槽（`16×16 Check` SVG，选中 `opacity: 1; scale(1)`，未选 `opacity: 0; scale(0.82)`，`140ms EASE_OUT`）。
  - 空状态 `.cbx-empty`（`role="status"`）：无匹配项时显示 `"No workspaces found."`（`padding: 32px 12px; text-align: center; font-size: 14px; color: var(--muted-fg);`）。

## 5. 物理弹簧、搜索、贴边翻转与键盘

1. **`ListboxPanel` 裁剪揭示与贴边翻转**：由 `SPRING_MORPH (k=280, d=26, m=1.0)` 同时驱动 `clip-path`（`inset(0% 0% 100% 0% round 16px) ↔ inset(0% 0% 0% 0% round 16px)`，翻至上方时切换顶边 `inset(100% 0% 0% 0% round 16px)`）、`opacity`（`0 ↔ 1`）与 `translateY`（`0 ↔ ±6px`）；下方空间不足且上方更宽敞时自动翻转，左右钳位留 `8px` 边距。
2. **模糊子序列搜索**：按字符顺序匹配 `value` / `label` / `detail` / `group`（忽略大小写）；自动隐藏空组，若原活动项被过滤则重置到首可见项。
3. **WAI-ARIA 键盘与交互**：`ArrowDown`/`ArrowUp`（关闭时先打开定位已选项，展开时循环步进）、`Home`/`End`、`Enter`（判 `isComposing` 选中当前活动项并关闭恢复焦点）、`Escape`（关闭清空搜索词并恢复焦点）；外部点击或焦点离开自动关闭；可选在用户交互后懒初始化 Web Audio 合成极轻打开/关闭/选中声（`?static=1` 静默）；收敛、静止与减少动态严格 `0` 空转 `rAF`。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?open=1|0`（默认 `0`）、`?value=studio|product|playground|archive`（默认 `studio`）、`?active=<value>`、`?query=<text>`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?static=1&open=1&value=studio&active=product`，浅色模式。
