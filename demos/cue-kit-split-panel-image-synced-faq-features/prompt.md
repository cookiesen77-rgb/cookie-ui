# Prompt

> 技法借鉴：Cue Kit · Split Panel Image-Synced FAQ/Features（分屏图文联动手风琴）。入库前由无上下文的新 agent 仅读本文件产出单文件 HTML，在 1280×800下截 `oneshot.png` 与 `preview.png` 对比。

构建一个**除 Google Fonts 外零依赖的单文件 HTML**（原生 HTML / CSS / Vanilla JS，图片只用同目录 `assets/`，无外部库）的 50/50 全屏暗色分屏手风琴：左侧是顶部等宽眉标 + 5 条单开手风琴问答（纯 CSS `grid-template-rows: 0fr → 1fr` 展开 + `+ ↔ −` 旋转图标），右侧是与当前激活项同步交叉淡入、并像对焦一样由虚变实的画面面板。

## 1. 字体、全屏分屏骨架与配色

- 字体加载：`<head>` 通过 Google Fonts（含 `preconnect` 与 `display=swap`）加载 `Geist Mono:wght@400;500;700`、`Inter Tight:wght@400;500;600`、`Inter:wght@400;500;600`；正文用 `"Inter Tight", Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`（`line-height: 1.5`），眉标与序号用 `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace`。
- 整页深黑基调：`body { min-height: 100vh; background: #000000; color: #ffffff; overflow: hidden }`。
- 分屏容器 `.fa-stage`：`display: grid; grid-template-columns: 1fr 1fr; width: 100%; height: 100vh`。
- 左栏 `.fa-panel-left`：`background: #000000; padding: 56px 72px; display: flex; flex-direction: column; overflow-y: auto`。
  - 顶部眉标 `.fa-eyebrow`：`"Geist Mono"`、`12px / 700 / line-height: 1.5 / uppercase / letter-spacing: -0.02em / #ffffff / margin-bottom: auto`，文案 `TAB SWITCHER`。
  - 列表容器 `.fa-faq`：`margin-top: 0`（靠眉标 `margin-bottom: auto` 沉底对齐）。
- 右栏 `.fa-panel-right`：`position: relative; overflow: hidden; background: #0e1214`。

## 2. 左侧 5 项单开手风琴与动效

- 每项 `.fa-item` 底部 `1px solid rgba(255, 255, 255, 0.20)`，默认展开第 `01` 项（`.open`）。
- 触发行 `<button class="fa-row" type="button" aria-expanded="…">`：
  - 三列网格：`grid-template-columns: 40px 1fr 22px; column-gap: 24px; align-items: center; padding: 22px 0; width: 100%; text-align: left`。
  - 透明度层次：关闭 `opacity: 0.30`、悬停 `0.55`、展开 `1`，过渡 `opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1)`；`:focus-visible` 显示 `2px solid #ffffff` 焦点环且 `opacity: 1`。
  - 序号 `.fa-num`：`"Geist Mono"`、`12px / 700 / line-height: 1 / letter-spacing: -0.02em / uppercase / tabular-nums`（`01–05`）；问题 `.fa-q`：`"Inter Tight"`、`18px / 400 / line-height: 1 / letter-spacing: -0.01em`。
  - `+ ↔ −` 切换图标 `.fa-icon`：`14×14px`，由竖条 `.fa-v`（`1px × 100%`）和横条 `.fa-h`（`100% × 1px`）构成；展开时 `.fa-v` 旋转 `90deg`、`.fa-h` 旋转 `180deg`（`0.35s cubic-bezier(0.22, 1, 0.36, 1)`），重合为 `−` 号。
- 折叠正文 `.fa-body`：使用相同的三列网格 `40px 1fr 22px`（左右空占位保证正文精确缩进到标题列），中间 `.fa-content-wrap` 用 `display: grid; grid-template-rows: 0fr` 过渡至 `.open` 时的 `1fr`（`0.5s cubic-bezier(0.22, 1, 0.36, 1)`），内层 `.fa-content { overflow: hidden; min-height: 0 }`，段落 `15px / line-height: 1.48 / color: rgba(255,255,255,0.60) / padding-bottom: 26px`。

## 3. 右侧画面对焦式交叉淡入

- 右栏绝对定位叠放 5 块 `.fa-poster`（`data-idx="01"` 到 `"05"`），每块铺满一张图（`object-fit: cover`，见「图片」一节）。
- 静止态：`filter: blur(28px) saturate(1.15); transform: scale(1.18); opacity: 0`。
- 激活态 `.active`：`opacity: 1; filter: blur(0) saturate(1); transform: scale(1)`，画面边淡入边对上焦，离开时重新虚掉，过渡 `opacity 0.8s, transform 1.2s, filter 0.8s`，统一曲线 `cubic-bezier(0.22, 1, 0.36, 1)`。
- 顶层 `::after` 叠加径向光晕 `radial-gradient(80% 60% at 60% 40%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 55%, rgba(0,10,20,0.20) 100%)` + `mix-blend-mode: overlay`。
- **单开状态机**：任意时刻最多展开 1 项；点击已展开项将其全部收起，但右侧海报保持上一次选中的画面不闪回默认图。

## 4. 响应式、减少动态与预览参数

- `≤ 900px`：改为上下堆叠 `.fa-stage { grid-template-columns: 1fr; grid-template-rows: 1fr 40vh }`、`.fa-panel-left { padding: 32px 24px }`、`.fa-q { font-size: 16px }`。
- `prefers-reduced-motion: reduce`：将行、图标、展开过渡缩至 `0.15s`，右侧画面去掉缩放和模糊，仅保留 `0.2s` 透明度交叉淡入。
- 支持 URL 参数 `?open=2` 直接展开第 2 项并同步右侧海报。

## 图片
- 放在同目录 `assets/`，webp。没有这些图就按描述自己生成同尺寸的，文件名不变。画面要荒诞但一本正经，同一组统一媒介和色调。
- 800×1000，古典油画质感，黑色背景吞掉边缘，和左侧黑底连成一片：`bread.webp` 吐司片盖的小屋，黄油从屋顶融下来；`chameleon.webp` 穿拼布外套的变色龙裁缝在缝自己的皮；`suitcase.webp` 叠得像衬衫一样收进皮箱的大象；`giraffe.webp` 脖子是红色手风琴、正被轻轻压短的长颈鹿；`cups.webp` 茶杯茶碟叠成的人在拉大提琴。五张依次对应五个问题：积木、换 Token、手机端收起、折叠行高、组合成整页。
