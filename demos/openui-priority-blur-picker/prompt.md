# Prompt

> 技法参考 Open UI 条目 Priority Picker Blur Popup（https://github.com/21ar/open-ui/blob/e58ad0df3a3f28c1c8ec5a1f7b40d9e1d6a5ac86/guides/snippets/165/DESIGN.md），本文按公开演示的视觉比例与交互状态原创重写，代码、文案与内联图标均从零自写，MIT License。
> 入库前由无上下文新 agent 仅读本文件一次性复现并截成 `oneshot.png`，与 `preview.png` 逐像素对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片与图标）：任务优先级模糊浮层选择器（`Priority Picker Blur Popup`）。在居中 `392×348px` 任务编辑卡片中，点击底部 `Priority` 胶囊触发可中断物理弹簧：底层编辑区平滑施加 `blur(9px)` 与 `scale(0.984)` 退焦并铺上柔雾遮罩，中央浮起圆角优先级面板列出 `No Priority`、`Urgent`、`High`、`Medium`、`Low` 五级动态信号格选项与当前对勾；点选或键盘选择后浮层弹簧收拢、模糊散去、触发胶囊即时更新图标与级别名并将焦点闭环归还触发钮，落定严格 `0` 空转 `rAF`：

1. **外层舞台与任务编辑卡（`.ppb-stage` / `.ppb-card`）**：
   - `.ppb-stage`：`min-height: 100vh; width: 100%; display: grid; place-items: center; padding: 16px 20px; background: var(--ppb-canvas);`。
   - `.ppb-card`：`width: min(392px, 100%); height: 348px; position: relative; border-radius: 20px; overflow: hidden; display: flex; flex-direction: column; background: var(--ppb-card); border: 1px solid var(--ppb-card-border); box-shadow: var(--ppb-card-shadow);`。
   - **浅色配色**：画布 `--ppb-canvas: #f2f2f5`、卡片 `--ppb-card: #ffffff`、描边 `rgba(15,17,23,0.08)`、阴影 `0 12px 32px rgba(15,17,23,0.08), 0 2px 6px rgba(15,17,23,0.04)`、前景 `#14151a`、弱化 `#6e717c`、占位 `#9fa2ad`、胶囊底 `#f4f4f7`（悬停 `#ebebf0`）、遮罩 `rgba(242,242,246,0.56)`、浮层底 `#ffffff`（描边 `rgba(15,17,23,0.09)`、阴影 `0 18px 40px rgba(15,17,23,0.14), 0 4px 12px rgba(15,17,23,0.06)`）、高亮行 `#f3f4f7`、紧急色 `#e5484d`。
   - **深色配色**：画布 `#0b0b0e`、卡片 `#18181b`、描边 `rgba(255,255,255,0.08)`、阴影 `0 20px 44px rgba(0,0,0,0.55)`、前景 `#f3f3f6`、弱化 `#989aa6`、占位 `#636572`、胶囊底 `#232329`（悬停 `#2c2c34`）、遮罩 `rgba(12,12,15,0.54)`、浮层底 `#121215`（描边 `rgba(255,255,255,0.09)`、阴影 `0 22px 48px rgba(0,0,0,0.65)`）、高亮行 `#1f1f26`、紧急色 `#f26b5b`。

2. **底层编辑区、属性胶囊行与底部格式工具栏（`.ppb-editor`）**：
   - `.ppb-body`（`padding: 20px 20px 12px; flex: 1; display: flex; flex-direction: column; gap: 8px;`）：
     - `<input class="ppb-title">`：`font: 600 18px/1.3 var(--ppb-font); letter-spacing: -0.02em;`，默认值 `"Layout shift on sidebar toggle"`。
     - `<textarea class="ppb-desc">`：`font: 400 14px/1.5 var(--ppb-font);`，placeholder `"Add description..."`。
   - `.ppb-chips`（`padding: 0 18px 12px; display: flex; flex-wrap: wrap; gap: 8px;`）：3 枚 `height: 30px; padding: 0 10px; border-radius: 8px; font: 500 13px/1 var(--ppb-font); gap: 6px;` 胶囊按钮：
     - 状态胶囊（`#ppb-status`，虚线圆圈图标 + `Backlog`，可点击循环 `Backlog` / `In Progress` / `Todo`）。
     - **主触发器 `#ppb-trigger`**（`aria-haspopup="dialog" aria-expanded="false" aria-controls="ppb-popup"`）：内嵌 `15×15` 动态优先级 SVG 图标 + 标签（`none` 时灰字显示 `Priority`，选中其他级别后变前景字显示 `Urgent`/`High`/`Medium`/`Low` 并切对应图标）。
     - 指派胶囊（`#ppb-assignee`，人像图标 + `Assignee`，可点击循环 `Assignee` / `Maya Chen` / `Alex Park`）。
   - `.ppb-toolbar`（`height: 44px; padding: 0 12px; border-top: 1px solid var(--ppb-border); display: flex; align-items: center; justify-content: space-between;`）：7 枚 `32×32` 细线 SVG（`17×17`, `stroke-width="1.65"`）按钮：Image、Attachment、Mention `@`、Bullet list、Checklist、Code `</>`、Quote `”`，点击切换 `aria-pressed`。

3. **模糊遮罩与居中优先级浮层（`.ppb-veil` / `.ppb-popup`）**：
   - `.ppb-veil`：`position: absolute; inset: 0; z-index: 10; display: grid; place-items: center; padding: 14px; background: var(--ppb-veil);`（关闭时 `[hidden]` 设 `display: none`）。
   - `.ppb-popup`（`role="dialog" aria-modal="true" aria-labelledby="ppb-heading"`）：`width: 100%; border-radius: 16px; padding: 6px 6px 8px; background: var(--ppb-popup-bg); border: 1px solid var(--ppb-popup-border); box-shadow: var(--ppb-popup-shadow); transform-origin: 50% 56%;`。
   - 顶栏 `.ppb-head`（`height: 36px; padding: 0 12px; display: flex; align-items: center; justify-content: space-between;`）：左侧 `Priority`（`13px 500` muted）与右侧 `Close` 按钮（`13px 500` muted）。
   - 选项列表 `.ppb-list`（`role="listbox"`, `display: flex; flex-direction: column; gap: 2px;`），5 枚 `<button role="option" class="ppb-option">`（`height: 42px; padding: 0 12px; border-radius: 10px; font: 500 14px/1 var(--ppb-font); letter-spacing: -0.01em; justify-content: space-between;`），左侧 `gap: 10px` 放 `16×16` SVG 图标 + 名称，右侧为选中态 `16×16` 细对勾 `✓`；当前高亮行背景 `--ppb-row-hover`：
     1. `none` · `No Priority`：3 枚水平圆点（muted 色）
     2. `urgent` · `Urgent`：圆角实心方块（`--ppb-urgent` 红色）镂空白色 `!`
     3. `high` · `High`：3 根递增圆角竖条信号格（高度 `4.5 / 8 / 11.5px`，全亮）
     4. `medium` · `Medium`：前 2 根全亮、第 3 根 `opacity: 0.26`
     5. `low` · `Low`：第 1 根全亮、后 2 根 `opacity: 0.26`

4. **可中断物理弹簧、键盘焦点闭环与参数**：
   - JS 弹簧驱动进度 `p ∈ [0, 1]`（打开 `k = 380, c = 28`、关闭 `k = 420, c = 34`）：
     - `.ppb-editor`：`filter: blur(9 * p px); transform: scale(1 - 0.016 * p);`（打开时设 `inert` / `aria-hidden="true"`）
     - `.ppb-veil`：`opacity: clamp(p, 0, 1)`
     - `.ppb-popup`：`opacity: clamp(p * 1.4, 0, 1); transform: translateY((1 - p) * 18px) scale(0.92 + 0.08 * p);`
     - 收敛后立即取消并停止 `rAF`（静止及 `?static=1` 严格 `0` 空转）。
   - 键盘闭环：触发钮按 `Enter`、`Space` 或 `ArrowDown` 打开并聚焦当前选项；浮层内 `ArrowUp`、`ArrowDown`、`Home`、`End` 巡航、`0`–`4` 快捷键直选、`Enter` 或 `Space` 选定关闭并微弹触发胶囊、`Esc`（先判 `isComposing`）取消关闭、`Tab` 与 `Shift+Tab` 在 `Close` 与选项间循环闭环；关闭后焦点精确归还 `#ppb-trigger`。
   - 字体与合规：顶部双语 MIT 注释（注明 Open UI 条目链接，零原 App 名称）；Google Fonts `Inter:wght@400;500;600` + `preconnect` + `.ppb-font-preload` + `document.fonts.load`；前缀 `.ppb-*` / `--ppb-*`；仅读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change`；支持 `?open=1|0`、`?priority=none|urgent|high|medium|low`、`?static=1`；`prefers-reduced-motion: reduce` 瞬间切换且 `0` rAF。
   - **封面截图**：`640×400 @2x`（输出 `1280×800`），`?open=1&priority=high&theme=light&static=1`。

English summary: A zero-dependency single-file HTML task priority picker with spring blur overlay (`Inter` 400/500/600 via Google Fonts, `.ppb-*` / `--ppb-*`, light `#f2f2f5`/`#ffffff` and dark `#0b0b0e`/`#18181b` themes, `?theme=light|dark`, `?open=1|0`, `?priority=none|urgent|high|medium|low`, `?static=1`). Inside a centered `392×348px` (`border-radius: 20px`) issue composer card containing an editable title (`"Layout shift on sidebar toggle"`), description field, 3 interactive metadata chips (`Backlog`, `#ppb-trigger` Priority, `Assignee`), and a 7-icon formatting toolbar, activating the Priority chip runs an interruptible physics spring (`k=380, c=28` open / `k=420, c=34` close) that blurs (`9px`) and subtly scales down (`0.984`) the composer beneath a translucent veil while lifting a centered `border-radius: 16px` picker dialog (`Priority` + `Close` header and 5 `42px` option rows: `No Priority`, red `!` badge `Urgent`, and 3/2/1-bar signal icons for `High`, `Medium`, `Low` with animated checkmark). Full keyboard loop (`ArrowUp`/`ArrowDown`/`Home`/`End`/`0`-`4`/`Enter`/`Esc`/`Tab` trap) returns focus to `#ppb-trigger`, updates the chip icon & label, and stops `rAF` immediately upon settling (`0` idle `rAF`). Captured at `640×400 @2x` (`1280×800`) with `?open=1&priority=high&theme=light&static=1`.
