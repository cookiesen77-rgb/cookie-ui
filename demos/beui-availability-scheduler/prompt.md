# 周日程可用时段排班器（Availability Scheduler）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Availability Scheduler（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释与上游仓库 `https://github.com/starc007/ui-components` 出处。

## 1. 字体与加载

通过 Google Fonts 加载（带 `preconnect` 与 `display=swap`，禁 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 初始化时调用 `document.fonts.load('400 14px Inter')` 与 `document.fonts.load('500 14px Inter')` 预热字重。
- 凡在非等宽字体规则里启用 `font-variant-numeric: tabular-nums;`，必须在规则体内加注 `/* tnum-checked: Inter tabular-nums colon verified */`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root, html[data-theme="light"]` 默认浅色、`@media (prefers-color-scheme: dark)`（`:root:not([data-theme="light"])`）自动深色，以及 `html[data-theme="dark"]` 强制深色（`<head>` 内联脚本仅解析 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)')` 变化）。全部类名统一使用 `.avs-` 前缀。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-fg: #6b6b6b`
- `--primary: #171717`，`--primary-fg: #fcfcfc`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`
- `--switch-off: rgba(107, 107, 107, 0.5)`
- `--popover-bg: #fcfcfc`，`--popover-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`
- `--morph-drop: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.14))`
- `--tooltip-bg: #171717`，`--tooltip-fg: #fcfcfc`，`--focus-ring: #171717`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #222222`，`--muted-fg: #949494`
- `--primary: #f2f2f2`，`--primary-fg: #151515`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.18)`
- `--switch-off: rgba(148, 148, 148, 0.45)`
- `--popover-bg: #1b1b1b`，`--popover-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`
- `--morph-drop: drop-shadow(0 10px 22px rgba(0, 0, 0, 0.48))`
- `--tooltip-bg: #f2f2f2`，`--tooltip-fg: #151515`，`--focus-ring: #f2f2f2`

## 3. 周日程数据与时间选项

- 7 天顺序固定：`mon` (`Monday`)、`tue` (`Tuesday`)、`wed` (`Wednesday`)、`thu` (`Thursday`)、`fri` (`Friday`)、`sat` (`Saturday`)、`sun` (`Sunday`)。
- 默认数据：`Monday`–`Friday` 开启且为单段 `09:00`–`17:00`（显示 `9:00 AM` / `5:00 PM`）；`Saturday`、`Sunday` 关闭并显示 `Unavailable`（保留 `09:00`–`17:00` 供再次开启时恢复）。
- 半小时步长共 48 项（`00:00`–`23:30`，英文 12 小时制 `12:00 AM`…`11:30 PM`）。开始下拉仅展示 `< end` 的选项，结束下拉仅展示 `> start` 的选项，变更冲突时自动按相邻合法槽位对齐。
- 点击 `+` 在该日末段结束时间 `+ 60` 分钟处追加 1 小时时段（如 `5:00 PM` 后新增 `6:00 PM`–`7:00 PM`）；删除最后一段自动将该日置为 `Unavailable`。

## 4. 页面布局与精确几何

- **居中舞台 `.avs-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 32px 24px; background: var(--bg); color: var(--fg);`
- **主容器 `.avs-shell`**：`width: 100%; max-width: 576px; min-width: 0; display: flex; flex-direction: column;`
- **行布局 `.avs-row`**：
  - `position: relative; display: grid; grid-template-columns: 144px minmax(0, 1fr) auto; align-items: start; column-gap: 16px; padding: 16px 0;`
  - 相邻行间 `border-top: 1px solid var(--border)`（首行无上边框）；最近展开下拉的行设 `z-index: 20`。
  - 窄屏（`@media (max-width: 639px)`）：切为 `grid-template-columns: minmax(0, 1fr) auto; row-gap: 12px; column-gap: 12px;`（左栏与操作按钮占首行，时段列表横跨第二行，选择框 `max-width: none`，保证 `390×844` 零横向溢出）。
- **左栏 `.avs-day-col`**：`width: 144px; display: flex; align-items: center; gap: 10px; padding-top: 4px;`
  - **开关 `.avs-switch`**（`role="switch"`）：`width: 48px; height: 28px; padding: 4px; border-radius: 9999px; border: 0; transform: scale(0.9); transform-origin: left center; background: var(--switch-off);`（开启态 `background: var(--primary);`）。
    - 滑块 `.avs-switch-thumb`：`width: 20px; height: 20px; border-radius: 9999px; background: var(--bg); box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);`（开启态 `translateX(20px)`，关闭态 `translateX(0)`）。
  - **星期名 `.avs-day-label`**：`font-size: 14px; font-weight: 500; line-height: 20px; color: var(--fg); margin-left: -4px;`（补齐 `scale(0.9)` 缩进的视觉间距）。
- **中栏 `.avs-ranges`**：`min-width: 0; display: flex; flex-direction: column; gap: 8px;`
  - 单段 `.avs-range`：`position: relative; display: flex; align-items: center; gap: 8px;`
    - 起止容器 `.avs-select-wrap`：`position: relative; flex: 1; min-width: 0; max-width: 132px;`
    - **时间触发钮 `.avs-select-trigger`**：`width: 100%; height: 40px; padding: 0 12px 0 14px; border-radius: 20px; border: 1px solid var(--border); background: var(--bg); color: var(--fg); font-size: 14px; line-height: 20px; font-weight: 400; display: flex; align-items: center; justify-content: space-between; gap: 6px; font-variant-numeric: tabular-nums; /* tnum-checked: Inter tabular-nums colon verified */` 右侧内联 `16×16px` `ChevronDown` SVG（`stroke-width="1.75"`, `color: var(--muted-fg)`）。
    - **时间下拉面板 `.avs-select-panel`**：`position: absolute; left: 0; right: 0; top: 100%; margin-top: 8px; z-index: 30; border-radius: 16px; border: 1px solid var(--border); background: var(--popover-bg); box-shadow: var(--popover-shadow); padding: 8px;`；内部 `.avs-select-list` `max-height: 224px; overflow-y: auto;`，每项高 `32px`、`padding: 0 10px`、`border-radius: 8px`、`font-size: 13px`；下方空间不足时自动翻转至上方（`bottom: 100%; margin-bottom: 8px;`）。
    - 连字符 `.avs-dash`：`color: var(--muted-fg); font-size: 14px;` 显示 `–`。
    - 移除钮 `.avs-icon-btn`：`32×32px` 圆形，内联 `16×16px` `X` SVG。
  - 不可用文案 `.avs-unavail`：`padding: 8px 0; font-size: 14px; line-height: 20px; color: var(--muted-fg);` 显示 `Unavailable`。
- **右栏操作 `.avs-actions`**：`display: flex; align-items: center; gap: 4px; padding-top: 4px; flex-shrink: 0;`
  - 两枚 `32×32px` 圆形透明图标按钮 `.avs-icon-btn`（`color: var(--muted-fg)`，悬停/激活态 `background: var(--muted); color: var(--fg);`）：
    1. `+`（`16×16px` `Plus` SVG，悬停/聚焦提示 `Add time`）
    2. `Copy`（`16×16px` 双矩形 `Copy` SVG，悬停/聚焦提示 `Copy times`，展开复制菜单时 `aria-expanded="true"` 显示 `var(--muted)` 圆形高亮底与 `var(--fg)` 图标色；复制成功后临时切为 `Check` SVG 1200ms）。
- **复制浮层 `.avs-copy-portal` / `.avs-copy-popover`**（`position: fixed; z-index: 60; filter: var(--morph-drop);`）：
  - 锚定于触发行 `Copy` 按钮右边缘对齐（`left = btnRect.right - 208`，钳位距视口边 `>= 12px`）、正下方 `8px`（`top = btnRect.bottom + 8`，下方不足自动上翻）。
  - 卡片 `.avs-copy-popover`：`width: 208px; padding: 8px; border-radius: 16px; border: 1px solid var(--border); background: var(--popover-bg); color: var(--fg);`
  - 标题 `.avs-copy-title`：`margin: 0; padding: 6px 8px; font-size: 12px; font-weight: 500; line-height: 16px; color: var(--muted-fg);` 显示 `Copy times to`。
  - 其余 6 天列表 `.avs-copy-days`（`display: flex; flex-direction: column; gap: 1px;`）：每项 `.avs-check-row`（`role="checkbox"`）：`display: flex; flex-direction: row-reverse; align-items: center; justify-content: space-between; width: 100%; border-radius: 9999px; padding: 6px 12px; border: 0; background: transparent; font-size: 14px; line-height: 20px; color: var(--fg);`
    - 复选框 `.avs-checkbox`：`width: 16px; height: 16px; border-radius: 5px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--primary-fg); display: inline-flex; align-items: center; justify-content: center;` 勾选态 `background: var(--primary); border-color: var(--primary);`，内联 `11×11px` 对勾 SVG（`stroke-width="3"`, `d="M5 13l4 4L19 7"`）。
  - 底栏 `.avs-copy-footer`：`margin-top: 4px; padding: 8px 4px 0; border-top: 1px solid var(--border); display: flex; align-items: center; gap: 8px;`
    - `Every day` 按钮：`flex: 1; border-radius: 9999px; padding: 6px 8px; border: 0; background: transparent; color: var(--muted-fg); font-size: 12px; line-height: 16px; font-weight: 500;`
    - `Apply` 按钮：`flex: 1; border-radius: 9999px; padding: 6px 8px; border: 0; background: var(--primary); color: var(--primary-fg); font-size: 12px; line-height: 16px; font-weight: 500;`（无勾选时 `disabled` 且 `opacity: 0.4`）。

## 5. 物理弹簧、互斥与无障碍

1. 统一 rAF 物理引擎（收敛即停止 `requestAnimationFrame`，静止 `0` 空转）：
   - `SPRING_LAYOUT (k=360, d=32, m=0.6)`：行增删/开关/复制时的垂直 FLIP 位移与新时段 `opacity 0→1, y -6px→0, blur 4px→0` 入场。
   - `THUMB_SPRING (k=800, d=80, m=4)`：开关滑块厚重位移。
   - `SPRING_PRESS (k=500, d=30, m=0.6)`：图标按钮按压 `scale(0.86)` 反馈与 Copy↔Check 切换。
   - `SPRING_SELECT (k=520, d=36, m=0.6)`：时间下拉近边圆角捏合、面板 `clip-path` 展开与箭头 `180°` 旋转。
   - `SPRING_MORPH (k=420, d=36, m=0.55)`：复制浮层从触发角 `clip-path: inset(...)` 展开与原路收回。
2. 浮层全局互斥：全周仅允许 1 个时间下拉或 1 个复制菜单打开；再点触发钮收起，点外部或 `Escape` 关闭并归还焦点。
3. 完整键盘导航与 `2px solid var(--focus-ring)` `:focus-visible`；`prefers-reduced-motion: reduce` 跳过位移与模糊动画直接落定。

## 6. URL 定格参数与验证视口

- `?theme=light|dark`：强制浅/深主题。
- `?static=1`：跳过所有展开与弹簧过渡，首帧静止落定。
- `?extra=<dayKey>`：为指定日追加第二段时段（如 `mon` 追加 `6:00 PM – 7:00 PM`）。
- `?copy=<dayKey>`：预展开指定日的 `Copy times to` 浮层（如 `tue`）。
- `?pick=<day1,day2>`：配合 `?copy=` 预勾选目标日（如 `wed,thu`）。
- `?select=<dayKey>:<rangeIdx>:<start|end>`：可选，预展开指定时间下拉。
- **封面验证参数**：视口 `1280×800`（`@1x` 输出 `1280×800`），URL `?static=1&extra=mon&copy=tue&pick=wed,thu`，浅色模式。
