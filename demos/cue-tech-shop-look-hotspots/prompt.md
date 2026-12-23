# Prompt

> 技法参考 Cue 组件 Shop The Look Hotspots（https://www.cuedesign.space/?c=cue412），本文按公开预览实测数值重写，代码、器物名称、文案与全部建筑场景及单品内联 SVG 均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：三栏编排可展开为全幅热点巡览与单品缩放导购的极简工作室空间组件（`Shop The Look Hotspots`）。页面顶部写明中英双语 MIT 原创声明与 `https://www.cuedesign.space/?c=cue412` 参考注释。

1. **三栏默认态与全幅展开态（`1440×900` 与 `1280×800` 居中舞台）**：
   - 全页底色 `var(--slh-bg)`（浅 `#f5f5f7` / 深 `#0a0a0a`），字色 `var(--slh-text)`（浅 `#1d1d1f` / 深 `#f5f5f7`），居中主组合容器 `.slh-scene`：`position: relative; width: min(1180px, 100%); height: 640px`（`800×600` 压缩至 `540px`；`<= 760px` 改为竖向堆叠 flex 列，零横向溢出）。
   - **默认三栏态（`data-expanded="false"`）**：
     - 左栏手风琴卡 `.slh-info`（宽 `278.5px; border-radius: 18px; padding: 9px; background: var(--slh-card)`）：6 条折叠行（`42px` 高，`Inter 500 15px/18px ls:-0.24px`，`grid-template-rows: 0fr → 1fr` `0.56s cubic-bezier(0.32,0.72,0,1)`）：`Delivery Options`（内含 ZIP 输入 + `#0071e3` `Check` 胶囊钮实时估算送达）、`About the Room`、`Shipping & Returns`、`Dimensions`、`Materials`、`Studio Wrapping`（内含可勾选 `Add gift wrap, $5` 复选框实时加价）。
     - 中央场景卡 `.slh-stage`（收起态 `left: 288px; width: 547.5px; height: 563px; border-radius: 18px; background: var(--slh-stage)`，浅 `#ebebed` / 深 `#1a1a1a`）：居中呈现 100% 原创**日光石膏拱门工作室静物场景内联 SVG**（居中正方形/略竖画幅约 `460×500px`，圆角 `18px`，底色暖象牙灰 `#ece9e2` 置于 `#ebebed` 舞台中央，留出左右优雅灰边；拱门内柔和米灰墙面配斜窗日光投射，内含 4 件清晰可辨的工作室器物：顶部黄铜细杆垂吊的**暖乳白发光玻璃吊灯** `Opal Pendant`（球罩填充暖乳白 `#f5efe2` 至柔米黄渐变，确保与缩略图 SVG 的 `<defs>` 渐变 `id` 互不冲突）、右中墙面橡木框赤陶拱形版画 `Arch Lithograph`、中央三层洞石方台 `Plinth Side Table`、左下方深褐釉面陶壶 `Iron Clay Pitcher`）。右下角配 `36×36px` 圆形实心 `+` 触发徽标。
     - 右栏材质故事卡 `.slh-mat`（宽 `330px; height: 340px; border-radius: 18px; background: #1b1210`）：暖深棕底纹内联 SVG + 居中磨砂暖玻璃卡（`border-radius: 30px; background: rgba(84,72,66,0.54); backdrop-filter: blur(18px); color: #fff`），含 `Stoneware` 标题、简短手工陶土说明与可点击展开全卡的 `Read More +` / `Show Less ×` 胶囊钮（`0.65s cubic-bezier(0.32,0.72,0,1)`）。
   - **全幅热点展开态（`data-expanded="true"`，点击场景卡或 `?expanded=1` 进入）**：
     - 左右两栏柔和淡隐滑退，`.slh-stage` 在 `0.8s cubic-bezier(0.32,0.72,0,1)` 内平滑展开铺满 `1180×640px`（在 `1280×800` 下居中占据 `1180×640`，背景 `#ebebed` / 深 `#1a1a1a`，圆角 `18px`）。
     - **左上角 `Close` 胶囊**（`left: 16px; top: 16px; height: 36px; padding: 0 16px; border-radius: 18px; background: var(--slh-float)`，浅 `#ffffff` / 深 `#2c2c2e`），点击或按 `Escape` 收回三栏并将焦点归还场景触发钮。
     - **4 枚交互热点圆钮 `.slh-pin`**（精准锚定在场景 SVG 四件器物中心：`Opal Pendant` 上中、`Arch Lithograph` 右中墙画、`Plinth Side Table` 下中石台、`Iron Clay Pitcher` 左下陶壶）：默认 `28×28px` 纯白圆钮内含 `+` 细线图标（微影 `0 0 0 1px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.12)`）；桌面悬停/聚焦以 `grid-template-columns` 向右展出一句短标签（如 `Opal Pendant · $140`）。
     - **左下角 4 枚单品缩略卡 `.slh-thumbs`**（`left: 16px; bottom: 16px; display: flex; gap: 8px`）：每枚 `62×72px`（窄屏 `50×58px`），`border-radius: 12px; background: var(--slh-thumb)`（浅 `#dfdfe2` / 深 `#262628`），依次内嵌吊灯、拱形版画、石台、陶壶的独立小尺寸原创内联 SVG；单品聚焦态给当前缩略卡加 `inset 0 0 0 2px var(--slh-text)` 描边。
     - **右下角悬浮购买卡 `.slh-buy`**（`right: 16px; bottom: 16px; width: 348px; border-radius: 18px; padding: 16px; background: var(--slh-float)`，浅 `#ffffff` / 深 `#2c2c2e`）：
       - 整组模式：首行左 `The whole room`（`Inter 500 17px`）右 `$525`（加礼品包装时 `$530`，`tabular-nums` 加 `/* tnum-checked: Inter tabular numerals verified without widened separators */`），次行灰字 `Four pieces`（`14px`），底部通宽 `#0071e3` 蓝色胶囊钮 **`Add All to Bag`**（`height: 44px; border-radius: 980px; color: #ffffff`，点击反馈 `Added 4 pieces ✓`）。
       - **单品聚焦模式（点击任一热点圆钮或缩略卡，或 `?item=0..3`）**：场景平滑缩放聚焦该器物（`scale(1.52)` 配坐标平移，`0.8s cubic-bezier(0.32,0.72,0,1)`），未选热点缩为 `11×11px` 小白点，右侧浮现 `Back` 胶囊钮，购买卡切换为对应单品标题、单价、短描述、左下规格标签与右半 `#0071e3` **`Add to Bag`** 按钮：
         1. `Opal Pendant` / `$140` / `Warm frosted glass, brushed brass stem.` / `Warm 2700K`
         2. `Arch Lithograph` / `$95` / `Cotton rag paper, oak shadow frame.` / `50 × 70 cm`
         3. `Plinth Side Table` / `$190` / `Honed travertine slab, matte seal.` / `One size`
         4. `Iron Clay Pitcher` / `$100` / `Raw stoneware, ash-glazed interior.` / `Hand-glazed`
   - **右下角轻量主题切钮**（`position: fixed; right: 16px; bottom: 10px; font: 400 12px/17.6px; color: var(--slh-muted)`）：`Dark` / `Light`。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@400;500;600`，白名单回退栈 + `.slh-sr` 预热 + `document.fonts.load`。
- 专属前缀 `.slh-*` / `--slh-*`；严禁使用非专属前缀变量、本机路径、外链图片或原件服装文案；非等宽 `tabular-nums` 必注 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
- 三层双主题只读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`。
- 支持 URL 参数：`?theme=light|dark`、`?expanded=1|0`、`?item=0|1|2|3`、`?readmore=1`、`?static=1`。
- 静止、`?static=1` 与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；`Escape` 逐层返回（单品 → 全景 → 三栏）且焦点闭环绝不丢回 `body`；4/4 视口（`1440×900`/`1280×800`/`800×600`/`390×844`）浅/深零横向溢出。
- **封面截图**：`1280×800`（`@1x`），`?expanded=1&theme=light&static=1`（展示全幅展开的浅灰圆角场景舞台、居中暖米灰石膏拱门工作室静物 SVG、4 枚白色 `+` 热点圆钮、左上 `Close` 胶囊、左下 4 枚单品缩略卡与右下白色 `The whole room / $525 / Add All to Bag` 浮卡）。

English summary: A zero-dependency single-file HTML Shop The Look Hotspots component (`Inter` 400/500/600 via Google Fonts, `.slh-*` / `--slh-*`, light `#f5f5f7`/`#ffffff`/`#ebebed`/`#dfdfe2`/`#1d1d1f` and dark `#0a0a0a`/`#1a1a1a`/`#2c2c2e`/`#f5f5f7` themes, `#0071e3` CTA). Opens in a 3-column editorial layout (`278.5px` 6-row accordion with live ZIP delivery check & `$5` gift wrap toggle, `547.5×563px` center studio alcove inline SVG with `+` cue, and `330×340px` dark `Stoneware` frosted-glass `Read More` card). Clicking the scene smoothly expands it (`0.8s cubic-bezier(0.32,0.72,0,1)`) to the full `1180×640px` stage with a top-left `Close` pill, 4 interactive `+` hotspot pins (`Opal Pendant` `$140`, `Arch Lithograph` `$95`, `Plinth Side Table` `$190`, `Iron Clay Pitcher` `$100`), 4 bottom-left `62×72px` thumbnails, and a `348px` bottom-right floating `The whole room` (`$525`, `Four pieces`, `Add All to Bag`) card; clicking any hotspot or thumbnail zooms the scene onto that piece and swaps in its detail view with a `Back` pill. Captured at `1280×800` (`@1x`) with `?expanded=1&theme=light&static=1`.
