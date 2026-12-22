# Prompt

> 技法参考 Cue 组件 Sliding Invoice Billing Dashboard（https://www.cuedesign.space/?c=cue409），本文按公开预览实测数值重写，代码、品牌（Alderwood Tea）、商品与客户数据、内联 SVG 图标全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带嵌套双层滑出抽屉（右侧主详情抽屉 + 左侧底锚伴随支付卡片）的批发茶饮账单后台 **Sliding Invoice Billing Dashboard**（品牌 `Alderwood Tea`）。浅色默认（`#f3f3f1` 舞台、`#ffffff` 卡片），完整支持深色主题（`#0c0c0e` 舞台、`#131315` 主壳、`#1a1a1d` 抽屉）：
1. **外舞台与圆角主壳**：
   - `.ivd-stage`：`min-height: 100vh; background: var(--ivd-stage); padding: 20px; display: flex; align-items: center; justify-content: center; font-family: var(--ivd-font); font-size: 14px; line-height: 19.6px; letter-spacing: -0.084px;`
   - `.ivd-shell`：`width: 100%; max-width: 1180px; height: 760px; max-height: calc(100vh - 40px); background: var(--ivd-surface); border-radius: 20px; position: relative; overflow: hidden; display: flex; flex-direction: column;`（`1280×800` 下居中于 `(50, 20)`，`1440×900` 居中于 `(130, 70)`）。
2. **顶栏与滑动下划线标签页（总高 `101px`，`padding: 0 24px`，底边 `1px solid var(--ivd-line)`）**：
   - 顶行（高 `58px`，3 列 `1fr 300px 1fr`）：左 `22×22` 圆形叶脉切口品牌 SVG + **`Alderwood Tea`**（`15px 600`，`letter-spacing: -0.24px`）；中 `300×34px` 搜索框（`border-radius: 10px; border: 1px solid var(--ivd-border)`，占位 `Search invoices`）；右 `Dark`/`Light` 文本切换钮 + 蓝色圆胶囊 **`New Invoice`**（`height: 34px; padding: 0 15px; border-radius: 980px; background: var(--ivd-accent); color: #fff; font-weight: 500`）。
   - 标签栏（高 `42px; gap: 22px`）：`Invoices`（激活 `500`）、`Catalog`、`Clients`（各配 `16×16` 内联 SVG），底部 `2px` 高滑轨指示线以 `0.35s cubic-bezier(0.2, 0.9, 0.25, 1)` 追踪当前标签。
3. **主区（`padding: 0 24px`，`flex: 1; overflow: hidden`）**：
   - 标题行（`padding: 20px 0 16px; gap: 12px; align-items: baseline`）：`<h1>` `Invoices`（`26px 500`）+ 副标题 `$3,468.00 to collect, $1,984.00 of it past due`（`14px var(--ivd-muted)`）。
   - 工具条（`padding-bottom: 14px; gap: 8px`）：左 `Last 30 days ⌄` 日期筛选钮（带日历图标）+ `All invoices 29 ⌄` 状态筛选钮（下拉含 `All invoices / Draft / Unpaid / Past due / Paid` 与实时计数），右 `Export` 按钮（均高 `32px; border-radius: 9px; border: 1px solid var(--ivd-border); padding: 0 12px; font-weight: 500`）。
   - **账单表**：表头高 `36px; border-radius: 9px; background: var(--ivd-thead-bg); padding: 0 12px; font-size: 13px; color: var(--ivd-muted)`，7 列网格 `120px 190px 1fr 1.25fr 100px 100px 16px`（`gap: 14px`）：`Amount ↕`、`Invoice`、`Client`、`Items`、`Due ↕`、`Created ↕`、`>`。每行高 `42px`、底边 `1px solid var(--ivd-row-line)`，金额 `font-weight: 500` 开启 `tabular-nums`（规则体必须注 `/* tnum-checked: Inter tabular-nums comma verified */`）；首屏 11 行（第 11 行叠加底缘渐隐与蓝色 `Load More ⌄`）：
     1. `$296.00` | `INV-2048` `Unpaid` | `Linden Bistro` | `8 × Sencha Reserve, 4 × Almond Milk` | `28 May` | `14 May`
     2. `$213.00` | `INV-2047` `Draft` | `Vesper Lounge` | `4 × Roasted Hojicha, 5 × Almond Milk` | `–` | `13 May`
     3. `$261.00` | `INV-2046` `Paid` | `Kestrel Studio` | `5 × Almond Milk, 6 × Roasted Hojicha` | `26 May` | `12 May`
     4. `$507.00` | `INV-2045` `Paid` | `Saffron Bakery` | `10 × Jasmine Pearls, 7 × Sencha Reserve` | `25 May` | `11 May`
     5. `$134.00` | `INV-2044` `Paid` | `Wren Bookshop` | `5 × Brew Filters, 3 × Roasted Hojicha` | `24 May` | `10 May`
     6. `$240.00` | `INV-2043` `Unpaid` | `Kestrel Studio` | `6 × Roasted Hojicha, 3 × Bergamot Earl` | `23 May` | `9 May`
     7. `$342.00` | `INV-2042` `Unpaid` | `Wren Bookshop` | `7 × Sencha Reserve, 5 × Almond Milk, 5 × Brew Filters` | `22 May` | `8 May`
     8. `$418.00` | `INV-2041` `Paid` | `Wren Bookshop` | `6 × Sencha Reserve, 8 × Jasmine Pearls` | `21 May` | `7 May`
     9. `$232.00` | `INV-2040` `Paid` | `Harbor Kitchen` | `4 × Sencha Reserve, 5 × Roasted Hojicha` | `20 May` | `6 May`
     10. `$42.00` | `INV-2039` `Unpaid` | `Oak Street Deli` | `3 × Brew Filters` | `19 May` | `5 May`
     11. `$174.00` | `INV-2038` `Unpaid` | `Oak Street Deli` | `5 × Brew Filters, 4 × Bergamot Earl` | `18 May` | `4 May`
   - 状态徽章（高 `22px; padding: 0 8px; border-radius: 7px; font-size: 12.5px; font-weight: 500`）：`Unpaid`（浅 `#fdf3cf/#855c00`、深 `#3a2e10/#eac467`）、`Draft`（浅 `#ededf1/#5c5f69`、深 `#2a2a2f/#b4b4bd`）、`Paid`（浅 `#daf5e3/#0b6b45`、深 `#143425/#6fd8a2`）、`Past due`（浅 `#fde3e1/#b3261e`、深 `#401a1c/#f28b82`）。
   - `Catalog` 标签含 6 款茶饮/辅料及实时库存 `−/+` 步进器；`Clients` 标签含 10 家客户，点击行跳转回 `Invoices` 并自动筛选该客户。
4. **壳内双层嵌套滑出抽屉（`0.55s cubic-bezier(0.2, 0.9, 0.25, 1)`）**：
   - **暗色遮罩 `.ivd-scrim`**：铺满 `.ivd-shell`（`rgba(24, 24, 30, 0.36)` / 深色 `rgba(0, 0, 0, 0.56)`，`opacity 0.4s`）。
   - **右侧主抽屉 `.ivd-drawer`**：`position: absolute; top: 8px; right: 8px; bottom: 8px; width: 412px; border-radius: 14px; background: var(--ivd-elevated)`（`1280×800` 下位于 `(810, 28, 412×744)`）。打开 `INV-2048` 时从上至下排布：
     - 顶栏（高 `56px; padding: 0 20px; border-bottom: 1px solid var(--ivd-line)`）：左 `INV-2048`（`500`），右 `↑`（上一张禁用淡色）、`↓`（下一张）、`×`（关闭）图标钮；
     - 金额行（`padding: 20px 20px 0`）：`$296.00`（`30px 500`, `letter-spacing: -0.03em`）紧跟 `Unpaid` 徽章；
     - 4 行元数据：`Client` `Linden Bistro`、`Email` `claire@lindenbistro.example`、`Created` `14 May`、`Due` `28 May`；
     - 圆角明细卡（`border: 1px solid var(--ivd-line); border-radius: 12px`）：`Sencha Reserve`（`8 × $25.00, 1 kg` | `$200.00`）与 `Almond Milk`（`4 × $21.00, case of 6` | `$84.00`）；
     - 汇总 3 行：`Subtotal $284.00`、`Delivery $12.00`、加粗 `Total $296.00`；
     - `Private note` 标签 + 圆角输入框（`Add a note...`）；
     - 底区（`border-top: 1px solid var(--ivd-line)`）：`Record payment` 标题 + 圆角 3 行按钮组 `Cash`、`Card`、`Email Payment Link`（左侧图标，右侧默认指向左的 `<` 尖角；当前展开的 `Cash` 行呈浅灰激活底且尖角翻向右 `>`）。
   - **左侧底锚伴随卡片 `.ivd-sub`**：紧贴主抽屉左侧 `8px`（`position: absolute; right: 428px; bottom: 8px; width: 348px; border-radius: 14px; background: var(--ivd-elevated)`，`1280×800` 下位于 `(454, 393, 348×379)`），展开 `Cash` 面板含：
     - 顶栏（高 `52px; border-bottom: 1px solid var(--ivd-line)`）：左 `Cash`（`500`），右 `>` 收回按钮；
     - 主体（`padding: 18px 20px 20px`）：`To collect` 弱化标签 + `$296.00`（`28px 500`）+ `Cash received` 标签 + 输入框（占位 `0.00`）+ 4 枚等宽快捷金额胶囊钮（`Exact`、`$300`、`$400`、`$500`）+ `Change to give` / `$0.00`（加粗右对齐）+ 底部全宽胶囊主钮 `Record $296.00`（未填足金额时浅蓝禁用态 `var(--ivd-accent-disabled)`，点 `Exact` 或填足后变实蓝可点并将账单标为 `Paid`）。
     - 另支持 `Card`（读卡器单选）、`Email Payment Link` 与 `New Invoice` + 左侧 `Client` 选择伴随卡。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- `--ivd-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名用 `.ivd-` 前缀、变量用 `--ivd-*` 前缀（禁 `bl-`、`--ink*`、`--toast*`）；所有开 `tabular-nums` 的非等宽规则加 `/* tnum-checked: Inter tabular-nums comma verified */`。
- **浅色主题（默认及 `html[data-theme="light"]`）**：`--ivd-stage: #f3f3f1`、`--ivd-surface: #ffffff`、`--ivd-elevated: #ffffff`、`--ivd-thead-bg: #f5f5f7`、`--ivd-fg: #1b1b1f`、`--ivd-muted: #6b6b73`、`--ivd-border: #dedee4`、`--ivd-line: #ececf0`、`--ivd-row-line: #ebebef`、`--ivd-accent: #0071e3`、`--ivd-accent-disabled: #a7d1fb`、`--ivd-scrim: rgba(24, 24, 30, 0.36)`。
- **深色主题（`html[data-theme="dark"]` 及系统深色偏好）**：`--ivd-stage: #0c0c0e`、`--ivd-surface: #131315`、`--ivd-elevated: #1a1a1d`、`--ivd-thead-bg: #1c1c20`、`--ivd-fg: #f3f3f5`、`--ivd-muted: #a0a0a8`、`--ivd-border: #34343a`、`--ivd-line: #242428`、`--ivd-row-line: #232327`、`--ivd-accent: #0a84ff`、`--ivd-accent-disabled: rgba(10, 132, 255, 0.35)`、`--ivd-scrim: rgba(0, 0, 0, 0.56)`。

## 响应式、URL 参数与无障碍

- `<= 820px` 伴随卡叠浮于主抽屉之上防挤压；`<= 640px`（`390×844`）顶栏折两行、Export 缩为纯图标钮、表格切 3 列 `84px 1fr 66px`（`Amount`、`Invoice+Status`、`Created`），全视口零横向溢出。
- URL 参数：仅读 `?theme=light|dark`（禁 `?scheme=`）+ `matchMedia change`；支持 `?tab=invoices|catalog|clients`、`?invoice=INV-2048`、`?panel=cash|card|link`、`?new=1`、`?static=1`。
- 封面截图：`1280×800`（`@1x`）搭配 `?invoice=INV-2048&panel=cash&theme=light&static=1`（浅色模式）。
- 键盘与性能：`Escape` 逐层关闭伴随卡与主抽屉，`ArrowUp`/`ArrowDown` 切换账单，完整 `:focus-visible`、`prefers-reduced-motion: reduce`，静止 0 空转 `rAF`。

English summary: a single-file HTML Sliding Invoice Billing Dashboard (`Inter` 400/500/600 via Google Fonts, `.ivd-*` / `--ivd-*`, light `#f3f3f1`/`#ffffff` and dark `#0c0c0e`/`#131315`/`#1a1a1d` themes) for wholesale brand `Alderwood Tea`. Inside a `1180×760` (`border-radius: 20px`) shell (`x=50, y=20` at `1280×800`), a `101px` header pairs the brand leaf mark, `300×34` search input (`Search invoices`), `Dark`/`Light` toggle, blue `New Invoice` pill, and 3 sliding-underline tabs (`Invoices`, `Catalog`, `Clients`). The `Invoices` view displays `$3,468.00 to collect, $1,984.00 of it past due`, filter dropdowns (`Last 30 days`, `All invoices 29`, `Export`), and a 7-column sortable table (`INV-2048`..`INV-2038`, status badges `Unpaid`/`Draft`/`Paid`/`Past due`, bottom fade + `Load More`). Clicking a row dims the shell with a scrim (`rgba(24,24,30,0.36)`) and slides in a `412×744` right drawer (`x=810, y=28`, `0.55s cubic-bezier(0.2,0.9,0.25,1)`) showing `INV-2048`, `$296.00 Unpaid`, `Linden Bistro` (`claire@lindenbistro.example`), line items (`Sencha Reserve` `$200.00`, `Almond Milk` `$84.00`, `Subtotal $284.00`, `Delivery $12.00`, `Total $296.00`), `Private note`, and `Record payment` (`Cash`, `Card`, `Email Payment Link`). Clicking `Cash` slides a `348×379` bottom-anchored companion card `8px` to the left (`x=454, y=393`) with `To collect $296.00`, `Cash received` input, `Exact/$300/$400/$500` presets, `Change to give $0.00`, and `Record $296.00`. Captured at `1280×800` (`@1x`) with `?invoice=INV-2048&panel=cash&theme=light&static=1`.
