# Signal Volume Analytics Card（双向堆叠告警分析卡）

从零实现一个单文件 HTML（零外部构建与第三方 JS/CSS 依赖，仅通过 Google Fonts 加载 `Inter` 400/500 与 `JetBrains Mono` 400/500），还原一款高密度暗色 AI 告警分流分析卡片：核心技法为**正负双向堆叠柱状图（正向 6 分类堆叠 + 零基线下方倒挂红柱）+ 4 栏互斥下拉筛选器 + 图例点击显隐联动动态重算 Y 轴 + 悬浮白色胶囊外框高亮与贴边翻转毛玻璃提示卡**（技法参考 Cue 组件 AlertVolume Analytics Card，所有代码、数据、文案与图标完全原创自写）。

## 1. 字体、色彩与双主题

### 字体
- 通过 `<head>` 的 Google Fonts `<link>`（含 `preconnect` 与 `display=swap`）加载：
  - `Inter`：`wght@400;500`
  - `JetBrains Mono`：`wght@400;500`
- 回退栈：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - `--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- 所有数字指标、千位逗号数、轴标签与提示卡数值均使用 `--font-mono` 并开启 `font-variant-numeric: tabular-nums`。

### 默认深色主题（`html[data-theme="dark"]` 与默认态）
- 画布背景 `--bg`：`#2a2a2a`
- 卡片背景 `--card`：`#0c0c0d`，边框 `1px solid #1c1c1f`，内阴影 `inset 0 0 0 1px rgba(255, 255, 255, 0.03)`
- 区块发丝分割线 `--line`：`#1f1f22`
- 图标底框与分段器轨道 `--surface`：`#1a1a1d`，图标边框 `#26262a`，分段器选中胶囊 `--seg-active`：`#2a2a2e`
- 下拉菜单 `--menu-bg`：`#18181b`，边框 `1px solid #2a2a2e`，圆角 `12px`
- 图表提示卡 `--tip-bg`：`rgba(28, 28, 31, 0.92)`，`backdrop-filter: blur(8px)`，边框 `1px solid #2c2c30`，圆角 `10px`
- 选中柱高亮胶囊环 `--hl-ring`：`#e8e8ea`
- 零基线 `--zero-line`：`rgba(255, 255, 255, 0.10)`
- 文字层级：`--fg: #f2f2f3`、`--fg-tooltip: #d6d6db`、`--fg-legend: #a9a9b0`、`--fg-sub: #a3a3aa`、`--muted: #7f7f86`、`--axis: #4a4a50`

### 浅色主题（`html[data-theme="light"]`，通过 `?theme=light` 激活）
- 画布 `--bg: #ecece9`、卡片 `--card: #ffffff`（边框 `#e2e2e6`，阴影 `0 12px 32px rgba(17, 17, 19, 0.06)`）、分割线 `#ebebef`、轨道 `#f3f3f6`、分段器选中白底带轻影、下拉/提示卡白底边框 `#dcdce2`、高亮环 `#18181b`、零基线 `rgba(24, 24, 27, 0.14)`、文字 `--fg: #141417`、`--muted: #686872`、`--axis: #71717a`。

### 系列色板（浅深共用）
- **按 Origin 分组（从下往上堆叠 6 段）**：
  1. `Accounts`：`#8b7cf6`
  2. `Devices`：`#6d8ff2`
  3. `Infra`：`#a3b9de`
  4. `Inbox`：`#e9c77f`
  5. `Routing`：`#86d4b0`
  6. `Apps`：`#e092bd`
- **按 Outcome 分组（从下往上堆叠 3 段）**：
  1. `Cleared`：`#5b8cff`
  2. `False alarm`：`#9b6dff`
  3. `Anomalous`：`#ffd166`
- **负向倒挂系列（零基线下方）**：
  - `Flagged`：`#e5697f`

## 2. 结构、几何与响应式排版

- 页面舞台：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px 16px;`。
- 卡片主容器：`width: 100%; max-width: 720px; border-radius: 22px;`（`1440×900` 下居中为 `720×666`；`390×844` 下宽 `358px`，零横向溢出）。
- 自上而下 4 个区块（由 `1px solid var(--line)` 分隔）：
  1. **顶栏（`padding: 22px 24px`，窄屏 `22px 16px`）**：
     - 左侧：`34×34` 圆角 `9px` 图标格（内嵌手绘 4 竖条柱形 `16×16` SVG）+ 间距 `14px` + 标题 `Signal volume`（`Inter 15px w500`）与副标题 `Sorted by Sentinel`（`Inter 13.5px w400`，`--muted`，上距 `2px`）。
     - 右侧：`Day` / `Week` 分段切换器（高 `38px`，内边距 `3px`，圆角 `10px`，单按钮高 `32px`、`padding: 0 14px`、圆角 `8px`、`Inter 14px`，背景/文字 `0.2s` 过渡）。
  2. **4 栏筛选条（`padding: 18px 24px`）**：
     - 桌面（`> 560px`）水平 4 列，第 2–4 列左边框 `1px solid var(--line)`、`padding: 2px 18px`（首列右内边距 `18px`）；窄屏（`≤ 560px`）切为 `2×2` 网格、去左边框。
     - 每列上方小标题（`Inter 13px`，`--muted`）+ 下方 `6px` 处下拉触发按钮（`Inter 16px`，`--fg`，右侧 `12×12` 向下尖角 `transform 0.2s` 展开旋 `180deg`）：
       - `Date range`：`Last 7 days` / `Last 14 days` / `Oct 12 – Nov 10`（默认）
       - `Origin`：`All origins`（默认）及 6 个来源
       - `Group by`：`Origin`（默认）/ `Outcome`
       - `Outcome`：`All outcomes`（默认）/ `Cleared` / `False alarm` / `Anomalous`
     - 下拉浮层（`role="listbox"`）：`min-width: 170px; padding: 6px; border-radius: 12px;`，选项高 `33px`、`padding: 0 10px`、圆角 `7px`，选中项右侧带对勾 SVG。浮层互斥、再点收起、点外部或 `Escape` 关闭并归还焦点。
  3. **主指标、图例与双向堆叠图（`padding: 22px 24px 18px`，窄屏 `22px 16px 18px`）**：
     - **KPI 行**：左侧大数 `31,428`（`JetBrains Mono 27px w500`，`letter-spacing: -0.5px`）+ `10px` 间距 + `signals sorted in 30 days`（`Inter 14px`，`--fg-sub`）；右侧 `99.2%`（`JetBrains Mono 14px w400`）+ `8px` 间距 + `resolved automatically`（`Inter 14px`，`--muted`）。窄屏自动折成两行。
     - **图例行**（上距 `16px`，`gap: 6px 18px`）：左侧为当前分组的所有可点击系列按钮（`8×8px` 圆角 `2px` 色块 + `8px` 间距 + `Inter 13.5px` 标签，隐藏态 `opacity: 0.35`）；桌面最右（`margin-left: auto`）放 `Flagged`（`#e5697f` 色块，点击也可切换负柱显隐）。
     - **图表舞台**（上距 `22px`，总高 `280px`，右侧预留 `44px` 给 Y 轴，窄屏 `34px`）：
       - **Y 轴刻度层**：零基线位于 `top: 204px`（上方正向区 `204px`、下方负向区 `40px`，合计柱区 `244px`；下方 `10px` 间距 + `16px` X 轴标签），右对齐 `JetBrains Mono 12px`（`--axis`），按当前可见最大值自动计算整步刻度（默认 Day 模式下为 `0`、`1k`、`2k`；Week 模式下为 `0`、`2k`、`4k`、`6k`、`8k`）。
       - **柱列容器**（高 `244px`，Day 模式列间距 `7px`、窄屏 `3px`，Week 模式 `6px`）：
         - 每列可点击且可键盘聚焦（`tabindex="0"`）：上方 `204px`（`padding-bottom: 4px`）`flex-direction: column-reverse; gap: 2px;` 自底向上堆叠可见分类（圆角 `2px`，非零最小高 `4px`）；下方 `40px`（`padding-top: 4px`）向下悬挂 `#e5697f` 负柱（非零最小高 `4px`、最大 `36px`）。
         - 柱高过渡 `height 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`，首次入场每列错峰 `18ms`；列透明度 `opacity 0.2s`。
         - 悬停/聚焦任意列时，其余列降至 `opacity: 0.55`，当前列保持 `opacity: 1` 并通过 `::after` 绘制贯穿正负柱的白色圆角外框（`inset: 0 -4px -6px; border: 1px solid var(--hl-ring); border-radius: 6px;`，窄屏 `inset: 0 -2px -6px`）。
       - **毛玻璃浮动提示卡**（宽 `170px`，`padding: 10px 12px`，`top: 0`）：默认贴于激活列右侧 `+10px`，超出图表右缘时自动翻至列左侧。内部每行高 `24px`，依次显示：① 日期（`JetBrains Mono 13px`，`--muted`）与当日总计（`JetBrains Mono 13px`，`--fg`）；② 该日排名前 3 的可见正向分类（`9×9` 圆角 `3px` 色块 + `Inter 13px` 类名 + 右对齐等宽计数）；③ `Flagged` 行（`#e5697f` 色块 + 计数）。
       - **X 轴日期刻度**（`JetBrains Mono 12px`，`--axis`）：30 天模式下每隔 7 天标出 `Oct 12`、`Oct 19`、`Oct 26`、`Nov 2`、`Nov 9`（对应索引 `0, 7, 14, 21, 28`）。
  4. **底部 4 栏汇总指标（`padding: 20px 24px 22px`）**：
     - 桌面 4 列等宽（第 2–4 列左发丝边），窄屏 `2×2` 网格（右列带左发丝边，行距 `16px`）。
     - 标签 `Inter 13.5px`（`--muted`），下方 `8px` 数值 `JetBrains Mono 16px`（`--fg`，`Flagged` 用 `#e5697f`）：`Auto-resolved`（`31,182`）、`Flagged`（`246`）、`Median sort`（`34 s`）、`Team hours saved`（`840 h`），随筛选实时重算。

## 3. 确定性 30 天数据集

使用固定 30 天（`Oct 12`–`Nov 10`，索引 `0..29`）整数矩阵（`6 Origin × 3 Outcome` + 每日 `Flagged`），呈现真实工作日高峰（约 `1,068–1,386`）、周末低谷（约 `576–710`）以及第 20 天（`Nov 1`）的 `Inbox` 异常尖峰（`2,148`）：
- 30 天日总量数组：`[650, 682, 1280, 1304, 1186, 1172, 1098, 664, 688, 1168, 1152, 1264, 1242, 1156, 594, 606, 1386, 1148, 1212, 1134, 2148, 668, 676, 1146, 1068, 1260, 1318, 1072, 576, 710]`（合计 `31,428`）。
- 30 天每日 `Flagged` 数组：`[6, 3, 10, 8, 11, 13, 9, 5, 5, 6, 12, 5, 4, 14, 7, 3, 12, 6, 12, 4, 22, 4, 9, 6, 9, 10, 9, 10, 6, 6]`（合计 `246`，`Auto-resolved = 31,182`，自动解决率 `99.2%`）。
- 索引 `14`（`Oct 26`）总计 `594`，前三大分类依次为 `Accounts: 255`、`Devices: 166`、`Infra: 64`，`Flagged: 7`。
- `Week` 模式按每 7 天聚合为 5 根宽柱（前 4 周各 7 天，第 5 柱含最后 2 天），标签对应 `Oct 12` / `Oct 19` / `Oct 26` / `Nov 2` / `Nov 9`。

## 4. 键盘、降级与 URL 参数

- 图表列支持 `ArrowLeft` / `ArrowRight` 连续巡检切换高亮与提示卡；下拉菜单支持 `ArrowUp` / `ArrowDown` / `Enter` / `Escape`；所有交互控件均有清晰 `:focus-visible` 焦点环（`2px solid #8b7cf6; outline-offset: 2px`）。
- `prefers-reduced-motion: reduce` 下移除柱高动画、错峰延迟与过渡。
- 支持 URL 参数：
  - `?mode=day|week`、`?groupby=origin|outcome`、`?range=7|14|30`
  - `?hover=<index>`（如 `?hover=14` 立即高亮 `Oct 26` 并显示提示卡）
  - `?theme=dark|light`
  - `?static=1`（跳过入场动画并锁定指定 `hover` 状态用于稳定截图）
- 默认截图验证视口：`1280×800`，查询参数 `?hover=14&static=1`。
