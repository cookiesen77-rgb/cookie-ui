# Prompt

> 技法参考 Cue 组件 Weekly Visitors Report Card（https://www.cuedesign.space/?c=cue358），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中展示的 `520px` 宽暗色周访客分析摘要卡。卡内由上至下依次为：日期域名与周次顶栏、蓝/红竖条引导的双周总访客对比行（`52,840` vs `44,120`）、4 枚彩色圆点事件标记、4 格双段比例进度条 KPI 卡、深色内嵌可视化面板（左：5 轴双周对比雷达图；右：随下方热门页面切换的 SVG 线框点击热力图，支持指针吸附/键盘检视与点击数浮层）、虚线分隔的 3 张可点击 Top Pages 指标卡，以及底部 `EXPORT` / `SHARE` 操作栏；依托 CSS Container Queries 在 `390×844` 移动端自动折排为 2 列 KPI 与单列图表、零横向溢出。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，开启 `-webkit-font-smoothing: antialiased`。
- **千位逗号 `tabular-nums` 规范**：所有对包含千位逗号的数值（如 `52,840`、`44,120`、`14,620`、`10,480`、`2,680`、`1,640`）设置 `font-variant-numeric: tabular-nums;` 时，紧邻该声明写上 `/* tnum-checked: Inter tabular-nums aligns multi-row totals cleanly */`。
- 精确字号 / 字重 / 行高 / 字距（1440×900、1280×800 封面与 390×844 一致）：
  - 卡片基准 `.sr-card`：`13px / 1.35`（`17.55px`）`400`
  - 顶栏 `.sr-hd`：`12px / 1.35`（`16.2px`）`400`
  - 双周对比行 `.sr-row`：`20px / 1.5`（`30px`）`400`，`letter-spacing: -0.01em`（`390px` 容器下 `18px`）；右侧数值 `<b>` `font-weight: 400; font-variant-numeric: tabular-nums; /* tnum-checked: ... */`；单位 `<small>`（`visitors`）：`12px / 1.5` `400`，`margin-left: 6px`，`letter-spacing: 0`
  - 事件行 `.sr-ev`：`12px / 1.35` `400`
  - KPI 卡 `.sr-tile`：标题 `<p>` `11.5px / 1.35` `400`；双数值 `.sr-vals` `11px / 1.35` `400`（悬停/聚焦 `.on` 时 `600`）
  - 内嵌面板小标题 `.sr-cap`：`11px / 1.35` `400`（`<b>` `500`），`text-transform: uppercase; letter-spacing: 0.04em`
  - 雷达图轴标签 `.sr-axis`：`8.5px` `400` Inter
  - 热门页面卡 `.sr-page`：路径 `.sr-ph b` `13px` `500`；副题 `.sr-sub` `11px` `400`；键值行 `.sr-kv` `11.5px` `400`（`Score` 行与分值 `500`）
  - 底部元数据 `.sr-ft`：`11px` `400`，`text-transform: uppercase; letter-spacing: 0.03em`
  - 底部按钮 `.sr-btn`：`11.5px` `500`，`text-transform: uppercase; letter-spacing: 0.03em`
- **默认暗色主题（含 `1280×800` 封面，禁止在 `@media (prefers-color-scheme: light)` 自动切浅底，仅在显式 `?theme=light` 时切浅色）**：
  - 舞台背景 `--bg`: `#1c1c1c`
  - 卡片底 `--card`: `#111111`，边框 `--line`: `#262626`
  - 内嵌面板底 `--panel`: `#191919`，子盒底 `--box-bg`: `#141414`，虚线 `--dash`: `#2a2a2a`
  - 主文字 `--fg`: `#ededed`，次级正文 `--fg-soft`: `#cfcfcf`，弱文字 `--muted`: `#8a8a8a`
  - 本周蓝 `--this`: `#4ea8e6`，上周红 `--last`: `#e2543f`，正向青绿 `--ok`: `#3cc6b4`，琥珀黄 `--warn`: `#e8c14a`
  - 实心按钮底 `--solid-bg`: `#222222`（悬停 `#2a2a2a`），热点浮层底 `--tip-bg`: `#232323`
  - `:focus-visible` 焦点环：`2px solid #4ea8e6`，`outline-offset: 2px`
- **深色系统微调（`@media (prefers-color-scheme: dark)`）**：舞台 `#121214`、卡片 `#0e0e10`、面板 `#17171a`、子盒 `#121215`（保持高对比深炭仪表盘语言）。
- **浅色可选主题（`?theme=light` / `html[data-theme="light"]`）**：舞台 `#f3f3f4`、卡片 `#ffffff`、面板 `#f5f5f6`、子盒 `#ffffff`、边框 `#e4e4e7`、主字 `#18181b`、弱字 `#64646c`、实心按钮 `#18181b` 配白字、热力图切 `mix-blend-mode: multiply`。

## 结构与精确几何（1440×900、1280×800 与 390×844 零横向溢出）

- 舞台容器 `.sr.sr-page-bg`：`min-height: 100vh; min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 40px 16px; background: var(--bg); container-type: inline-size;`
  - 针对 `1280×800` 封面防裁切：`@media (max-height: 840px) and (min-width: 600px) { .sr.sr-page-bg { padding: 10px 16px; } }`（使 `777.5px` 高卡片在 `1280×800` 视口内完整居中、上下留白 `~11px` 零裁切；在 `1440×900` 下维持 `padding: 40px 16px`，精确落于 `(460, 61.25)`）。
- 卡片主壳 `.sr-card`：`width: 100%; max-width: 520px; margin: 0 auto; background: var(--card); color: var(--fg); border: 1px solid var(--line); border-radius: 16px; padding: 18px 16px 14px;`（在 `1440×900` 与 `1280×800` 下精确 **`520 × 777.5px`**；在 `390×844` 下宽 `358px` 零溢出）。
- 容器查询（设在 `.sr` 上）：
  - `@container (max-width: 500px)`：`.sr-tiles { grid-template-columns: repeat(2, 1fr); }`、`.sr-pages { grid-template-columns: 1fr; }`、`.sr-row { font-size: 18px; }`
  - `@container (max-width: 380px)`：`.sr-two { grid-template-columns: 1fr; }`、`.sr-hd { flex-direction: column; gap: 2px; }`、`.sr-ft { flex-direction: column; align-items: flex-start; }`
- **1. 顶栏 `.sr-hd`**：`display: flex; justify-content: space-between; gap: 12px; color: var(--muted); font-size: 12px;`；左 `Last 7 days · 14–20 Oct · northbeam.io`，右 `WEEK 42`。
- **2. 周访客对比行 `.sr-rows`（`margin: 16px 0 12px;`）**：2 行 `.sr-row`（`display: flex; justify-content: space-between; align-items: baseline;`）：
  - 第 1 行：左 `2×18px` 圆角蓝条 `#4ea8e6` + `gap: 8px` + `This week`；右 `52,840` + `<small>visitors</small>`
  - 第 2 行：左 `2×18px` 圆角红条 `#e2543f` + `gap: 8px` + `Last week`；右 `44,120` + `<small>visitors</small>`
- **3. 事件列表 `.sr-ev`（`list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 16px;`）**：4 项（每项 `6×6px` 圆点 + 文本 + `<em>` 时间）：
  - `#3cc6b4`：`Release notes` `Tue`；`#3cc6b4`：`Digest email` `Thu`；`#e8c14a`：`Plan update` `Fri`；`#e2543f`：`Payment spike` `Sat, 2h`（第 4 项自动折至第 2 行）。
- **4. 四格 KPI 卡 `.sr-tiles`（`display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;`）**：每格 `border: 1px solid var(--line); border-radius: 12px; padding: 10px 10px 8px; text-align: center;`（`115.5×66.4px`），内含标题、双段 `4px` 高进度条（`gap: 3px`，圆角 `3px`，蓝/红宽按占比，`transition: width 0.9s cubic-bezier(0.22,1,0.36,1)`，次条延迟 `0.04s`）与底部左右双数值：
  - `Bounce rate`：`36%`（`45.0%`）/ `44%`（`55.0%`）
  - `Avg. session`：`3m 24s`（`55.7%`）/ `2m 42s`（`44.3%`）
  - `Conversion`：`3.8%`（`56.7%`）/ `2.9%`（`43.3%`）
  - `Page views`：`142k`（`53.4%`）/ `124k`（`46.6%`）
- **5. 深色内嵌面板 `.sr-body`（`background: var(--panel); border-radius: 14px; margin: 14px -6px 0; padding: 8px;`）**：
  - **两列图表 `.sr-two`（`grid-template-columns: 1fr 1fr; gap: 8px;`）**，每盒 `.sr-box`（`background: var(--box-bg); border-radius: 12px; padding: 10px; text-align: center; min-width: 0;`）：
    - **左盒（5 轴雷达图）**：标题 `2×10px` 蓝条 + `THIS WEEK` + `VS` + `2×10px` 红条 + `LAST WEEK`；SVG `.sr-radar`（`viewBox="-110 -76 220 150"`, 渲染 `217×148px`）：两圈虚线环 `r=52`、`r=30.16`（`stroke: #2e2e2e; stroke-dasharray: 2 3`）+ 5 根辐条（`stroke: #262626`，`-90°` 起顺时针 `72°` 均布：`Organic`、`Direct`、`Social`、`Partner`、`Email`）；上周红多边形（`#e2543f`, `fill-opacity="0.12"`, `stroke-width="1.2"`，值 `[30, 30, 20, 22, 40]`）；本周蓝多边形（`#4ea8e6`, `fill-opacity="0.28"`, `stroke-width="1.4"`，值 `[52, 44, 94, 72, 68]`）+ 5 枚白色顶点圆 `r="2"`。
    - **右盒（交互线框点击热力图）**：标题 `CLICK MAP · /NOTES/RELEASE`（随选中页面切换）；SVG（`viewBox="0 0 220 150"`, `217×148px`, `cursor: crosshair`）：共享径向渐变 `#sr-heat-grad`（`0% #e8c14a 0.95` → `38% #3cc6b4 0.7` → `100% #3cc6b4 0`），低对比线框 `.sr-wire`（`stroke: #2c2c2c; fill: none;`）：
      - `/notes/release`（**默认选中**）：外框 `rect(20,12,180,128,rx=6)` + 顶栏线 `y=24` + 标题条 `rect(60,32,100,7,rx=2)` + 主图框 `rect(50,44,120,34,rx=4)` + 5 条正文线 `y=84,90,96,102,108` + 底部按钮 `rect(84,120,52,10,rx=4)`；5 处热力光斑（`mix-blend-mode: screen`）：`(110, 55.5, r=22)` `540 Hero demo`、`(74, 91.4, r=17.6)` `275 Inline link · docs`、`(110, 127.2, r=20.3)` `430 Try it free`、`(185.6, 19.7, r=15.8)` `190 Sign in`、`(138.8, 106.7, r=14.8)` `155 Share`。
      - `/plans`：3 列定价卡线框 + 7 处热力光斑；`/billing`：3 条表单输入 + 支付按钮线框 + 4 处热力光斑。
      - 指针移动吸附最近热点或键盘左右键巡检时，在热点中心绘白色圆点 `.sr-pin`（`r=2.5`）并弹出深灰胶囊 `.sr-tip`（`<b>540</b> clicks<span> · Hero demo</span>`）。
  - **虚线分隔与 3 张热门页卡 `.sr-sec`（`border-top: 1px dashed var(--dash); margin: 10px -8px 0; padding: 12px 8px 4px;`）**：
    - 左对齐小标题 `TOP PAGES`；3 列按钮 `.sr-pages`（`repeat(3, 1fr); gap: 8px;`，单卡 `155.3×200px`，`padding: 10px; border-radius: 12px; border: 1px solid var(--line);`，选中态 `.on` `border-color: #4a4a4a; background: rgba(255,255,255,0.02);`）：
      1. `/plans`（`Tiers · 3 options`，右侧 `2×20px` 蓝条）：Visitors `14,620` / Avg. time `2m 54s` / Bounce `27%` / Sign-ups `684` / Exits `16%` / Score `9.2`（`#3cc6b4`）
      2. `/notes/release`（**默认 `.on`**，`Post · Tue`，蓝条）：Visitors `10,480` / Avg. time `4m 18s` / Bounce `39%` / Sign-ups `312` / Exits `34%` / Score `8.1`（`#e8c14a`）
      3. `/billing`（`Flow · 2 steps`，红条 `#e2543f`）：Visitors `2,680` / Avg. time `1m 18s` / Drop-off `32%` / Orders `1,640` / Errors `29` / Score `7.4`（`#e8c14a`）
- **6. 底部栏 `.sr-ft`（`margin-top: 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px;`）**：
  - 左：`DATA: FIRST-PARTY · ZERO-TRACKER · LIVE`
  - 右 `.sr-btns`（`gap: 6px`）：描边按钮 `EXPORT`（`padding: 7px 11px; border-radius: 8px; border: 1px solid var(--line);`）与实心按钮 `SHARE`（`background: #222; border-color: #222;`，左附 `12×12` 分享图标 SVG，点击切 `Copied` 保持 `1.8s`）。

## 交互、减少动态与截图参数

- 点击任意 Top Page 卡片即时切换 `.on` 态、更新右上 `CLICK MAP` 标题与线框结构并重播 `0.7s` 光斑淡入；悬停/聚焦 KPI 卡加粗数值并提亮边框；悬停/聚焦雷达顶点或点击热力图显示对应浮层；点击 `EXPORT` 提示 `Exported`、点击 `SHARE` 切 `Copied`。
- `prefers-reduced-motion: reduce`：禁用条形展开过渡与热力图淡入动画。
- URL 参数：`?page=plans|release|billing`（默认 `release`）、`?hotspot=<idx>`（激活指定热点浮层与白点）、`?static=1`（冻结入场动画直出终态）、`?theme=dark|light`。
- 封面截图配置：`1280×800` 视口（`1×` DPR → `1280×800`）+ `?page=release&static=1`。

English summary: a centered `520px`-wide dark weekly visitors report card (`Inter` 400/500/600, `#111111` card on `#1c1c1c` stage, `#262626` borders, `16px` radius, `padding: 18px 16px 14px`; default dark under both light/dark OS schemes with explicit `?theme=light` opt-in). Sections from top to bottom: header (`Last 7 days · 14–20 Oct · northbeam.io` / `WEEK 42`), two `20px` visitor rows with `2×18px` blue (`#4ea8e6`) and coral (`#e2543f`) accent bars (`This week 52,840 visitors`, `Last week 44,120 visitors`, annotated `tabular-nums`), 4 colored event annotations (`Release notes Tue`, `Digest email Thu`, `Plan update Fri`, `Payment spike Sat, 2h`), 4 dual-bar KPI tiles (`Bounce rate`, `Avg. session`, `Conversion`, `Page views`), and an inset `#191919` panel holding a 2-col `#141414` chart row (left: 5-axis SVG radar `Organic/Direct/Social/Partner/Email`; right: interactive `CLICK MAP · /NOTES/RELEASE` wireframe SVG with glowing `#e8c14a → #3cc6b4` screen-blended radial hotspots and hover/keyboard tooltip), a dashed divider, and 3 clickable Top Pages cards (`/plans`, active `/notes/release`, `/billing`) that swap the click map live. Footer displays `DATA: FIRST-PARTY · ZERO-TRACKER · LIVE` with `EXPORT` and solid `SHARE` buttons. Container queries collapse cleanly at `≤500px`/`≤380px` for zero overflow on `390×844`; captured at `1280×800` with `?page=release&static=1`.
