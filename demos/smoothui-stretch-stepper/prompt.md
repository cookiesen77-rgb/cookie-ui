# 拉伸步进器（Stretch Stepper）

借鉴 SmoothUI「Stretch Stepper」（https://smoothui.dev/docs/components/stretch-stepper ，MIT）的技法：**按住加 / 减时，整条胶囊朝该方向从对侧端点横向拉长 13%，读数球跟着滑到该端；松手全部用无回弹弹簧收回。读数球本身也能横拖步进、下拉露出归零钮。** 代码自己写，单文件 `index.html`，除 Google Fonts 外零依赖、零构建。

## 1. 画面与结构

- 页面背景浅色 `#fafafa`，深色 `#0d0d0d`（`prefers-color-scheme` + `?theme=light|dark`）。组件本身**两种主题下都是深色胶囊**，颜色不变。
- 展示缩放：`<head>` 内联脚本算 `--k = clamp(1, min(innerWidth×0.6/152, innerHeight×0.45/56), 3)`，组件外包一层 `zoom: var(--k); padding: 48px 0`（下拉后读数球垂到胶囊下方，上下对称留位）；resize 时重算；`?scale=1` 强制 1:1。
- 胶囊 `.stepper`：`position:relative; isolation:isolate; inline-flex; align-items:center; justify-content:space-between`，**152×56**，`padding:6px`，全圆角，`touch-action:none; user-select:none`。DOM 顺序：底板、减号钮、加号钮、归零钮、读数球。
  - 底板 `.track`：`position:absolute; inset:0; z-index:-1`，全圆角，`#222222`，`box-shadow: inset 0 2px 4px rgb(0 0 0 / .05)`，不接收指针。**拉伸只作用在底板上**（`scaleX`），按钮和读数不被压扁。
  - 加 / 减钮：44×44 圆形透明按钮，图标 20×20 内联 SVG（减号一横、加号十字），`stroke-width:1.35`、圆头，颜色 `#cecece`，悬停 `#f2f2f2`（150ms ease-out）。
  - 读数球 `.knob`：`position:absolute; top:8px; left:calc(50% - 20px); z-index:10`，40×40 圆，`overflow:hidden`，底色 `#3d3d3d`，文字 `#f2f2f2`，**Inter 600 18px / 28px，`tabular-nums`**，`cursor:grab`（按下 `grabbing`）。
  - 归零钮：`position:absolute; top:4px`，水平居中，44×44 圆形透明按钮，20×20 叉号（`stroke-width:2`），颜色 `#f2f2f2`；平时 `hidden`。
- 焦点：所有按钮 `:focus-visible` 用 `box-shadow: 0 0 0 3px rgb(198 198 198 / .8)`，不用 outline。

## 2. 动效参数

- 弹簧：时长 200ms、无回弹的**临界阻尼**弹簧，ω = 9.23 / 0.2 ≈ 46 rad/s（由 `(1+ωT)e^(−ωT)=0.001` 解出）。用 `requestAnimationFrame` 积分（半隐式欧拉，4ms 子步），因为拖拽中要能随时改目标或直接跳到指针位置（`set` 走弹簧、`jump` 立即到位）。三个弹簧：读数球横移 x、读数球下拉 y、底板 scaleX。
- 拉伸锚点：按 + 时 `transform-origin: left center`（从左端向右长），按 − 时 `right center`。松手回弹时**保留上一次的锚点**，不要切回默认，否则胶囊会横跳。
- 数字滚换：旧数字上移 7px 淡出、新数字从下方 7px 淡入，160ms `cubic-bezier(.23, 1, .32, 1)`，两层叠在读数球同一格里同时进行。
- 范围 0–99，越界夹住；值没变不播动画。

## 3. 交互

- **加 / 减钮（指针）**：左键按下 → 捕获指针，底板弹到 `scaleX(1.13)`，读数球弹到 ±42px，值立刻 ±1；按住 340ms 后每 94ms 再 ±1。`pointerup` / `pointercancel` / `lostpointercapture` → 停止连发，底板回 1、读数球回 0。
- **加 / 减钮（键盘）**：Enter / Space 产生的 click（`event.detail === 0`）只单步，不拉伸。
- **读数球横拖**：按下记起点（`preventDefault`、捕获指针）；位移超过 6px 时按主方向锁定轴。x 轴：读数球直接跟手（jump）到 `clamp(dx, −48, 48)`，|dx| ≥ 13 时底板向该方向拉伸，否则回 1；松手时 |dx| ≥ 30 则步进 ±1，然后读数球、底板弹回。
- **读数球下拉**：y 轴：读数球跟手到 `clamp(dy, 0, 60)`，超过 15px 时显示（但禁用）归零钮；松手时 dy > 22 则读数球弹到 44px 停住、归零钮可用，否则弹回 0 并隐藏归零钮。归零钮露出时读数球不再响应拖拽。
- 拖拽阈值都按组件内 CSS px 计算：指针位移要除以 `--k`。
- **点归零钮**：值归 0，读数球弹回，归零钮隐藏，焦点还给读数球。
- **读数球键盘**：← / → 步进；Delete / Backspace 弹出归零钮状态；Escape 取消一切（读数球、底板回位，归零钮隐藏）。
- 读数球 `aria-label="Current value: N"` 随值更新；加减钮 `Decrease` / `Increase`；归零钮 `Reset to zero`。

## 4. URL 参数（截图 / 复现）

- `?value=N`：初值（不播动画）。
- `?hold=plus|minus`：静止在按住状态（底板 1.13 倍、读数球 ±42px），用来截图。
- `?reset`：静止在归零钮露出状态（读数球下移 44px）。
- 封面截图：`640×400` 视口、DPR 2，`?value=7&hold=plus`。

## 5. 降级与验收

- `prefers-reduced-motion: reduce`：不拉伸、不横移，所有弹簧改为立即到位，数字直接替换；下拉归零仍可用（位置立即到位）。
- 1440 与 390 宽下无横向滚动，控制台 0 报错。
- 字体：Google Fonts `<link>`（两条 `preconnect`、`display=swap`）加载 `Inter:wght@600`。原件用自托管的 Allo（基于 Inter 的 OFL 字体），这里用 Inter 代替。
