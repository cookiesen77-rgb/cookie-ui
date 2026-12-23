# 拖拽放线多序列对比图（Drag-to-Draw Series Compare）

极简移动端序列对比演示（技法参考 Bencho Finds · *Stock compare*，原设计 Sasha，全部采用虚构代码与虚构名称，零真实上市公司与券商引导）：居中窄边移动机壳内含状态栏、导航栏、基准日期标题、百分比多折线对比图、白色圆角领跑排行卡与底部悬浮符号停靠坞。核心交互为「拖拽即绘制（Drag-to-draw）」：按住停靠坞内任一虚构符号徽章向上拖入图表，原槽变凹陷空圆、排行榜立即按排名插入高亮预览行并实时重算全部序列的 `First on X of 499 days` 领跑天数，放大带磨砂光环的浮标磁吸贴合序列曲线随手指左右移动逐步放线绘出折线；越过 `0.35` 进度松手由固定步长弹簧拉满落定右端并做终点防重叠避让，反向拖回或点击行内移除钮即可退出对比。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片/图标），完整还原以下结构、精确尺寸、浅/深双色表、6 组固定虚构序列数据、几何徽标与 URL 确定性参数。

---

## 1. 字体、合规与强制中性化约束

- **强制中性化**：严禁出现任何真实上市公司名称、真实股票代码或真实品牌图标，一律使用以下 6 组虚构公司名与三字母代码：`Aurelia (AQX)`、`Vespera (VRN)`、`Kestrel (KLT)`、`Novalis (NVO)`、`Zircone (ZRN)`、`Merilon (MRL)`。
- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载固定字重（严禁 `"* Variable"`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400 / 500 / 600 / 700` 并调用 `document.fonts.load`，确保 4 字重全部 `loaded`。
- 字体栈严格限定为：`--stkc-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 所有类名用 `.stkc-*`，所有 CSS 变量用 `--stkc-*`（严禁 `--ink*`、`--toast*`）。
- 所有非等宽 `tabular-nums` 规则均附 `/* tnum-checked: ... */`。
- 顶部 HTML 注释署名「Stock compare」（Sasha，`https://bencho.dev/finds/builtbysasha-stock-compare`）与虚构数据原创自写 MIT 声明。

---

## 2. 深浅双主题配色

仅通过 `@media (prefers-color-scheme: dark)` 与 `html[data-theme="light"|"dark"]` 切换；同步首屏脚本**只读取 `?theme=light|dark`**（严禁读取 `?scheme=`）。

### 浅色主题（默认）
- `--stkc-stage: #F4F4F6`、`--stkc-bezel: #1A1A1E`、`--stkc-bezel-ring: rgba(255, 255, 255, 0.08)`、`--stkc-phone-shadow: 0 28px 64px rgba(0, 0, 0, 0.13), 0 6px 16px rgba(0, 0, 0, 0.06)`
- `--stkc-screen: #F8F8FA`、`--stkc-card: #FFFFFF`、`--stkc-card-border: rgba(0, 0, 0, 0.055)`、`--stkc-card-shadow: 0 6px 20px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.03)`
- `--stkc-badge-shadow: 0 2px 7px rgba(0, 0, 0, 0.10), 0 0 0 1px rgba(0, 0, 0, 0.05)`
- `--stkc-orb-ring: rgba(255, 255, 255, 0.74)`、`--stkc-orb-border: rgba(255, 255, 255, 0.94)`、`--stkc-orb-shadow: 0 8px 22px rgba(0, 0, 0, 0.16), 0 2px 6px rgba(0, 0, 0, 0.08)`
- `--stkc-row-hi: #EFEFF4`、`--stkc-slot-empty: #E3E3E8`、`--stkc-fg: #141417`、`--stkc-fg-muted: #7A7A85`、`--stkc-grid: #EAEAEE`、`--stkc-baseline: #CBCBD4`、`--stkc-divider: #F0F0F4`、`--stkc-focus: #2563EB`
- 六序列曲线与涨幅色：`--stkc-aqx: #161619`、`--stkc-vrn: #1D84F2`、`--stkc-klt: #5DA114`、`--stkc-nvo: #E66012`、`--stkc-zrn: #7C3AED`、`--stkc-mrl: #DC2626`

### 深色主题
- `--stkc-stage: #0B0B0E`、`--stkc-bezel: #2B2B32`、`--stkc-bezel-ring: rgba(255, 255, 255, 0.12)`、`--stkc-phone-shadow: 0 30px 70px rgba(0, 0, 0, 0.62), 0 8px 20px rgba(0, 0, 0, 0.42)`
- `--stkc-screen: #121216`、`--stkc-card: #1C1C22`、`--stkc-card-border: rgba(255, 255, 255, 0.08)`、`--stkc-card-shadow: 0 10px 26px rgba(0, 0, 0, 0.44)`
- `--stkc-badge-shadow: 0 3px 10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.10)`
- `--stkc-orb-ring: rgba(38, 38, 48, 0.76)`、`--stkc-orb-border: rgba(255, 255, 255, 0.22)`、`--stkc-orb-shadow: 0 10px 26px rgba(0, 0, 0, 0.52)`
- `--stkc-row-hi: #26262F`、`--stkc-slot-empty: #2A2A33`、`--stkc-fg: #F3F3F6`、`--stkc-fg-muted: #9494A1`、`--stkc-grid: #25252D`、`--stkc-baseline: #3D3D48`、`--stkc-divider: #272730`、`--stkc-focus: #60A5FA`
- 六序列曲线与涨幅色：`--stkc-aqx: #F2F2F6`、`--stkc-vrn: #4DA3FF`、`--stkc-klt: #7ED321`、`--stkc-nvo: #FB923C`、`--stkc-zrn: #A78BFA`、`--stkc-mrl: #F87171`

---

## 3. 精确构图、坐标映射与 6 组固定虚构序列（基准视口 `1280×800` @ 1×）

- **舞台 `.stkc-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 20px 16px; background: var(--stkc-stage); overflow-x: clip;`
- **手机终端壳 `.stkc-phone`**：`width: min(388px, calc(100vw - 24px)); height: 704px; border-radius: 46px; border: 9px solid var(--stkc-bezel); background: var(--stkc-screen); box-shadow: var(--stkc-phone-shadow), inset 0 0 0 1px var(--stkc-bezel-ring); display: flex; flex-direction: column; overflow: hidden; position: relative;`（`≤ 440px` 视口切 `border-width: 6px; border-radius: 34px; height: auto; min-height: 676px;`）。
- **状态栏 `.stkc-status`**（`height: 42px; padding: 10px 26px 0;`）：左 `9:41`（`14px / 600`, `tabular-nums /* tnum-checked */`），中灵动岛胶囊 `96×26px`（`#0C0C0E` 配右侧暗蓝镜头光点），右信号/Wi-Fi/电池小 SVG。
- **导航栏 `.stkc-nav`**（`height: 42px; padding: 2px 16px 0;`）：左右各一枚 `34×34px` 白色圆形按钮（左 `<` 重置为 `AQX,VRN`，右分享钮复制摘要并短暂切绿勾），居中 `Compare`（`15px / 600`）。
- **日期标题区 `.stkc-head`**（`padding: 8px 18px 2px;`）：`Since Nov 25, 2024`（`24px / 700; letter-spacing: -0.025em;`）+ 副标题 `Relative change across 499 sessions`（`12px / 400`, `--stkc-fg-muted`）。
- **图表区 `.stkc-chart-area`**（`padding: 4px 14px 0;` 内含 `aspect-ratio: 342 / 232` 的 `.stkc-plot-wrap` 与 `viewBox="0 0 342 232"` SVG）：
  - **精确坐标映射**：`X_START = 18`、步距 `7px`（41 点索引 `0..40` 覆盖 `x ∈ [18, 298]`，总跨度 `280px`）；`Y_ZERO = 133.8`、`Y_PER_PCT = 1.72`（`y(pct) = 133.8 - pct * 1.72`：`+50% → 47.8`、`+25% → 90.8`、`0% → 133.8`、`−25% → 176.8`）。
  - 网格线（`x1=12, x2=314`）：`+50%`、`+25%`、`−25%` 用 `--stkc-grid`，`0%` 用 `--stkc-baseline` 并在 `(18, 133.8)` 绘 `r=3.6` 实心圆点（`var(--stkc-fg)`）；左侧贴线左上方 `4px` 写 `+50%`、`+25%`、`−25%`（`10.5px / 500`）。
  - X 轴刻度（`y=204..210`）：8 根竖刻度（间距 `36px`，起于 `x=22`），第 1 根下标 `2025`，第 5 根下标 `2026`。
  - 折线（`stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; fill: none;`）：按 `progress ∈ [0, 1]` 线性插值采样精确前沿 `(tipX, tipY)`。
  - 右端徽标按钮（`.stkc-end-badge`, `26×26px` 白圆）：定位在 `left = (298 + 16) / 342 * 100%`、`top = yEnd / 232 * 100%`，多个终点纵距 `< 28px` 时做对称微调防重叠。
  - 拖拽浮标（`.stkc-drag-orb`, `44×44px` 磨砂光环内嵌 `28×28px` 圆徽）：精准定位在当前拖拽序列前沿 `(tipX / 342 * 100%, tipY / 232 * 100%)`。
- **排行榜卡 `.stkc-board`**（`margin: 6px 14px 0; border-radius: 20px; background: var(--stkc-card); border: 1px solid var(--stkc-card-border); box-shadow: var(--stkc-card-shadow); padding: 6px; max-height: 214px; overflow-y: auto;`）：
  - 行高 `52px; padding: 0 10px 0 8px; border-radius: 13px; gap: 10px`，按终点涨幅降序排列：排名（`16px` 宽 `12px / 500`）+ `28×28px` 圆徽（拖拽中该行显示 `--stkc-slot-empty` 无影占位空圆且整行底色亮 `--stkc-row-hi`）+ 名称（`14px / 600`）与淡灰代码（`11px / 500`）+ 副行 `First on X of 499 days`（`11.5px / 400`, `--stkc-fg-muted`）+ 右对齐涨幅（`15.5px / 600`, 对应序列色, `tabular-nums /* tnum-checked */`）+ 悬停显现的 `22×22px` `×` 移除钮。
- **底部悬浮符号停靠坞 `.stkc-dock`**（`margin: auto 14px 8px; height: 54px; border-radius: 999px; background: var(--stkc-card); border: 1px solid var(--stkc-card-border); box-shadow: var(--stkc-card-shadow); padding: 0 8px; display: flex; align-items: center; justify-content: space-between; gap: 4px;`）：
  - 渲染所有未激活符号（含正在被拖出、原槽变为 `38×38px` `--stkc-slot-empty` 凹圆的符号）及末尾 `38×38px` `+` 按钮（全激活时切重置图标）。
- **底部 Home 条**：`116×4px; border-radius: 999px; margin: 0 auto 7px; background: var(--stkc-fg); opacity: 0.16;`

### 6 组固定 41 点数据与领跑计算
每个步点 `step = 1..40` 找出当前参与对比集合中值最大者累计领跑分（平局均分），按 `Math.round(wins / 40 * 499)` 分配并微调首名使各行 `First on X of 499 days` 之和恒等于 `499`（在 `AQX + VRN + KLT` 三序列下精确为 `AQX: 113`、`KLT: 324`、`VRN: 62`）：
- `AQX`（Aurelia，菱钻切面 SVG，`+48.6%`）：`[0, 6.2, 1.4, -3.8, 5.1, -1.2, -16.5, -13.0, -14.8, -11.5, -13.6, -10.8, 1.5, 4.2, 12.8, 7.6, 17.4, 15.2, 19.6, 14.5, 11.2, 18.8, 13.0, 9.6, 15.4, 24.8, 30.2, 22.5, 36.4, 38.2, 27.6, 33.8, 39.2, 43.0, 41.2, 45.8, 44.0, 48.2, 46.5, 50.4, 48.6]`
- `VRN`（Vespera，四象限蓝方格 SVG，`+18.4%`）：`[0, 4.0, 1.8, -4.5, -6.2, -9.8, -12.4, -4.2, 1.5, 8.6, 15.2, 21.4, 24.6, 20.8, 22.4, 23.0, 19.2, 15.0, 17.8, 16.4, 8.2, -2.4, -1.2, -7.8, -12.6, 1.2, -0.8, 6.4, -8.5, -10.4, -5.8, 14.2, 18.6, 16.0, 21.5, 24.8, 22.6, 23.4, 17.0, 19.2, 18.4]`
- `KLT`（Kestrel，鲜绿双翼飞羽 SVG，`+24.2%`）：`[0, 2.8, -4.4, -10.2, -1.6, -15.4, -27.2, -11.8, -2.6, 8.4, 19.6, 28.4, 33.2, 26.8, 31.4, 48.2, 34.0, 31.8, 36.4, 37.8, 35.2, 32.0, 27.4, 42.6, 56.4, 48.8, 42.0, 46.5, 40.2, 54.8, 52.0, 58.6, 54.4, 62.0, 57.5, 49.0, 42.5, 33.0, 18.2, 26.8, 24.2]`
- `NVO`（Novalis，暖橙日蚀双环 SVG，`+34.8%`）：`[0, -2.0, 3.5, 6.8, 4.2, 1.0, -5.6, -2.4, 4.8, 9.2, 11.6, 14.0, 18.2, 16.5, 20.4, 22.8, 21.0, 24.6, 26.2, 23.8, 25.0, 27.4, 29.0, 26.8, 30.5, 32.0, 29.4, 31.8, 34.2, 33.0, 35.6, 34.0, 36.2, 33.8, 35.0, 36.8, 35.2, 34.4, 36.0, 35.4, 34.8]`
- `ZRN`（Zircone，紫罗兰莫比乌斯环 SVG，`+9.2%`）：`[0, -3.2, -6.5, -2.0, 1.4, 5.2, 3.0, -1.8, -4.4, -6.8, -3.2, 0.6, 4.2, 7.8, 6.4, 9.0, 12.2, 10.6, 8.4, 5.2, 2.8, 6.0, 9.4, 11.8, 8.6, 5.4, 7.2, 10.4, 12.8, 11.2, 8.8, 6.4, 9.0, 11.4, 10.2, 8.4, 7.6, 9.8, 10.6, 8.8, 9.2]`
- `MRL`（Merilon，朱红四芒星 SVG，`−6.4%`）：`[0, 1.8, -2.4, -8.6, -12.0, -16.4, -19.2, -14.8, -11.0, -15.6, -18.4, -14.2, -9.8, -12.6, -16.0, -13.4, -8.2, -5.4, -9.0, -12.8, -15.2, -11.4, -8.6, -10.8, -14.0, -11.2, -7.8, -5.0, -8.4, -11.6, -9.2, -6.8, -4.4, -7.2, -9.8, -8.0, -5.6, -7.4, -8.2, -5.8, -6.4]`

---

## 4. 交互状态机与 URL 确定性参数

- **核心交互**：按住底坞徽章拖入图表按指针横坐标实时放线绘制折线，松手 `progress >= 0.35` 以固定步长弹簧（`k = 240, c = 26, dt = 1/240`）拉满入列，否则弹回停靠坞；单击底坞徽章或按 `Enter`/`Space` 自动放线绘入（`520ms`）；抓住右端终点徽标向左回卷或拖向底部、点击行内 `×` 或按 `Backspace`/`Delete` 可移除（最少保留 1 条）；悬停或聚焦排行行高亮对应折线并压暗其余至 `0.22`；所有弹簧收敛后即停 `rAF`（静止 `0` 空转 `rAF`）；`prefers-reduced-motion: reduce` 瞬时落位。
- **URL 确定性参数**：
  - `?active=AQX,VRN,...`（逗号分隔初始激活代码，默认 `AQX,VRN`）
  - `?drag=KLT&progress=0.62`（定格在将 `KLT` 放线绘制到 62% 处：停靠坞 `KLT` 槽为空圆、`44px` 光环浮标贴合曲线前沿、排行榜插入高亮 `KLT` 行与 499 天领跑计数，零空转 `rAF`）
  - `?theme=light|dark`（仅读 `?theme=`）
  - `?static=1`（跳过过渡立即定格）
- **主封面参数**：`?active=AQX,VRN&drag=KLT&progress=0.62`，视口 **`1280×800`**（DPR 1，输出 `1280×800`）。
