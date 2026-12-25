# 玻璃材质球滑块（Glass Slider）

极简画廊级横向雕塑材质球滑块（技法复刻 Bencho Finds · *Glass slider*，原设计 Dev）：在纯白无缝展台（深色主题下为静谧炭黑 `#101012`）上横向排布 5 颗棚拍雕塑材质球（`assets/sphere-1.webp`～`assets/sphere-5.webp`）。中央焦点球保持 `144px` 完整正圆清晰呈现；两侧相邻球体随距中心距离通过动态 8 节点 SVG Bézier `<clipPath>` 平滑收腰变形为有机横向花生轮廓（并叠加微幅材质拉伸与高光过渡），再次滑入中央时回弹复原为饱满正圆。

---

## 1. 构图与克制信息层级（基准 `640×400`）

整页无任何多余 HUD、无伪手机框、无准星环、无光学遥测数字、无分页圆点按钮、无 `<kbd>` 页脚，由居中单列 `.gsl-stage`（`width: min(520px, 92vw)`）组成三层极简画廊构图：

1. **顶部细微眉标 `.gsl-eyebrow`**：左对齐于版心参考线，左侧一枚轻量中性编号胶囊 `.gsl-badge`（`01`～`05`，`tabular-nums` 等宽数字），右侧 `13.5px` 克制短句 `Tactile forms in motion`。
2. **中央横向变形滑轨 `.gsl-viewport`**：承载 5 颗 `<img>` 雕塑材质球（每颗均具完整语义 `alt`），两侧边缘采用 CSS `mask-image` 柔化出入。支持水平拖拽（含端点橡皮筋阻尼与甩动速度投影）、滚轮/触控板、点击两侧球体以及键盘 `←` / `→` / `Home` / `End` / `1–5`。
3. **底部编排说明 `.gsl-caption`**：与顶部眉标共左对齐基线，`max-width: 340px`，主段落（`14px` 炭黑）描述当前材质，次段落（`13.5px` 柔和中性灰）轻声提示操作，切换焦点球时柔和平滑淡入淡出。

---

## 2. 形态变形与弹簧物理

- **动态 Bézier 形态插值**：8 节点对称三次贝塞尔路径在正圆（`morph = 0`）与收腰双瓣花生（`morph = 1`）之间按 `smoothstep(0.08, 0.94, |d|)` 连续插值，写入 `<clipPath clipPathUnits="objectBoundingBox">` 及同路径微细边缘描边。
- **固定步长阻尼弹簧**：`k = 210`、`d = 24`、`dt = 1/240`，可随时中断接管；收敛后立即注销 `requestAnimationFrame`，静止态及 `?static=1` 下严格 `0` 空转 `rAF`。
- **双主题与无障碍**：仅读取 `?theme=light|dark` 并兼容 `prefers-color-scheme: dark`，深色模式下通过紧凑圆形裁切与柔和内暗晕消除白底边；提供 `:focus-visible` 焦点环并遵循 `prefers-reduced-motion: reduce`。
