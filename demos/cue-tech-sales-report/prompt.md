# Prompt

> 技法参考 Cue 组件 Streaming Sales Report（https://www.cuedesign.space/?c=cue318），本文按公开预览实测数值重写，代码、数据与参数化 SVG 河流图全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带流式 AI 洞察条、纵向里程表数字与三带对称河流图的营收趋势报告卡（`Revenue Report`）。深色默认卡片（`max-width: 1040px`、`border-radius: 18px`、`#050506` 铺于 `#5c5c5e` 舞台，同时完整支持浅色主题 `#ffffff` / `#e8e8ec`）自上而下分为四区：
1. **顶栏与流式 AI 洞察区**：左 `Revenue Report`（`22px 500`），右 `34×34px` 翠绿 4 角星洞察按钮（悬停旋转 `45deg`，激活翻为实心 `#3ef08a` 底深绿星）；激活后平滑展高 `0.35s` 显示翡翠绿 `6px` 圆点与逐词流式 AI 营收洞察（全区域或当前聚焦区域动态切换）。
2. **三列可点击 KPI 周期按钮**：`Weekly`（`$3,840` `↑ 21.4%`、`Compared to $3,162 last week`）、`Monthly`（`$16,420` `↑ 11.8%`、`Compared to $14,686 last month`）、`Yearly`（`$178,500` `↑ 25.6%`、`Compared to $142,120 last year`），金额采用 `30px` 纵向 0–9 边缘渐隐里程表滚轮；点击任意 KPI 锁定聚焦该时间周期（高亮对应悬浮胶囊绿环与底部表格对应列数字）。
3. **中央三带双侧对称 SVG 河流图与 6 枚悬浮读数胶囊**：`1040×300px` 画布中以 `y = 150` 上下对称铺展 3 条平滑 S 曲线阶梯渐变流带（中心青绿 `EMEA`、中层钴蓝 `Americas`、外层紫罗兰 `APAC`，带左尖端柔和过渡与右端 `85%→100%` 荧光渐隐），在 `24%`、`51%`、`78%` 三处平台架设垂直探测线与上下各 3 枚里程表读数胶囊（上金额 + `revenue`/区域名，下订单数 + `orders`）。点击任意流带或底部区域行时，其余流带淡至 `0.2`，6 枚胶囊里程表同步滚动至该区域数值。
4. **底部区域明细表**：`REGION | WEEKLY | MONTHLY | YEARLY` 4 列网格（`1.6fr 1fr 1fr 1fr`），3 行（`EMEA`、`Americas`、`APAC`，各带 `8×8px` 圆角色块与右对齐里程表金额），支持点击筛选与悬停高亮。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Geist:wght@400;500;600` 与 `Geist+Mono:wght@400;500`。
- 字体栈（禁止非允许回退名）：
  - `--srp-font: 'Geist', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--srp-mono: 'Geist Mono', ui-monospace, Menlo, Monaco, Consolas, monospace;`
- 全部类名用 `.srp-` 前缀、变量用 `--srp-*` 前缀；全部里程表与数字使用 `--srp-mono` 配合 `font-variant-numeric: tabular-nums`。
- **深色主题（`@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`，或 `html[data-theme="dark"]`）**：
  - `--srp-stage: #5c5c5e`、`--srp-card: #050506`、`--srp-card-shadow: none`、`--srp-text: #f4f4f5`、`--srp-num: #fafafa`、`--srp-muted: #8b8b92`、`--srp-dim: #6f6f76`、`--srp-sub-strong: #a1a1a8`、`--srp-thead: #55555c`、`--srp-row-fg: #8f8f96`、`--srp-row-num: #d4d4d8`、`--srp-line: #18181b`、`--srp-row-hover: #0c0c0f`、`--srp-stat-hover: #0d0d0f`、`--srp-stat-on: #111114`、`--srp-pill-bg: #0b0b0d`、`--srp-pill-ring: #1c1c20`、`--srp-pill-hi-ring: rgba(62, 240, 138, 0.45)`、`--srp-spark-bg: #111c16`、`--srp-spark-hover: #16261d`、`--srp-spark-fg: #3ef08a`、`--srp-spark-on-bg: #3ef08a`、`--srp-spark-on-fg: #052012`、`--srp-insight-fg: #a8b4ae`、`--srp-gain-fg: #3ef08a`、`--srp-gain-bg: rgba(62, 240, 138, 0.1)`、`--srp-mark: #050506`。
- **浅色主题（默认浅色系统及 `html[data-theme="light"]`）**：
  - `--srp-stage: #e8e8ec`、`--srp-card: #ffffff`、`--srp-card-shadow: 0 20px 48px rgba(15, 23, 42, 0.08), inset 0 0 0 1px rgba(17, 17, 20, 0.08)`、`--srp-text: #141418`、`--srp-num: #0d0d10`、`--srp-muted: #64646d`、`--srp-dim: #787882`、`--srp-sub-strong: #45454e`、`--srp-thead: #7a7a85`、`--srp-row-fg: #5c5c66`、`--srp-row-num: #27272e`、`--srp-line: rgba(17, 17, 20, 0.08)`、`--srp-row-hover: #f4f4f7`、`--srp-stat-hover: #f6f6f9`、`--srp-stat-on: #ededf2`、`--srp-pill-bg: #ffffff`、`--srp-pill-ring: rgba(17, 17, 20, 0.14)`、`--srp-pill-hi-ring: rgba(18, 138, 73, 0.55)`、`--srp-spark-bg: #e7f8ee`、`--srp-spark-fg: #128a49`、`--srp-spark-on-bg: #128a49`、`--srp-spark-on-fg: #ffffff`、`--srp-insight-fg: #3b4b42`、`--srp-gain-fg: #128a49`、`--srp-gain-bg: rgba(18, 138, 73, 0.1)`、`--srp-mark: rgba(17, 17, 20, 0.55)`。

## 精确布局、几何、河流公式与数据（`1280×800` 封面、`1440×900` 与 `390×844` 零溢出）

- **舞台** `.srp-stage`：`width: 100%; min-height: 100vh; min-height: 100svh; background: var(--srp-stage); display: flex; align-items: center; justify-content: center; padding: 28px 16px; font-family: var(--srp-font); color: var(--srp-text);`
- **主卡片** `.srp-card`：`width: 100%; max-width: 1040px; margin: 0 auto; background: var(--srp-card); border-radius: 18px; box-shadow: var(--srp-card-shadow); overflow: hidden; position: relative;`（1440×900 无洞察态高 `665.5px`，展开洞察态高约 `702px`）。
- **上半内距** `.srp-pad`：`padding: 24px 28px 0;`
  - 顶栏 `.srp-head`：左 `Revenue Report`（`22px/1.2; font-weight: 500; letter-spacing: -0.03em`），右 `34×34px` `.srp-spark` 圆钮内嵌 `17×17` 4 角菱星 SVG（`viewBox="0 0 16 16"`, `d="M8 1.2c.4 3.4 1.6 4.8 5 5.6-3.4.8-4.6 2.2-5 5.6-.4-3.4-1.6-4.8-5-5.6 3.4-.8 4.6-2.2 5-5.6z"`）。
  - 洞察条 `.srp-insight`：`<p>` `padding-top: 14px; min-height: 36px; font-size: 14.5px; color: var(--srp-insight-fg); display: flex; gap: 10px; align-items: center;`，左 `6×6px` 绿点 + 默认洞察文案：`APAC is accelerating fastest this month at +28%. EMEA contributes 40% of annual revenue.`（聚焦 `EMEA` / `Americas` / `APAC` 时分别切对应洞察并逐词 `24ms` 流式输出）。
  - KPI 行 `.srp-stats`：`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 20px;`；每项 `.srp-stat` `padding: 10px 12px 12px; margin: -10px -12px 0; border-radius: 12px;`；标签 `13px 500 var(--srp-muted)`；数值行 `margin-top: 6px; gap: 9px`（里程表 `30px 500 letter-spacing: -0.05em` + 涨幅胶囊 `12px 500 padding: 3px 8px border-radius: 999px`）；对比副文 `margin-top: 6px; font-size: 12.5px var(--srp-dim)`（金额 `<b>` 用 `--srp-mono` 与 `var(--srp-sub-strong)`）。
- **河流图区** `.srp-flow`：`position: relative; height: 300px; margin-top: 14px;`
  - SVG `viewBox="0 0 1040 300"`, `preserveAspectRatio="none"`：
    - 水平采点 `x ∈ [0, 1040]`（步长 120 段），平滑阶梯半高函数（`smoothStep(e0, e1, x) = t*t*(3-2*t)`）：
      `hTotal(x) = 25.5 * Math.pow(smoothStep(0, 205, x), 0.78) + smoothStep(335, 470, x) * (56.7 - 25.5) + smoothStep(575, 718, x) * (108.0 - 56.7)`
    - 3 条对称带以中线 `cy = 150` 分配比例：
      - 带 0（`EMEA`，中心青绿）：`0 → 0.42 * hTotal`（单条中心闭环，水平线性渐变 `#12c9c2` 0%–70% → `#1df5a0` 100%，边线 `rgba(130,255,232,0.34)`）
      - 带 1（`Americas`，中层钴蓝）：上下对称 `0.42 → 0.77 * hTotal`（渐变 `#3b62e6` 0%–70% → `#4a6ff0` 100%，边线 `rgba(126,162,255,0.36)`）
      - 带 2（`APAC`，外层紫罗兰）：上下对称 `0.77 → 1.00 * hTotal`（渐变 `#4a2fb8` 0%–70% → `#5a2fae` 100%，边线 `rgba(148,118,255,0.38)`）
    - 外层 `<mask>` 用水平渐变淡化左右端：`0% opacity=0` → `4.5% opacity=1` → `85% opacity=1` → `100% opacity=0`。
    - 3 条垂直探测线 `.srp-mark`：`x = 249.6`（`24%`）、`530.4`（`51%`）、`811.2`（`78%`），`y1 = 33`, `y2 = 267`, `stroke: var(--srp-mark); stroke-width: 2; pointer-events: none;`。
  - **6 枚悬浮胶囊** `.srp-pill`：`left: 24% / 51% / 78%`，顶部营收胶囊 `top: 11%`、底部订单胶囊 `top: 89%`（`transform: translate(-50%, -50%)`）；`background: var(--srp-pill-bg); border-radius: 12px; padding: 7px 12px 6px; box-shadow: inset 0 0 0 1px var(--srp-pill-ring);`；上行里程表 `14px 500`，下行 `<small>` `10px 500 var(--srp-dim); margin-top: 2px`。
- **里程表数字** `.srp-odo`：`display: inline-flex; align-items: flex-end; height: 1.15em; line-height: 1.15em; font-family: var(--srp-mono); font-variant-numeric: tabular-nums;`；每数字槽 `.srp-d` `height: 1.15em; overflow: hidden; mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);`；0–9 纵列 `.srp-col` `transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);`，按位错峰 `32ms`。
- **区域明细表** `.srp-table`：`padding: 6px 28px 16px;`；表头 `REGION | WEEKLY | MONTHLY | YEARLY`（`11.5px 500 var(--srp-thead) uppercase letter-spacing: 0.08em`）；3 行高 `46px`，`margin: 0 -14px; padding: 0 14px; border-radius: 10px; border-bottom: 1px solid var(--srp-line)`（末行无底线）；色块 `8×8px; border-radius: 3px` + 区域名 `14.5px` + 3 列右对齐里程表 `14.5px`：
  - `EMEA`（`#12c9c2`）：`$1,680`（21 orders） | `$6,840`（82 orders） | `$71,400`（865 orders）
  - `Americas`（`#3b62e6`）：`$1,340`（17 orders） | `$5,620`（69 orders） | `$63,900`（784 orders）
  - `APAC`（`#4a2fb8`）：`$820`（11 orders） | `$3,960`（47 orders） | `$43,200`（519 orders）
  - 合计：`$3,840`（49 orders） | `$16,420`（198 orders） | `$178,500`（2,168 orders）
- **窄屏响应式（`<= 760px`）**：舞台 `padding: 18px 12px`、上半 `padding: 20px 18px 0`、KPI 变单列 `gap: 8px`（数字 `26px`）、河流高 `190px`、浮标缩至 `11px` 且隐藏 `<small>`、表格 `padding: 6px 18px 14px`（行高 `42px`、隐藏色块、字号 `12.5px`），保证 `390×844` 零溢出。

## 交互、URL 参数与无障碍

- URL 参数：`?region=all|emea|americas|apac`、`?period=weekly|monthly|yearly`、`?insight=1`、`?theme=dark|light`、`?static=1`。
- 封面截图：`1280×800`（`@1x`）搭配 `?region=all&insight=1&theme=dark&static=1`。
- 键盘支持：Sparkle 钮、3 个 KPI 钮、3 条流带与 3 行区域均可 Tab 聚焦与 `Enter`/`Space` 切换，带 `:focus-visible`；`@media (prefers-reduced-motion: reduce)` 关闭滚轮过渡与流式计时器。

English summary: a single-file HTML Streaming Revenue Report card (`Geist` 400/500/600 + `Geist Mono` 400/500 via Google Fonts, `.srp-*` / `--srp-*`, dark `#5c5c5e`/`#050506` and light `#e8e8ec`/`#ffffff` themes). The `1040px`-wide card (`border-radius: 18px`) features a `Revenue Report` header with a `34px` green 4-point sparkle button that smoothly expands a word-by-word streaming AI insight line (`APAC is accelerating fastest this month at +28%. EMEA contributes 40% of annual revenue.`), 3 clickable KPI buttons (`Weekly` `$3,840 ↑ 21.4%`, `Monthly` `$16,420 ↑ 11.8%`, `Yearly` `$178,500 ↑ 25.6%`) using vertical 0–9 masked odometer reels (`1.15em` slots, `1.1s cubic-bezier(0.16,1,0.3,1)`), a `1040×300` symmetric 3-band stepped-sigmoid SVG streamgraph (`EMEA` teal `#12c9c2→#1df5a0`, `Americas` cobalt `#3b62e6→#4a6ff0`, `APAC` violet `#4a2fb8→#5a2fae`, right-edge fade mask `85%→100%`) with 3 vertical probe lines (`24%`, `51%`, `78%`) and 6 floating odometer callout pills (top revenue, bottom orders), plus a 3-row interactive regional table. Clicking a region focuses its band and rolls all 6 pills; clicking a KPI focuses that column and pill ring in emerald `#3ef08a`. Captured at `1280×800` (`@1x`) with `?region=all&insight=1&theme=dark&static=1`.
