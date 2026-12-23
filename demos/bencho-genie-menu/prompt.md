# 神灯液态梯形下拉菜单（Genie Liquid Warp Dropdown Menu）

印象派油画壁纸上的桌面窗口右上角神灯液态下拉菜单（技法参考 Bencho Finds · *Genie menu*，原设计 Harsh Sharma，油画壁纸与 4 项工作区动作 100% 原创自写，零外链图）：左下悬浮一块带 `12px` 磨砂玻璃金属边框的大圆角应用窗口，右上角放置 `44×44px` 圆形触发钮（`...` 三点与 `×` 交叉旋切）；开合菜单由固定步长物理弹簧驱动 SVG 参数化神灯轮廓路径（底部展开快于顶部形成上窄下宽的液态梨形/倒梯形颈部吸入吐出形变），内容层同步施加钟形动态运动模糊（中段模糊、起止严格 `0px` 锐利），并附 `Speed: 1× / 0.35×` 慢放开关便于细赏变形过程。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下构图比例、双主题油画壁纸、动态 SVG 神灯轮廓路径、4 项菜单及 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400/500/600` 与 `JetBrains Mono 400/500` 并调用 `document.fonts.load`。
- 字体栈：`--gnmn-sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;` 与 `--gnmn-mono: "JetBrains Mono", ui-monospace, Menlo, Monaco, Consolas, monospace;`。
- 所有类名用 `.gnmn-*`，CSS 变量用 `--gnmn-*`（严禁 `--ink*`、`--toast*`）。
- 顶部 HTML 注释署名 Bencho Finds「Genie menu」（Harsh Sharma，`https://bencho.dev/finds/imharshin-genie-menu`）与原创 MIT 声明。
- 静止态、物理弹簧收敛后与所有 URL 定格态严格 `0` 空转 `rAF`；固定步长弹簧 `dt = 1/240`。

---

## 2. 双主题配色与程序化印象派油画壁纸（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark`（**严禁 `?scheme=`**），并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时重绘油画壁纸 Canvas。

- **浅色主题（主封面使用浅色 `?theme=light`）**：
  - 程序化 Canvas 2D 油画壁纸（Mulberry32 确定性渲染，铺满 `position: fixed; inset: 0`）：底色暖赭灰 `#B6A68E`，叠加柔和羽化与厚涂笔触的金黄 `#D89624`、暖橙赭 `#C97845`、橄榄苔绿 `#7E8758`、灰蓝雾紫 `#8B94A6`、米白亮斑 `#E7DDD0` 与细腻画布点触。
  - `--gnmn-frame: rgba(255, 255, 255, 0.44)`、`--gnmn-frame-rim: rgba(255, 255, 255, 0.68)`、`--gnmn-win: #FFFFFF`、`--gnmn-surface: #FFFFFF`、`--gnmn-fg: #1C1C22`、`--gnmn-icon: #5C5C68`、`--gnmn-hover: #F2F2F5`、`--gnmn-chip-bg: rgba(255, 255, 255, 0.84)`、`--gnmn-focus: #2563EB`。
- **深色主题**：
  - 夜色油画壁纸：底色午夜石青 `#141923`，叠加古铜琥珀 `#7D5224`、深墨绿 `#233A38`、群青灰蓝 `#2B3D5E`、暗紫雾 `#34294A` 厚涂笔触。
  - `--gnmn-frame: rgba(28, 32, 42, 0.58)`、`--gnmn-frame-rim: rgba(255, 255, 255, 0.18)`、`--gnmn-win: #16161B`、`--gnmn-surface: #23232B`、`--gnmn-fg: #F4F4F8`、`--gnmn-icon: #A2A2B2`、`--gnmn-hover: #30303B`、`--gnmn-chip-bg: rgba(24, 25, 32, 0.84)`、`--gnmn-focus: #60A5FA`。

---

## 3. 精确构图、神灯形变路径与 4 项菜单（基准 `1280×800`）

- **桌面窗口右上角特写 `.gnmn-window-bezel`**：
  - `position: fixed; left: -34px; bottom: -34px; width: min(850px, 72.5vw); height: min(675px, 83.5svh); padding: 12px; border-radius: 34px; backdrop-filter: blur(18px) saturate(135%);`（在 `1280×800` 下右侧与上方露出充裕油画壁纸；`≤ 640px` 移动端改为居中完整圆角窗口 `width: calc(100vw - 32px)`，零溢出）。
  - 内层纯白/深炭画布 `.gnmn-window-canvas` 满足同心圆角 `border-radius: 22px`（`34 - 12 = 22`），画布洁净留白。
- **圆形触发按钮 `.gnmn-trigger`**：
  - `position: absolute; top: 28px; right: 28px; width: 44px; height: 44px; border-radius: 50%;` 悬浮白底圆钮配柔和多层阴影。
  - 内部双图标层：收起态为三横点 `...`，展开态旋转交叉切换为纤细 `×`；`pointerdown` 即刻 `scale(0.92)`。
- **神灯液态梯形下拉菜单 `.gnmn-menu`**：
  - 锚定 `position: absolute; top: 84px; right: 30px; width: 218px; height: 192px;`（展开终态圆角 `22px`）。
  - 固定步长物理弹簧（打开 `k = 310, c = 26`，关闭 `k = 420, c = 34`，`dt = 1/240`；开启 `0.35×` 慢放时按 `0.35` 倍步长推进）驱动连续变形进度 `p ∈ [0, 1]`：
    - **动态 SVG 神灯外壳**：以触发钮正下方中心 `anchorX = 198` 为颈口，顶宽按滞后曲线 `pow(p, 1.55)` 从 `42px` 展至 `218px`，底宽按超前曲线 `pow(p, 0.72)` 提前展宽，高度自 `36px` 延展至 `192px`，在 `p ∈ (0.15, 0.85)` 呈现逼真的上窄下宽圆润神灯倒梯形轮廓（`p = 1` 严丝合缝贴合 `22px` 圆角矩形）。
    - **内容层钟形动态模糊**：4 条菜单项随 `p` 同步缩放位移动效并施加 `filter: blur(${6.5 * Math.sin(Math.PI * p)}px)`（`p = 1` 时模糊为 `0px` 完全锐利）。
  - **4 项原创动作（内边距 `8px`，每项高 `42px; padding: 0 14px; border-radius: 12px; gap: 12px; font-size: 14.5px; font-weight: 500;`）**：
    1. `Select items`（圆环内嵌对勾 `18×18` 线性 SVG）
    2. `Grid layout`（四格圆角方阵 `18×18` 线性 SVG）
    3. `Pin collection`（竖立图钉 `18×18` 线性 SVG）
    4. `Share workspace`（三节点连线分享 `18×18` 线性 SVG）
  - 悬停或键盘 `↑/↓` 选中呈现 `--gnmn-hover` 圆角高亮底；点选后触发神灯吸入关闭并在窗内左下展示低调可撤销回执胶囊；点外部或按 `Esc` 收起。
- **右下角极简控制胶囊 `.gnmn-controls`**（`position: fixed; right: 16px; bottom: 16px; border-radius: 999px; height: 32px;`）：包含 `Speed: 1×`（点击切 `0.35×`）与弱化等宽提示 `Space / Esc`。

---

## 4. URL 确定性参数

- `?open=0|1`（默认 `1`）
- `?progress=0..1`（冻结在神灯形变任意进度，如 `?open=1&progress=0.55`）
- `?hover=0|1|2|3`（高亮第 N 项）
- `?slow=0|1`（慢放模式）
- `?theme=light|dark`、`?static=1`
- **主封面参数**：`?open=1&hover=0&theme=light`，视口 **`1280×800`**（DPR 1）。
