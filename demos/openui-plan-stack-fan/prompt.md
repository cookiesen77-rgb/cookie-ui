# Prompt

> 技法参考 Open UI 条目 Plan Picker Stack Fan Out（https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/163/DESIGN.md），本文按公开演示的空间结构与弹簧叠卡节奏原创重写，代码与虚构工作区方案文案均从零自写，MIT License。
> 入库前由无上下文新 agent 仅读本文件一次性复现并截成 `oneshot.png`，与 `preview.png` 逐像素对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：方案卡叠层扇形展开选择器（`Plan Picker Stack Fan Out`）。在居中 `max-width: 384px` 计费选择区中，3 张虚构工作区订阅方案卡（`Monthly` / `Annual` / `Lifetime`）停靠在固定底部高对比 `Subscribe` 按钮正上方：收起态仅选中卡稳坐底槽（带标题旁圆形切换小箭标，后两张未选卡微缩隐叠于后方轻露上缘）；点击方案卡后 3 张卡以可中断物理弹簧错峰向上扇形弹开至 3 个纵向槽位（底部主按钮纹丝不动），小箭标同步淡缩隐藏、当前选中卡切亮底与高对比选中描边；点选任意方案后其余两卡平滑收拢归叠、选中卡落回底槽并恢复小箭标，落定严格 `0` 空转 `rAF`：

1. **外层舞台、锚定叠卡槽与双主题配色（`.psf-stage` / `.psf-picker` / `.psf-stack`）**：
   - `.psf-stage`：`min-height: 100vh; width: 100%; display: grid; place-items: center; padding: 20px 16px; background: var(--psf-bg);`。
   - `.psf-picker`：`width: min(384px, 100%); display: flex; flex-direction: column; gap: 14px;`。
   - `.psf-stack`：`position: relative; width: 100%; height: 252px;`（预留 3 张 `76px` 卡 + 2 段 `12px` 间距，保证展开/收起过程中下方 `.psf-cta` Y 坐标零位移）。
   - **浅色配色**：画布 `--psf-bg: #f9f9fb`、常规卡 `--psf-card: #ededf0`（悬停 `#e6e6eb`、描边 `rgba(15,17,23,0.05)`）、展开态选中卡 `--psf-card-selected-bg: #ffffff` 配 `box-shadow: 0 0 0 1.5px #111114, 0 10px 24px rgba(15,17,23,0.08)`、主字 `#111114`、副字 `#76767d`、促销徽章 `#007aff` 配白字、圆箭标底 `#b4b4bc` 配白箭、主按钮 `#0d0d0f` 配 `#ffffff` 字、焦点环 `#007aff`。
   - **深色配色**：画布 `#0e0f13`、常规卡 `#1b1d24`（悬停 `#21242d`、描边 `rgba(255,255,255,0.07)`）、展开态选中卡 `#242731` 配 `box-shadow: 0 0 0 1.5px rgba(244,244,248,0.85), 0 12px 28px rgba(0,0,0,0.42)`、主字 `#f3f3f7`、副字 `#9a9ba6`、促销徽章 `#0a84ff` 配白字、圆箭标底 `#424552` 配 `#f3f3f7` 箭、主按钮 `#f4f4f7` 配 `#0d0d0f` 字、焦点环 `#0a84ff`。

2. **3 张方案卡与底部主按钮精确排版（`.psf-card` / `.psf-cta`）**：
   - `.psf-card`：`position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 76px; padding: 0 20px; border-radius: 22px; border: 1px solid var(--psf-card-border); background: var(--psf-card); display: flex; align-items: center; justify-content: space-between; gap: 12px; text-align: left; cursor: pointer;`。
   - 左侧信息 `.psf-info`（`display: flex; flex-direction: column; gap: 3px; min-width: 0;`）：
     - 标题行 `.psf-title-row`（`gap: 6px; align-items: center;`）：名称 `.psf-name`（`16px 600`, `line-height: 1.25`, `letter-spacing: -0.015em`）+ 紧随其后的 `18×18` 圆形小箭标 `.psf-chevron`（含 `10×10` 白色右尖角折线 `>`，仅收起态选中卡显现）。
     - 副标题 `.psf-sub`（`13px 400`, `line-height: 1.3`, `--psf-sub`）。
   - 右侧价格列 `.psf-aside`（`align-items: flex-end;`）：
     - 可选蓝胶囊 `.psf-badge`（`font: 600 11px/1.3 var(--psf-font); padding: 2px 8px; border-radius: 999px; margin-bottom: 3px;`）
     - 价格 `.psf-price`（`16px 600`, `line-height: 1.25`, `letter-spacing: -0.015em`, `font-variant-numeric: tabular-nums; /* tnum-checked: verified separator spacing in target font */`）。
   - **3 份固定方案数据**：
     1. `monthly`：`Monthly` · `Flexible monthly billing` · `$12`
     2. `annual`（默认选中）：`Annual` · `Billed once per year` · 徽章 `Save 45%` · `$79`
     3. `lifetime`：`Lifetime` · `Pay once, keep forever` · `$199`
   - **底部主按钮 `.psf-cta`**：`width: 100%; height: 58px; border: 0; border-radius: 22px; font: 600 16px/1 var(--psf-font); letter-spacing: -0.01em;`，默认文案 `Subscribe`，点击后切换为带对勾图标的 `Subscribed · <Plan>`（`1.6s` 后复位，`?static=1` 保持 `Subscribe`）。

3. **叠卡扇形弹簧数学、交互与键盘**：
   - 3 个展开槽位：`SLOT_Y = [0, 88, 176]`，底锚 `BASE_Y = 176`。
   - 每张卡拥有独立可中断物理弹簧（`k = 330, c = 25`）驱动 `y`、`scale`、`opacity` 与箭标 `chev`：
     - **收起态（`open = false`）**：选中卡（`z-index: 3`, `pointer-events: auto`）落于 `y = 176, scale = 1, opacity = 1, chev = 1`；其余两张按序（`rank = 1, 2`）叠于后方轻露上缘：`y = 176 - 8 * rank`（`168` / `160`）、`scale = 1 - 0.045 * rank`（`0.955` / `0.91`）、`opacity = rank === 1 ? 0.55 : 0.25`、`z-index = 3 - rank`、`pointer-events: none`、`tabindex="-1"`、`aria-hidden="true"`。
     - **展开态（`open = true`）**：三张卡错峰（非选中卡延迟 `28ms`）弹簧抬升至各自 `SLOT_Y[i]`、`scale = 1`、`opacity = 1`、`chev = 0`、`pointer-events: auto`，选中卡 `z-index: 4` 并切换亮底选中环。
     - 收敛后立即取消并停止 `rAF`（静止及 `?static=1` 严格 `0` 空转）。
   - 交互与键盘：收起态点击选中卡或按 `Enter`、`Space`、`ArrowUp` 展开并聚焦选中卡；展开态点击任意卡或 `ArrowUp`、`ArrowDown`、`Home`、`End` 巡航 + `Enter` 或 `Space` 选定收起；点空白处或 `Esc` 保持原方案收起。
   - 字体与合规：顶部双语 MIT 注释（注明 Open UI 条目链接，零原 App 名称）；Google Fonts `Inter:wght@400;500;600;700` + `preconnect` + `.psf-font-preload` + `document.fonts.load`；前缀 `.psf-*` / `--psf-*`；仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`；支持 `?open=1|0`、`?plan=monthly|annual|lifetime`、`?static=1`；`prefers-reduced-motion: reduce` 直接落定且 `0` rAF。
   - **封面截图**：`640×400 @2x`（输出 `1280×800`），`?open=1&plan=annual&theme=light&static=1`。

English summary: A zero-dependency single-file HTML billing plan picker with spring stack fan-out (`Inter` 400/500/600/700 via Google Fonts, `.psf-*` / `--psf-*`, light `#f9f9fb`/`#ededf0`/`#0d0d0f` and dark `#0e0f13`/`#1b1d24`/`#f4f4f7` themes, `?theme=light|dark`, `?open=1|0`, `?plan=monthly|annual|lifetime`, `?static=1`). Inside a centered `max-width: 384px` stack anchored above a stationary `58px` `Subscribe` pill CTA (`height: 252px` reserved stack prevents CTA shift), three `76px` `border-radius: 22px` workspace tier cards (`Monthly $12`, `Annual $79` with `#007aff` `Save 45%` pill, `Lifetime $199`, `tabular-nums /* tnum-checked */`) collapse into a subtly peeking card deck with an inline `18px` circular chevron badge beside the active title, and fan upward via interruptible physics springs (`k=330, c=25`, `28ms` stagger) to `y = [0, 88, 176]` while fading out the chevron and elevating the selected card with a crisp contrast ring. Full keyboard support (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`/`Space`/`Esc`), subscribe confirmation state, reduced-motion fallback, and zero idle `rAF`. Captured at `640×400 @2x` (`1280×800`) with `?open=1&plan=annual&theme=light&static=1`.
