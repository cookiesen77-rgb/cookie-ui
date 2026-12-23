# Prompt

> 技法参考 Cue 组件 ShopMenu Header With Cart（https://www.cuedesign.space/?c=cue411），本文按公开预览实测数值重写，代码、品牌、作品标题、工作室文案与全部版画内联 SVG 均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：带滑动胶囊导航与下拉购物车的极简版画商店顶栏（`Loom — ShopMenu Header With Cart`）。全屏铺展在 `#ffffff` 白底（深色 `#0b0b0b`），正文基准 `17px / 19.55px (1.15)`、`letter-spacing: -0.012em`（约 `-0.204px`），所有主要缓动统一采用 `cubic-bezier(0.165, 0.84, 0.44, 1)`：

1. **顶部双胶囊栏 `.sm-top`（`padding: 20px 42px 0; height: 62px; display: flex; align-items: flex-start; justify-content: space-between; position: relative; z-index: 30`；窄屏 `<= 640px` 为 `padding: 20px 16px 0`）**：
   - **左胶囊导航 `<nav class="sm-side sm-left">`**：
     - 胶囊条 `.sm-bar`：`height: 42px; padding: 5px; border-radius: 21px; background: var(--sm-card); display: flex; align-items: center; position: relative`。
     - 内部滑动高亮底 `.sm-pill-hl`：`position: absolute; top: 5px; left: 0; height: 32px; border-radius: 16px; background: var(--sm-picked); opacity: 0`；任一菜单打开时滑到对应按钮下并显影（`transition: transform 0.5s cubic-bezier(0.165,0.84,0.44,1), width 0.5s cubic-bezier(0.165,0.84,0.44,1), opacity 0.25s ease`）。
     - 4 枚按钮（`height: 32px; padding: 0 17px; border-radius: 16px; color: var(--sm-muted); transition: color 0.25s ease`，激活项 `color: var(--sm-fg)`）：`Loom`、`Shop`、`Series`、`Studio`。点击 `Loom` 关闭下拉并重置筛选。
   - **居中标语 `.sm-say`**：`position: absolute; left: 50%; transform: translateX(-50%); top: 20px; height: 42px; display: flex; align-items: center; color: var(--sm-muted); font-size: 17px; transition: opacity 0.3s ease` — 文案 `Art prints, pressed to order.`。任一菜单或购物车打开时淡出 `opacity: 0`；`<= 960px` 移至 `top: 66px; font-size: 15px`。
   - **右购物车胶囊 `<section class="sm-side sm-right">`**：
     - 同规格 `.sm-bar`（含独立滑动高亮底）：左 `<label class="sm-zip">` 内嵌 `54px` 宽邮编输入框（默认 `94107`，`maxlength="5"`, `aria-label="Delivery ZIP code"`，`padding: 0 17px`，字体 `17px`，`color: var(--sm-muted)`，聚焦变 `var(--sm-fg)`）+ 右 `Cart (3)` 按钮（`height: 32px; padding: 0 17px; border-radius: 16px`, `aria-expanded`）。
     - **`<= 640px`（含 `390×844`）**：默认收起邮编输入框（`width: 0; padding: 0; opacity: 0`），仅当购物车打开时左导航胶囊淡出脱离流（`position: absolute; left: 16px; top: 20px; opacity: 0; pointer-events: none`）、右胶囊靠右（`margin-left: auto`）展开显示 `94107 | Cart (3)`，确保完整落在视口内零裁切。

2. **主展示 Bento 三卡 `<main class="sm-shop">`（`padding: 18px 42px 42px; flex: 1; display: grid; grid-template-columns: 1.6fr 1fr; grid-template-rows: 1fr 1fr; gap: 13px`）**：
   - 任一菜单或购物车打开时，铺设透明点击遮罩 `.sm-veil`（`z-index: 20`），同时 `.sm-shop` 柔化缩退：`opacity: 0.55; transform: scale(0.985)`（`transition: opacity 0.45s cubic-bezier(0.165,0.84,0.44,1), transform 0.55s cubic-bezier(0.165,0.84,0.44,1)`）。
   - 3 张圆角卡片 `.sm-box`（`border-radius: 22px; background: var(--sm-box); position: relative; overflow: hidden; display: grid; place-items: center`；第 1 卡跨两行 `grid-row: 1 / 3`）：
     1. **`Cedar Vase`**（`$75`，左大卡）：居中白边装裱画框内联 SVG（米白纸底 `#eae6de`、暖陶花瓶 `#c47d5b` 置于淡灰石台、三片鼠尾草绿椭叶与右上淡杏色圆日）。
     2. **`Salt Marsh Morning`**（`$95`，右上卡）：淡青灰海湾、木栈亭与暖杏落日原创内联 SVG。
     3. **`Lantern on the Ridge`**（`$80`，右下卡）：双叠暖陶与灰绿山脊配远景灯塔原创内联 SVG。
   - 每张卡底部浮条 `.sm-meta`（默认 `opacity: 0; transform: translateY(8px)`，悬停或 `:focus-within` 滑出，触屏常显）：左作品名与灰价，右 `Add to Cart` 胶囊钮（`height: 36px; padding: 0 16px; border-radius: 19px; background: var(--sm-picked); color: var(--sm-fg)`），点击递增对应商品数量并附轻量飞向 `Cart` 的过渡指示。
   - `<= 640px`：`padding: 46px 16px 40px; grid-template-columns: 1fr 1fr; grid-template-rows: 1.6fr 1fr`，第 1 卡跨两列 `grid-column: 1 / -1`。

3. **四个下拉面板（绝对定位在顶栏下 `top: 55px`；打开 `opacity 0.28s, transform 0.36s cubic-bezier(0.165,0.84,0.44,1)`，收起 `translateY(-8px); opacity: 0; visibility: hidden; pointer-events: none`）**：
   - **`Shop` 下拉（左对齐 `Shop` 钮，宽 `282px`，两张垂直堆叠 `144.5px` 高卡片 `gap: 13px; border-radius: 22px; padding: 16px 16px 9px`）**：
     - 上卡 `By Mood`（默认激活底 `var(--sm-picked)`）：`11.5px` 小标 + `Calm` / `Warm` / `Still`（各 `32px` 高）+ 右侧 `100×121px`（`border-radius: 13px`）预览 SVG。
     - 下卡 `By Format`（默认 `var(--sm-card)`）：`11.5px` 小标 + `Framed print` / `Poster` / `Canvas`；悬停或聚焦切换激活卡片底色（`0.3s`），点击筛选项更新展示组合。
   - **`Series` 下拉（左对齐 `Series` 钮，宽 `460px; height: 262px; border-radius: 22px; padding: 11px 11px 11px 16px; background: var(--sm-card)`）**：
     - 左列 5 枚 `25px / 28.75px`（`letter-spacing: -0.625px`）按钮：`Red canyon`、`By the harbor`、`Meadows`、`Cobalt horizon`、`Stone study`；
     - 右侧 `180×240px`（`border-radius: 13px`）画框，切换时作品从 `scale(1.06); opacity: 0` 交叉过渡到 `scale(1); opacity: 1`（`opacity 0.4s, transform 0.8s cubic-bezier(0.165,0.84,0.44,1)`）。
   - **`Studio` 下拉（左对齐 `Studio` 钮，宽 `430px; height: 184px; border-radius: 22px; padding: 10px 16px; background: var(--sm-card)`）**：
     - 左列（`110px`）4 枚 `36px` 按钮：`How we print`、`Paper`、`Shipping`、`Returns`；
     - 右列上 `160×84px` 极简细线几何内联 SVG（如 5 个横向重叠圆环，`stroke="currentColor" stroke-width="1.1"`）+ 下 `21px / 26px`（`letter-spacing: -0.42px`）说明文案（默认 `Archival ink on cotton rag, one sheet at a time.`）。
   - **`Cart` 下拉（右对齐 `right: 0`，宽 `383px`，移动端 `width: calc(100vw - 32px)`，`display: flex; flex-direction: column; gap: 13px`）**：
     - 3 件初始商品，每件包在 `.sm-fold` 折叠容器中（减至 0 时 `grid-template-rows: 1fr → 0fr` `0.45s cubic-bezier(0.165,0.84,0.44,1)` 平滑移除），内卡 `height: 143px`（移动端 `132px`）、`border-radius: 22px; padding: 16px; background: var(--sm-card); position: relative`：
       1. `Framed print` / **`Sunlit Arch`** / `$60.00` — 右 `100×121px`（`border-radius: 13px`）暖陶色与浅砂拼底、深靛蓝拱门与素白圆窗极简建筑版画 SVG
       2. `Poster` / **`Cobalt Horizon`** / `$45.00` — 浅灰装裱框内深蓝夜空、素月、暖赭地平线与双层叠蓝山脊版画 SVG
       3. `Poster` / **`Tide Study`** / `$45.00` — 米白底三枚错落卵石（深苔绿、灰绿、暖陶红）坐于暖赭横纹石台版画 SVG
     - 悬停或 `:focus-within` 卡面时，价格右侧显现 `−` `1` `+` 步进器（`28×28` 圆形按钮）。
     - **合计展开卡 `.sm-sum`**（点击 `View Total` 展开，`border-radius: 22px; background: var(--sm-card); padding: 13px 16px`）：3 行 `<dl>`（左 `var(--sm-muted)` 右 `var(--sm-fg)` `tabular-nums`）：`Prints` `$150.00`、`Delivery to 94107` `$6.00`（随邮编首位实时重算：`9`→`$6.00`、`1`→`$8.00`、其余→`$7.00`）、`Total` `$156.00`。
     - **底操作组 `.sm-acts`（`gap: 13px`）**：未展合计时 `Quick Checkout`（`height: 38px; padding: 0 16px; border-radius: 19px; background: var(--sm-fg); color: var(--sm-fg-inv)`）与 `View Total`（`background: var(--sm-picked); color: var(--sm-fg)`）垂直堆叠；**展开合计后变为横向并排：`Quick Checkout` 与 `Hide Total`**。点击 `Quick Checkout` 展示内联 `Order placed · #LM-4812` 回执与 `Keep browsing` 重置钮。

4. **右下角主题切换钮 `.sm-theme-btn`**：`position: fixed; right: 12px; bottom: 6px; padding: 8px; font-size: 13px; color: var(--sm-muted); z-index: 35`，浅色显 `Dark`，深色显 `Light`。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect` + `display=swap`）：`Inter:wght@400;500`。
- `--sm-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名前缀 `.sm-*`、变量前缀 `--sm-*`；严禁 `--ink*`/`--toast*`；对含逗号/冒号的非等宽 `tabular-nums` 规则附加 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- **浅色（默认）**：`--sm-page: #ffffff`、`--sm-box: #f7f7f7`、`--sm-card: #f0f0f0`、`--sm-picked: #d9d9d9`、`--sm-hover: #cfcfcf`、`--sm-fg: #2b2b2b`、`--sm-fg-inv: #ffffff`、`--sm-muted: #6b6b73`（或 `#6b6b6b`）。
- **深色（`html[data-theme="dark"]` 或 `@media (prefers-color-scheme: dark)` 且非 `data-theme="light"`）**：`--sm-page: #0b0b0b`、`--sm-box: #131313`、`--sm-card: #1a1a1a`、`--sm-picked: #303030`、`--sm-hover: #3c3c3c`、`--sm-fg: #f1f1f1`、`--sm-fg-inv: #0b0b0b`、`--sm-muted: #9b9b9b`。
- 仅通过 `?theme=light|dark` 与 `matchMedia('(prefers-color-scheme: dark)')` `change` 事件控制双主题（严禁 `?scheme=`）。

## 响应式、URL 参数与无障碍

- **URL 参数**：`?menu=shop|series|studio|cart`、`?total=1`、`?theme=light|dark`、`?static=1`（关闭过渡立即定格）。
- **封面截图**：`1280×800`（`@1x`）搭配 `?menu=cart&total=1&theme=light&static=1`（展示左导航胶囊、柔和退后的 `Cedar Vase` 装裱大卡，以及右侧展开的 3 件版画购物车 + 费用合计 + 横排 `Quick Checkout` / `Hide Total`）。
- **4/4 视口零横向溢出**（`1440×900` / `1280×800` / `800×600` / `390×844`），`Escape` 关浮层归还焦点，`prefers-reduced-motion: reduce` 禁用位移动效，静止态与 `?static=1` 严格 `0` 空转 `rAF`。

English summary: A zero-dependency single-file HTML ShopMenu Header With Cart (`Inter` 400/500 via Google Fonts, `.sm-*` / `--sm-*`, light `#ffffff`/`#f7f7f7`/`#f0f0f0`/`#d9d9d9`/`#2b2b2b` and dark `#0b0b0b`/`#131313`/`#1a1a1a`/`#303030`/`#f1f1f1` themes, all motion on `cubic-bezier(0.165, 0.84, 0.44, 1)`). A `62px` top header houses a left `42px` pill bar (`Loom`, `Shop`, `Series`, `Studio`) with sliding `32px` highlight pill, centered tagline (`Art prints, pressed to order.`), and right pill bar (`94107` ZIP input + `Cart (3)`), plus a bottom-right `Dark`/`Light` toggle. Below sits a 3-card Bento showcase (`1.6fr 1fr`, `gap: 13px`, `border-radius: 22px`) displaying original framed studio print inline SVGs (`Cedar Vase`, `Salt Marsh Morning`, `Lantern on the Ridge`) that softly dim (`opacity: 0.55; scale(0.985)`) when any dropdown opens. Four floating menus (`Shop` two-card `By Mood`/`By Format`, `Series` 5-item `25px` list + `180×240` crossfading preview, `Studio` 4-topic line-art card, and `383px` right-aligned `Cart` with 3 original geometric studio prints `Sunlit Arch` `$60.00`, `Cobalt Horizon` `$45.00`, `Tide Study` `$45.00`, hover qty stepper, grid-row fold removal, expandable `Prints`/`Delivery to <zip>`/`Total` summary card, and stacked-to-horizontal `Quick Checkout` + `Hide Total` pills). Captured at `1280×800` (`@1x`) with `?menu=cart&total=1&theme=light&static=1`.
