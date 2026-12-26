# Prompt · 变形胶囊时长编辑器（Morphing Pill Duration Editor）

> 技法出处：Cue Kit（`morphing-pill-duration-editor`，MIT）。复用重点：三枚胶囊通过容器 `gap` 与非对称圆角/内边距同步过渡实现「合体胶囊 ↔ 三枚独立圆角块」形变，配合铅笔/对勾双向竖移淡入淡出与 300ms 延迟自动选区。

做一个零依赖的单文件 HTML（无需外部字体或 JS 库，离线双击可打开），页面正中放置一枚可在「浏览合体态」与「编辑拆分态」之间形变的时长编辑器：

## 1. 视觉规范与双态几何
- 系统字体栈：`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`。
- 浅色默认：页面 `#ffffff`，胶囊底 `#F4F5F8`，数字 `#000000`（聚焦蓝 `#2563EB`，选中背景 `rgba(37,99,235,0.2)`），单位标签 `#A0A4AB`，铅笔图标 `#717680`，对勾图标 `#000000`；系统暗色（`prefers-color-scheme: dark`）自动反转为深灰背景 `#111214`、胶囊 `#1E2025`、数字 `#F4F5F8`、聚焦亮蓝 `#60A5FA`。
- 三枚胶囊高统一 `86px`（`≤520px` 窄屏缩为 `60px`），主过渡曲线与时长统一 `0.5s cubic-bezier(0.16, 1, 0.3, 1)`：
  - **浏览态（默认）**：容器 `gap: 0`，三枚胶囊严丝合缝融成一条连续大胶囊：
    - `part-1`（小时 `2 Hr.`）：`border-radius: 22px 0 0 22px; padding: 0 10px 0 34px`
    - `part-2`（分钟 `30 Min.`）：`border-radius: 0; padding: 0 18px 0 10px`
    - `part-3`（操作钮）：宽 `86px`，`border-radius: 0 22px 22px 0; padding: 0 34px 0 18px`
    - 输入框 `pointer-events: none; text-align: right`，宽度按字符 `ch` 动态同步。
  - **编辑态（`.editing`）**：容器 `gap: 16px`，三枚胶囊同步裂开并各自变成全圆角 `22px`：
    - `part-1` / `part-2` 内边距变为对称 `0 32px`；`part-3` 变为 `padding: 0; width: 86px`。
    - 两个数字框开启 `pointer-events: auto`，宽度 `0.3s ease` 扩到 `calc(2ch + 8px)` 且 `text-align: center`，数字用 `32px / 700 / tabular-nums`，单位 `Hr.` / `Min.` 用 `32px / 500` 与数字基线对齐（`align-items: baseline; gap: 8px`）；`≤520px` 窄屏缩回 `22px`。

## 2. 动作胶囊双图标竖向交叉过渡
- `part-3` 内绝对定位两个 `28×28px`（窄屏 `20×20px`）SVG 于正中（`top: 50%; left: 50%`），过渡 `0.5s cubic-bezier(0.16, 1, 0.3, 1)`：
  - **实心铅笔**（浏览态可见）：默认光学左偏 `4px`（`translate(calc(-50% - 4px), -50%); opacity: 1`），进入编辑态向下滑出（`translate(-50%, 150%); opacity: 0`）。
  - **粗线条对勾**（`stroke-width: 3`，编辑态可见）：默认藏在上方（`translate(-50%, -150%); opacity: 0`），进入编辑态滑入正中（`translate(-50%, -50%); opacity: 1`）。

## 3. 交互、键盘与降级
- 点击动作胶囊切换 `.editing`：进入编辑态后延迟 `300ms` 自动聚焦小时框并全选（避开形变中段光标跳动）；仅允许输入数字且上限 2 位；空值退出编辑时回落为 `0`。
- 键盘支持：编辑态下 `Enter` 保存退出并将焦点还给动作钮，`Esc` 恢复编辑前数值并退出（输入法组字时不响应）；浏览态下输入框 `tabindex="-1"` 避免无效 Tab 停留；动作钮有清晰 `:focus-visible` 和按压 `scale(0.96)`。
- 支持 URL 参数 `?edit` 或 `?state=editing` 直接以编辑态打开。
- `@media (prefers-reduced-motion: reduce)` 关闭全部过渡，直接切换状态。
