# Prompt

> 技法参考 Cue 组件 Expandable Product Grid（https://www.cuedesign.space/?c=cue413），本文按公开预览实测数值重写，代码、品牌、商品名称、文案与全部工作室几何/版画内联 SVG 均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：带滑动过滤胶囊与原地展开交换布局的极简工作室商品 Bento 网格（`Quiet Forms — Expandable Product Grid`）。页面顶部写明中英双语 MIT 原创声明与 `https://www.cuedesign.space/?c=cue413` 参考注释。

1. **整体布局与顶栏（`1440×900` 与 `1280×800` 首屏一屏完整呈现）**：
   - 全页底色 `var(--epg-bg)`（浅 `#eeeef0` / 深 `#000000`），字色 `var(--epg-text)`（浅 `#1d1d1f` / 深 `#f5f5f7`），基准字体 `Inter 400 15px/20.25px`、`letter-spacing: -0.24px`。
   - 居中页芯 `.epg-page`：`width: min(1240px, calc(100% - 24px)); margin: 0 auto; padding: 16px 0 20px; display: flex; flex-direction: column; gap: 16px;`（`1440×900` 居中宽 `1240px`，`1280×800` 下 `1240×800`）。
   - **顶栏 `<header class="epg-head">`**（`height: 48px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px`；`<= 640px` 折成两行，品牌与右控件在顶行，分段胶囊在次行 `width: 100%` 均分三列）：
     - 左侧品牌：`Quiet Forms`（`Inter 500 19px/25.65px; letter-spacing: -0.57px`）。
     - 居中过滤分段胶囊 `.epg-tabs`（`role="tablist"`, `aria-label="Filter collection"`）：`height: 48px; padding: 5px; border-radius: 24px; background: var(--epg-surface)`（浅 `#ffffff` / 深 `#161617`），含底部绝对定位滑动高亮胶囊 `.epg-pill`（`height: 38px; border-radius: 19px; background: var(--epg-subtle)`，浅 `#f3f3f5` / 深 `#262628`，`transition: transform 0.5s cubic-bezier(0.32,0.72,0,1), width 0.5s cubic-bezier(0.32,0.72,0,1)`），内放 3 枚标签按钮（`height: 38px; padding: 0 20px; border-radius: 19px`）：`All`、`Objects`、`Editions`。
     - 右侧控件 `.epg-meta`（`justify-self: end; display: flex; align-items: center; gap: 16px; color: var(--epg-muted)`，`tabular-nums` 加 `/* tnum-checked: Inter tabular numerals verified without widened separators */`）：`Dark`（深色显 `Light`）主题切钮 + `Bag 0` 计数按钮（点击弹出轻量购物袋浮层，支持增减数量、清空与 `Escape` 关停并归还焦点）。

2. **5 卡绝对定位变形 Bento 网格 `<section class="epg-grid">`（`position: relative; width: 100%`）**：
   - 桌面网格高度动态计算 `H = Math.max(520, Math.min(800, window.innerHeight - 100))`（`1440×900` 精确 `800px`，`1280×800` 精确 `700px`，`800×600` 适配 `500px`），卡间 `gap = 8px`。
   - 每张卡 `<article class="epg-card">`：`position: absolute; top: 0; left: 0; background: var(--epg-surface); border-radius: 20px; box-shadow: 0 0 0 6px var(--epg-bg); overflow: hidden; transition: transform 0.75s cubic-bezier(0.32,0.72,0,1), width 0.75s cubic-bezier(0.32,0.72,0,1), height 0.75s cubic-bezier(0.32,0.72,0,1), opacity 0.35s ease, visibility 0.35s ease;`
   - **桌面 `All` 默认 5 卡排布**（`colW = (W - 16) / 3`, `rowH = (H - 8) / 2`；`1240×800` 下 `colW = 408`, `rowH = 396`）。5 张卡片内置同一系列的 120mm 中画幅超现实静物摄影（圆角画板裁切，统一斜射午后日光与哑光矿物灰泥背景，无白底商品图）：
     1. 左顶 `(0, 0, colW, rowH)`：**`Cloud Carafe`** / `Objects` / `$220` — 哑光赤陶水壶立于洞石台面、壶嘴倾泻出一团洁白积云，背景石板蓝灰泥墙。
     2. 中通高 `(colW + 8, 0, colW, H)`：**`Alcove Suite`** / `Editions` / `$525`（规格 `Set A / Set B / Full`）— 2:3 竖幅暖灰泥圆拱壁龛，迷你橡木阶梯通向洞石搁板，上方悬浮着装着金色雷雨云的玻璃球。
     3. 右顶 `(2 * (colW + 8), 0, colW, rowH)`：**`Tide Folio`** / `Editions` / `$45`（规格 `A5 / A4 / A3`）— 微敞的亚麻精装书立在洞石上，书页间翻涌出细小碧蓝海浪与白沫，背景鼠尾草绿灰泥墙。
     4. 左底 `(0, rowH + 8, colW, rowH)`：**`Eclipse Loupe`** / `Objects` / `$120` — 拉丝黄铜圆柱放大镜置于暖砂岩上，凸面镜片内显现日全食与深空星幕，背景浅陶红灰泥墙。
     5. 右底 `(2 * (colW + 8), rowH + 8, colW, rowH)`：**`Moss Stool`** / `Editions` / `$140`（规格 `Low / Mid / Tall`）— 三腿白橡木圆凳立于洞石地面，木腿底部长出翠绿苔藓与细小白瓷蘑菇，背景暖赭石灰泥墙。
   - **过滤态**：`Objects` 将 `Stone Carafe` 与 `Brass Loupe` 平滑伸展为等宽两通高列（`gap = 8px`）；`Editions` 将 `Studio Suite`、`Linen Folio`、`Oak Stool` 排成等宽三通高列；非匹配卡淡隐。
   - **展开态（点击任意卡）**：
     - 选中卡平滑展大至左侧主槽 `(0, 0, W - railW - 8, H)`（桌面 `railW = 150px`，`1240×800` 下主卡精确 `1082×800`），插图向左侧轻移放大，右下角淡入详情块 `.epg-detail`（`width: 264px`，`h2` `29px/31.32px ls:-1.015px` + 灰色描述 + `Editions` 规格胶囊 + `#0071e3` `Add to Bag` 44px 胶囊钮 + 价格），右上角现 `40×40px` 圆形 `×` 关闭钮；
     - 其余可见卡平滑收缩叠成右侧垂直缩略列（`x = W - railW, w = railW`，4 张时每张高 `(H - 24)/4`），点击任一右侧缩略卡直接原地丝滑交换进主槽！
   - **卡片常显元素**：整卡点击热区 `<button class="epg-hit" aria-expanded>`、右上角 `14×14` `↗` 细线 SVG（默认态显示）、底栏左列标题+分类、右列价格胶囊按钮（`height: 36px; padding: 0 13px; border-radius: 18px; background: var(--epg-subtle)`，点击直接加入购物袋并短暂提示 `Added`）。
   - **窄屏 `<= 640px`（`390×844`）**：`All` 呈顶通宽主卡 + 下方 2×2 双列卡；展开态呈上方大详情卡 + 下方一横排 4 枚缩略卡，严格零横向溢出。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@400;500`，回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.epg-sr` 预热 400/500 字重并调 `document.fonts.load`。
- 专属前缀 `.epg-*` / `--epg-*`；严禁使用非专属前缀变量、本机路径、外链图片或原件品牌文案；非等宽 `tabular-nums` 规则均注 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- 三层双主题（浅 `#eeeef0/#ffffff/#f3f3f5/#1d1d1f/#76767c`，深 `#000000/#161617/#262628/#f5f5f7/#98989d`，强调 `#0071e3`），仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`。
- 支持 URL 参数：`?theme=light|dark`、`?cat=all|objects|editions`、`?open=carafe|suite|folio|loupe|stool`、`?static=1`。
- 静止、`?static=1` 与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；`Escape` 关闭展开卡或购物袋并将焦点归还触发按钮（绝不丢回 `body`）；4/4 视口（`1440×900`/`1280×800`/`800×600`/`390×844`）浅/深零横向溢出。
- **封面截图**：`1280×800`（`@1x`），`?theme=light&static=1`（展示顶栏 `Quiet Forms`、`All / Objects / Editions` 胶囊与 5 卡 Bento 工作室器物版画网格）。

English summary: A zero-dependency single-file HTML Expandable Product Grid (`Quiet Forms`, `Inter` 400/500 via Google Fonts, `.epg-*` / `--epg-*`, light `#eeeef0`/`#ffffff`/`#f3f3f5`/`#1d1d1f`/`#76767c` and dark `#000000`/`#161617`/`#262628`/`#f5f5f7`/`#98989d` themes, `#0071e3` CTA). Features a `48px` header with brand wordmark, sliding pill filter (`All`, `Objects`, `Editions`, `0.5s cubic-bezier(0.32,0.72,0,1)`), `Dark`/`Light` toggle, and live `Bag 0` counter with popover. Below, five absolutely positioned `20px`-radius cards (`Stone Carafe` `$220`, tall center `Studio Suite` `$525`, `Linen Folio` `$45`, `Brass Loupe` `$120`, `Oak Stool` `$140`, all illustrated with original minimalist studio inline SVGs) smoothly morph (`0.75s cubic-bezier(0.32,0.72,0,1)`) across category filters or into a `1082×800` hero detail view alongside a 4-card vertical mini rail (`150px` wide) for instant card-to-card swapping. Captured at `1280×800` (`@1x`) with `?theme=light&static=1`.
