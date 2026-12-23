# 渐变色阶右滑勾掉任务列表（Gradient Swipe-to-Check Task List）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Swipe Right to Check Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0381/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名或手机外框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
- 含 `.sr-only` 四档字重预热节点与脚本启动 `document.fonts.load(...)`；开启 `tabular-nums` 的规则体内必须加 `/* tnum-checked: verified clean separator spacing */`。

## 2. 双主题色板与令牌

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。类名前缀 `.scl-`。

**深色 (`dark`)**：
- `--bg: #090A0D`、`--well-bg: #0F1014`、`--card-border: rgba(255, 255, 255, 0.10)`
- `--done-bg: #15171D`、`--done-bg-hover: #1C1F27`、`--done-fg: #6B7385`、`--done-border: rgba(255, 255, 255, 0.05)`
- `--badge-bg: rgba(185, 38, 46, 0.88)`、`--badge-fg: #FFF5F5`、`--undo-bg: #262A36`、`--undo-fg: #F8FAFC`
- `--check-green: #16B548`、`--delete-red: #B91C1C`、`--empty-fg: #7C8599`、`--focus-ring: rgba(245, 158, 22, 0.60)`
- `--shadow: 0 24px 56px -14px rgba(0, 0, 0, 0.72)`

**浅色 (`light`)**：
- `--bg: #ECEEF2`、`--well-bg: #F6F7FA`、`--card-border: rgba(15, 23, 42, 0.10)`
- `--done-bg: #ECEEF3`、`--done-bg-hover: #E3E6EE`、`--done-fg: #70788A`、`--done-border: rgba(15, 23, 42, 0.06)`
- `--badge-bg: rgba(201, 42, 50, 0.92)`、`--badge-fg: #FFFFFF`、`--undo-bg: #1E293B`、`--undo-fg: #FFFFFF`
- `--check-green: #16A34A`、`--delete-red: #DC2626`、`--empty-fg: #64748B`、`--focus-ring: rgba(216, 30, 36, 0.50)`
- `--shadow: 0 20px 44px -14px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.05)`

## 3. 页面布局与精确几何

- **居中舞台 `.scl-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.scl-card`**：`position: relative; width: 100%; max-width: 376px; height: 424px; border-radius: 24px; background: var(--well-bg); border: 1px solid var(--card-border); box-shadow: var(--shadow); overflow: hidden; display: flex; flex-direction: column; user-select: none;`
- **顶部绯红标题带 `.scl-header`**（`height: 54px; padding: 0 16px 0 20px; background: #C9191F; color: #FFFFFF; border-bottom: 1px solid rgba(0, 0, 0, 0.14); display: flex; align-items: center; justify-content: space-between;`）：
  - 左：标题 `Priority Queue`（`17px; font-weight: 700; letter-spacing: -0.02em;`）
  - 右：两枚 `28×28` 圆形微按钮（`gap: 7px; background: rgba(255, 255, 255, 0.17); color: #FFFFFF;`）：`+`（新增预置任务，上限 6 条活跃任务）与复位箭头（恢复初始列表）。
- **无间隙热力梯度任务列表 `.scl-list`**（`flex: 1; overflow-y: auto; overflow-x: hidden; background: var(--well-bg); padding-bottom: 64px;`）：
  - 每行槽位 `.scl-row-slot` 高 `46px`，内含底层动作槽 `.scl-underlay`（左白色对勾 SVG、右白色叉号 SVG）与前景任务行 `.scl-row`（`height: 46px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; font-size: 14px; font-weight: 600; color: #FFFFFF; border-bottom: 1px solid rgba(0,0,0,0.08);`）。
  - **动态热力色阶**：活跃行按序号 `i` 在 5 锚点 `#D81E24` → `#E13C22` → `#E95D1E` → `#F07E1A` → `#F59E16` 线性插值（分母 `Math.max(4, activeLen - 1)`）。
  - **已完成行 `.scl-row.is-done`**：统一沉底排列于活跃行下方，`background: var(--done-bg); color: var(--done-fg); border-bottom-color: var(--done-border); font-weight: 500;`，文字带 `text-decoration: line-through;`，右侧带微弱小对勾 SVG（`opacity: 0.55`）。
- **5 条默认任务文案**（当 `?done=1` 时前 4 条活跃、第 5 条处于已完成沉底态）：
  1. `Finalize Q3 release checklist`
  2. `Swipe right to check this off`
  3. `Audit dark theme contrast tokens`
  4. `Swipe left to remove an item`
  5. `Archive weekly sprint notes`
- **右下角双行统计徽标 `.scl-status`**（`position: absolute; right: 14px; bottom: 14px; border-radius: 10px; padding: 7px 12px; background: var(--badge-bg); color: var(--badge-fg); box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.40); align-items: flex-end; font-size: 11.5px; line-height: 1.32; font-weight: 600; tabular-nums;`）：
  - 第 1 行：`<N> active tasks`（如 `4 active tasks`）
  - 第 2 行：`<M> checked off`（`opacity: 0.88; font-weight: 500;`，如 `1 checked off`）
- **左下角撤销按钮 `.scl-undo-btn`**（仅删除条目后显示，`left: 14px; bottom: 14px; height: 32px; border-radius: 10px;`，默认 `hidden`）。

## 4. 交互、FLIP 弹簧与零空转门禁

- **右滑勾掉（`dx > 0`）**：底层露翠绿 `var(--check-green)` + 左侧对勾随位移渐显；超过阈值 `68px` 时前景行转翠绿并加中划线；松手后以 FLIP 物理弹簧（`k=340, d=28`）沉底至已完成区，其余活跃行平滑补位并过渡色阶。已完成行右滑可恢复活跃。
- **左滑删除（`dx < 0`）**：底层露暗红 `var(--delete-red)` + 右侧叉号；超过 `-68px` 松手向左飞出并收高归零，显示左下角 `Undo` 按钮。
- **键盘**：每行 `tabindex="0"`，`ArrowUp`/`ArrowDown` 切行，`Space`/`Enter`/`ArrowRight` 切换勾掉/恢复，`Delete`/`Backspace`/`ArrowLeft` 删除，`R` 复位；焦点始终留在有效任务行或头部按钮，绝不丢回 `body`。
- 初始静止、`?static=1`、弹簧收敛后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?done=<0..5>`（默认 `1`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&done=1&static=1`，深色模式。
