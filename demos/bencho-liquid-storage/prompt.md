# Prompt · 液态波动存储条（Liquid Storage）

> 技法参考 Bencho Finds「Liquid storage」（原设计 Alim Joldaspayev，https://bencho.dev/finds/alimdesigner_-liquid-storage）：只借鉴「胶囊形多色存储条由 1D 耦合浅水波液面驱动、悬停或聚焦分段时该段弯月面平滑隆起并暗化其余分段、上方弹簧跟随的带尖角分段气泡、水平划动/轻拽触发真实液面晃荡拍浪，以及一键清理排空最右分段配合按位竖向数字滚轮与撤销回注」的物理与交互技法；全部存储分类名、颜色调教与代码完全原创自写，MIT。

做一个深炭黑极简风格的液态波动存储卡片（`Storage`，已用 `38.2 of 50 GB`）：卡片主体内嵌一根胶囊形五色液态存储槽（`<canvas>` 实时求解 128 列耦合弹簧浅水波网格）。指针悬停或键盘聚焦任一分段（槽内分段与下方图例双向联动）时，该分段液面以饱满圆润的弯月弧顶向上隆起约 `15.5px` 并保持全饱和高亮，其余分段同步暗化至约 `32%` 亮度；槽上方预留的提示轨中浮出一枚带居中向下小尖角的圆角气泡，由二阶弹簧跟踪目标分段中心（贴边自动夹紧且尖角仍对准分段中点）显示分类名与容量。指针在槽内快速左右扫动或轻拽卡片会向浅水波注入水平速度与倾斜重力，五色液面随之左右拍壁晃荡并自然阻尼归平。点击右上角 `Clean up` 按钮时，最右侧红色 `Temp`（`7.2 GB`）带退潮水波平滑排空收缩至零，其余四段液面向右延展填满胶囊底宽并整体液位微降，头部读数按位竖向滚轮降至 `31.0` 并柔焦浮现翡翠绿 `7.2 GB freed`，按钮切换为 `Undo`；点击 `Undo` 即带回涌波重新注满至 `38.2 GB`。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；回退栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`。
- CSS 变量仅用 `--bg`、`--card-bg`、`--card-border`、`--card-shadow`、`--fg`、`--fg-rgb`、`--muted`、`--muted-2`、`--btn-bg`、`--btn-hover`、`--btn-border`、`--btn-fg`、`--tip-bg`、`--tip-border`、`--tip-shadow`、`--tank-bg`、`--tank-border`、`--freed`、`--focus` 等语义名，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=dark|light`。
- 所有包含 `font-variant-numeric: tabular-nums;` 的 CSS 规则均须附行内注释 `/* tnum-checked: Inter digits and period keep compact width under tabular-nums */`。
- 完整键盘操作（槽内 5 段与底部 5 项图例均用语义 `<button>` 支持 Tab / `←` / `→` / `Enter` / `Space` / `Esc`，均带 `2px solid var(--focus)` 的 `:focus-visible` 焦点环）；`@media (prefers-reduced-motion: reduce)` 下关闭波浪振荡与滚动过渡；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、尺寸与原创数据
- **舞台与主卡片**：
  - `.stage`：`min-height: 100svh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px 14px; background: var(--bg); overflow: hidden;`
  - `.card`：`position: relative; width: min(492px, calc(100vw - 28px)); border-radius: 22px; background: var(--card-bg); border: 1px solid var(--card-border); box-shadow: var(--card-shadow); padding: 24px 26px 22px; user-select: none;`（`≤ 440px` 窄屏收缩为 `padding: 20px 18px 18px; border-radius: 20px;`）。
- **头部行（`.header`）**：
  - 左列：
    - 标题 `Storage`（`21px/26px` 600 `--fg`，`letter-spacing: -0.02em`）。
    - 副行（`margin-top: 5px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; font-size: 14px; line-height: 20px;`）：
      - 滚动数字 `.used-num`（`height: 20px; overflow: hidden; font-weight: 500; color: var(--fg); tabular-nums`）：十位、个位与十分位各自嵌套 `0–9` 竖向滚轨（每行 `20px`，`480ms cubic-bezier(0.22, 1, 0.36, 1)`），小数点固定不滚，展示 `38.2` ↔ `31.0`。
      - `of 50 GB`（`--muted` 400）。
      - `7.2 GB freed`（`--freed` 500，`margin-left: 3px`，默认隐藏 `opacity: 0; translateX(-5px); filter: blur(3px)`，清理后平滑显露）。
  - 右列主动作钮（`.action-btn`）：
    - `height: 36px; padding: 0 14px; border-radius: 10px; background: var(--btn-bg); border: 1px solid var(--btn-border); color: var(--btn-fg); font: 500 13.5px/1 Inter;`
    - 按钮内同格叠放两态（模糊缩放出入切换）：默认 `14×14px` 垃圾桶线框 SVG + `Clean up`，清理后切 `14×14px` 回退弯箭 SVG + `Undo`。按压 `scale(0.96)`。
- **浮动提示轨道（`.tip-track`）**：
  - 固定高 `42px`（`margin-top: 8px`），无悬停时透明占位不跳动高度。
  - 气泡 `.seg-tip`：`position: absolute; bottom: 8px; height: 32px; padding: 0 12px; border-radius: 10px; background: var(--tip-bg); border: 1px solid var(--tip-border); box-shadow: var(--tip-shadow); display: inline-flex; align-items: center; gap: 7px;`
  - 气泡由弹簧（`k = 360, c = 32`）水平居中对齐当前激活分段中心并夹紧在槽宽内，底部 `8×8px` 旋转 45° 小尖角通过 `--caret-dx` 补偿偏移、始终精准指向分段中点；内含 `8px` 分段色圆点 + 分类名（`13px` 500 `--fg`）+ 容量（`13px` 400 `--muted`，如 `8.2 GB`）。
- **胶囊液态存储槽（`.tank-wrap`）**：
  - `position: relative; width: 100%; height: 68px; border-radius: 999px; background: var(--tank-bg); border: 1px solid var(--tank-border); overflow: hidden; cursor: ew-resize;`
  - 内置高分 `<canvas>`（按 `devicePixelRatio` 缩放）与 5 枚等比例分布的无障碍交互透明按钮。
  - **5 组原创存储数据（合计 `38.2 GB` / `50 GB`）**：
    1. `Builds` — `11.8 GB`（深色 `#1792f7` / 浅色 `#1485e8`）
    2. `Media` — `8.2 GB`（深色 `#f9ca2a` / 浅色 `#e8b614`）
    3. `Runtime` — `6.4 GB`（深色 `#7d7d82` / 浅色 `#7c808a`）
    4. `Indexes` — `4.6 GB`（深色 `#d3d3d7` / 浅色 `#b5b9c3`）
    5. `Temp` — `7.2 GB`（可清理，深色 `#e22d21` / 浅色 `#de3428`）
- **1D 耦合浅水波物理**：
  - `N = 128` 根水平采样柱，固定步长 `dt = 1/240`；满态静止液位占槽高 `58%`（清理后降至 `50%`，同时 `Temp` 宽度占比平滑收敛为 `0`，其余四段按比例铺满槽宽）。
  - 激活分段区间内目标液面平滑隆起 `+15.5px`（边缘 `8px` 做余弦平滑过渡形成柔和肩部，段中微拱 `+2.5px`）；恢复力 `kRest = 170, damping = 6.2`，相邻柱拉普拉斯扩散 `spread = 0.26` 实现真实波浪传播与左右壁面反射。
  - 有激活分段时，非激活分段按平滑插值权重向槽底色混合至约 `32%` 亮度，激活分段保持 `100%` 饱和高亮；液面顶缘描一条极细 `1px` 低透明白高光线（深色 `rgba(255,255,255,0.14)`，浅色 `rgba(255,255,255,0.35)`）。
- **底部图例（`.legend`）**：
  - `margin-top: 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px;`
  - 5 枚按钮各带 `8px` 色点 + `12.5px` Inter 400 标签；激活项文字转 `--fg` 且全饱和，其余项 `opacity: 0.34`；清理后 `Temp` 图例降为 `opacity: 0.25` 不可激活直至 `Undo`。

## 双主题精确配色
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #0c0c0c`；`--card-bg: #131313`；`--card-border: #222224`；`--fg: #f3f4f6`；`--muted: #7e8088`；`--muted-2: #55575f`；`--btn-bg: #18181b`；`--btn-hover: #212126`；`--btn-border: rgba(255, 255, 255, 0.07)`；`--btn-fg: #e8e9ed`；`--tip-bg: #161619`；`--tip-border: rgba(255, 255, 255, 0.09)`；`--tank-bg: #131315`；`--tank-border: #252529`；`--freed: #48c883`；`--focus: #1792f7`。
- **浅色主题（默认 / `?theme=light`）**：`--bg: #f1f2f5`；`--card-bg: #ffffff`；`--card-border: rgba(17, 18, 21, 0.08)`；`--fg: #111215`；`--muted: #6c6f78`；`--muted-2: #9ca0aa`；`--btn-bg: #f4f5f7`；`--btn-hover: #e9ebef`；`--btn-border: rgba(17, 18, 21, 0.08)`；`--btn-fg: #1c1d22`；`--tip-bg: #ffffff`；`--tip-border: rgba(17, 18, 21, 0.10)`；`--tank-bg: #f4f5f8`；`--tank-border: rgba(17, 18, 21, 0.12)`；`--freed: #1f9d59`；`--focus: #1792f7`。

## 截图与 URL 参数
- 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?hover=1&theme=dark"`（深色主题）：居中展示 `#131313` 深炭黑 `Storage` 卡片落在 `#0c0c0c` 舞台上，顶部左显 `Storage` 与 `38.2 of 50 GB`、右显 `[trash] Clean up` 按钮；胶囊液槽内第二段金色 `Media` 液面圆润隆起至高位并保持明亮饱和，其余四段（`Builds` 蓝、`Runtime` 深灰、`Indexes` 浅灰、`Temp` 红）统一平齐于基线并暗化至约 `32%`；隆起波峰正上方居中悬浮圆角气泡 `● Media 8.2 GB` 并以向下小尖角精准指向波峰；底部五色图例中 `Media` 高亮白字、其余四项柔和退暗。
- 另支持 `?slosh=1&theme=dark`（全亮五色液面呈左低右高晃荡波态）、`?cleaned=1&theme=dark`（`31.0 of 50 GB` + 翡翠绿 `7.2 GB freed` + `Undo` 按钮 + 四色铺满微降液面 + `Temp` 图例暗化）及 `?theme=light|dark`。
