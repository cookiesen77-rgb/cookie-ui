# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `3d-book-carousel-reading-mode` 的透视 CSS 3D 书脊变形书架与两阶段阅读展开（`preserve-3d` 六面体几何、RAF 相机平滑插值、书脊→封面无缝旋转变形、上升→140° 翻盖双阶段阅读模式）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一个透视 CSS 3D 书架轮播与两阶段翻盖阅读模式（3D Book Carousel Reading Mode）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter:wght@400;500;600;700&display=swap`。

## 视觉与尺寸 Token
- 页面锁定整屏无滚动，白底 `#ffffff`、主色 `#1a1a1a`；左上角（`top: 40px; left: 40px`）衬线标 `ARC`（`20px`），右上角（`top: 40px; right: 40px`）`INDEX`（`12px / 500`）。
- 居中书名标题位于 `bottom: calc(4% + 400px)`，`14px / 400 / uppercase / letter-spacing: 3px`，进入阅读模式时以 `0.5s ease` 上移 `-10px` 淡出。
- 底部进度条位于 `bottom: 40px` 居中，`200px × 2px`（`<= 900px` 缩至 `140px`），宽度实时映射 `currentScroll / (n - 1) * 100%`。
- 右上固定 `44×44` 圆形描边关闭钮（阅读模式显示），内部两条 `1px` 细线旋转 ±45° 组成 `×`，悬停时以 `0.4s cubic-bezier(0.16, 1, 0.3, 1)` 旋转至 135°/45°。

## 3D 书架几何（13 本差异化书脊宽度与高度）
- 场景 `.bc-scene` 设 `perspective: 3000px`（`<= 600px` 降为 `2000px`）；轨道 `.bc-track` 锚定在 `bottom: 4%; left: 50%`，启用 `transform-style: preserve-3d`。
- 内置 13 本书（初始居中索引 `7`：`VISIBLE SIGNS`，深蓝 `#192041`，宽 `240px`，书脊宽 `15–70px`、书高 `280–380px` 不等，部分带轻微 idle `rotZ`）。所有封面用自绘内联 SVG 几何版式图（含期号、几何主图形与标题），不引入任何外链图片。
- 每本书由 6 个 3D 面组成（`backface-visibility: hidden`）：
  1. **封面铰链（`transform-origin: left center`）**：外封面（含斜向光影叠加层）+ 灰色内封（`rotateY(180deg) translateZ(1px)`）。
  2. **扉页（`translateZ(spineW/2 - 1)`）**：翻开封面后露出，居中排 `Selected Work` 小眉标、衬线书名与 `20px` 细横线。
  3. **封底**（`rotateY(180deg) translateZ(spineW/2)`）。
  4. **书脊**（`rotateY(-90deg)`，带左右内阴影模拟弧面，竖排翻转书名）。
  5. **右 / 顶 / 底书口**：`repeating-linear-gradient` 2px/3px 纸页纹理，底面附落地投影。

## RAF 运动学与两阶段阅读展开
- **帧循环**：`current += (target - current) * 0.08`；每本书按距中心距离计算 `openness = max(0, 1 - |i - current|)` 并经 `smoothstep` 得 `eo`。
  - 书宽随中心度从 `spineW` 平滑过渡到 `240px`（`GAP = 80px`）；相机 X 在相邻书中心间线性插值。
  - 每本书应用 `rotateY((1 - eo) * 90deg)`（边缘呈书脊、居中转正封面）、`translateZ(eo * 60px)`、`scale(1 + eo * 0.05)`、书脊亮度 `brightness(0.6 + eo * 0.4)`。
- **交互**：滚轮、鼠标/触控拖拽、方向键左右浏览；点非居中书自动滚至居中，点居中书进入阅读模式；Esc 或点关闭钮退出阅读模式。
- **两阶段阅读模式**：`openness[i]` 以 `0.06` 速率缓动 `0→1`：
  - Phase 1（`0→0.5` 上升）：`z += 150px`、`y += -120px`。
  - Phase 2（`0.5→1.0` 翻盖）：`x += 120px`（视觉居中），封面铰链旋转 `rotateY(-140deg)` 露出扉页。

## 响应式、主题与无障碍
- 跟随 `prefers-color-scheme: dark` 提供深色画布；矮视口（`max-height: 460px`）等比缩放轨道让完整书架与标题居中呈现。
- `prefers-reduced-motion: reduce` 跳过缓动与上升阶段，直接切换目标位置与打开态。
- 支持 URL 参数 `?open=1` 直接展示打开的阅读模式。
