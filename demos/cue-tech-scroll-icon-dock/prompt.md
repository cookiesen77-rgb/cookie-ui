# Prompt · 滚动图形行内停靠

> 技法来源：Cue「Icons-to-Text Scroll Choreography」（https://www.cuedesign.space/?c=cue150）。借鉴的是「固定视口四阶段滚动驱动编排：底部五卡错峰升起 → 居中缩聚成紧凑图条 → 精准飞行停靠到展示标题行内插槽 → 文本分段乱序淡入」。代码全部自写，素材改自绘 SVG 几何渐变，文案改写。

做一个单文件 HTML（零依赖、不加载外部图片和字体），实现 10 屏高的滚动驱动图文编排页。

## 页面与配色

- 字体通过 Google Fonts 加载 `Host Grotesk:wght@400;500;800`（`display=swap`），`font-family: "Host Grotesk", "PingFang SC", system-ui, sans-serif`。
- 跟随系统深浅主题：浅色背景 `#ffffff`、前景 `#141414`、次级文字 `rgb(20 20 20 / .7)`；深色背景 `#0e0e10`、前景 `#f3f3f5`、次级文字 `rgb(243 243 245 / .72)`。`overflow-x: clip` 只设在 `.track` 与 `.outro`（不设在 `html, body` 上，避免干扰 `position: sticky`）。
- 结构分两段：
  1. **滚动轨道 `.track`**：总高 `900vh`，内部放 `position: sticky; top: 0; height: 100vh; overflow: hidden; padding: 24px` 的舞台 `.stage`（有效滚动行程 `800vh`）。
  2. **收尾屏 `.outro`**：高 `100vh`，居中展示一句加粗结语「Built to ship.」（`clamp(32px, 7vw, 100.8px)`，字重 `800`，行高 `1`，字距 `normal`）。

## 舞台内三层元素

1. **首屏引导 `.intro`**：绝对定位水平居中、`top: 35%; transform: translate3d(-50%, -50%, 0)`（宽 `min(864px, calc(100% - 32px))`，纵向 flex、`gap: 32px`、居中对齐）：
   - 主标题「Scroll down below」：`clamp(24px, 3vw, 43.2px)`，字重 `500`，行高 `1`，字距 `-0.01em`。
   - 副标题「Motion studies built for modern web.」：`clamp(15.2px, 1.67vw, 24px)`，次级文字色。
2. **展示标题层 `.headline-wrap`**：绝对定位铺满舞台并居中，内含最大宽 `1000px` 的居中展示标题 `.headline`（`clamp(30px, 7vw, 100.8px)`，字重 `800`，行高 `1`，字距 `normal`）。标题由 5 个行内占位槽 `.slot`（`display: inline-block; width: 60px; height: 60px; vertical-align: middle; margin: -10px 0 0; border-radius: 8px`）与 5 段初始透明（`opacity: 0`）的文本 `.seg` 交错排成：
   `[槽0] Precision-crafted motion [槽1] for engineers who value clarity and rhythm. [槽2] Drop the file. [槽3] Launch faster. [槽4]`
3. **五张浮动几何图块 `.tile`**：绝对定位在舞台覆盖层中，圆角 `8px`、1px 极细内描边。每张尺寸随视口计算：`padX = 16px`，`gap = 16px`（≤760px 时 `8px`），单卡边长 `(vw - padX*2 - gap*4) / 5`（1440px 视口下为 `268.8px` / `269px`，390px 视口下为 `65px`），初始排成一行贴底（`top = vh - 16 - cardSize`）。图块内容用 5 张自绘 `240×240` SVG 几何渐变：
   - ① 银白同心环（`#f2f3f5 → #c9ccd2` 底 + 深灰双环）
   - ② 深红琥珀棱镜（`#2a1215 → #7c261f → #e87a48` 底 + 亮米色三角与暗圆）
   - ③ 朱红炭黑折扇（`#d8431b → #7a1b0d` 底 + 炭黑四分之一圆扇 + 淡杏圆点）
   - ④ 苔绿光学透镜（`#d4e3b8 → #6e8655 → #1e281a` 底 + 深绿胶囊框与双浅绿圆）
   - ⑤ 石墨银双菱（`#e3e4e2 → #a2a6a1` 底 + 炭黑菱形套银白内菱）

## 四阶段滚动驱动曲线（只动 transform 与 opacity）

滚动进度 `p = clamp(scrollY / (track.offsetHeight - vh), 0, 1)`，用 `requestAnimationFrame` 合并渲染，`resize` 时重新测量每个 `.slot` 相对舞台的中心坐标：

- **阶段 1（`p: 0 → 0.28`）**：引导块 `.intro` 在 `0 → 0.22` 内用 cubic-out 上移 `-56px` 并淡出至 `0`；5 张卡片从底边错峰升至视口垂直中心（每张错峰 `0.03`，单卡行程 `0.16`，cubic-out）。
- **阶段 2（`p: 0.28 → 0.56`）**：5 张卡片用 cubic-in-out 同步等比缩放到 `slotSize / cardSize`（`60px`），并水平汇聚到屏幕正中排成紧凑一行（间距 `4px`，移动端 `3px`）。
- **阶段 3（`p: 0.56 → 0.76`）**：5 张小图块以 `0.015` 错峰、单卡 `0.14` 行程（cubic-in-out），从居中紧凑条精准飞向各自对应的 `.slot` 中心坐标并停靠。
- **阶段 4（`p: 0.74 → 0.94`）**：5 段文字按确定性乱序 `[0, 3, 1, 4, 2]`，每隔 `0.036` 依次在 `0.065` 区间内由 `opacity: 0` 淡入到 `1`。

## 响应式、参数与减动降级

- `≤ 760px`：引导块 `top: 38%; gap: 20px`；展示标题 `clamp(26px, 8.2vw, 44px); line-height: 1.15`；行内槽缩小到 `28×28px`、圆角 `5px`。
- 支持 URL 参数 `?p=0.92`：加载时锁定该进度值直接渲染舞台（保持 `scrollY = 0`、不调用 `window.scrollTo`，保证首屏与无头截图可见；用户实际滚动超过 2px 后再解除锁定恢复滚动驱动）。
- `prefers-reduced-motion: reduce`：取消 `900vh` 固定滚动，退回自然纵向流；直接把 5 张 SVG 嵌进各自 `.slot`，引导块与完整展示标题立即可见（`opacity: 1`），隐藏浮动层，无位移与缩放动画。
