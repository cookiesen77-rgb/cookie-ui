# Prompt · 优惠券粒子消散（Coupon dissolve）

> 技法参考 Bencho Finds「Coupon dissolve」（原设计 Mehran，https://bencho.dev/finds/aethermaker-coupon-dissolve）：只借鉴「点击全息打孔优惠券后自左向右粒子消散、720 颗全息星尘沿 S/C 形三次贝塞尔彗尾弧线飞向总价、凝结为迷你券标并驱动总价数字滚轮降价、顶部替换为绿色锯齿印章已用横幅」的编排与时序；品牌、券码、地址与双主题配色全部自拟，代码自写，MIT。

做一张 360 宽的结账卡片：顶部是可点选的横向全息打孔优惠券条，中段是配送地址与 Standard / Express 单选卡，底部是 Total 总价与 Place order 胶囊主钮。点击任一张优惠券后，券面自左向右擦除并化为 720 颗全息星尘微粒，沿优雅弧线横贯配送卡飞入总价左侧，凝结成一枚迷你打孔券标，同时总价竖向滚轮降至折后金额、淡入绿色节省提示、顶部券条切换为可撤销的绿色已用横幅。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600;700`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次文字对比度均 ≥ 4.5:1。
- 粒子叠加画布 `<canvas class="fx-canvas" width="0" height="0">` 覆盖整张卡片（`position: absolute; inset: 0; pointer-events: none; z-index: 20`），通过 `ResizeObserver` 按实时宽高 × `devicePixelRatio` 同步缓冲区。
- `@media (prefers-reduced-motion: reduce)` 下跳过粒子飞散与数字滚轮，点击优惠券后直接进入已用终态。

## 结构、尺寸与原创文案
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 14px;`。
- 结账卡片 `.sheet`：`position: relative; width: min(360px, calc(100vw - 28px)); border-radius: 24px; padding: 18px 20px 16px; overflow: hidden;`（高约 `358px`，在 `640×400` 视口上下留白充足且不裁切）。
- **1. 优惠券区（Coupons）**：
  - 标题行高 `20px` 两端对齐：左 `Coupons`（`600 14px/20px; -0.01em`），右 `Add a coupon`（`500 12px/18px`，次色；点击可展开行内输码框）。
  - 槽位 `.coupon-slot`：`position: relative; height: 50px; margin-top: 10px;`。
  - **券条 `.coupon-strip`**：`position: absolute; inset: 1px 0; display: flex; align-items: center; gap: 10px; overflow: hidden; mask-image: linear-gradient(to right, #000 84%, transparent 100%);`。横排 3 张 `132×48` 几何真打孔 SVG 全息券（外圆角 `10`，距左 `84px` 顶/底各挖半径 `4px` 半圆缺口，竖向虚线 `x=84`）：
    - 左侧 `84px`（`padding-left: 10px`）：小标 `kivo`（`500 8px/10px; opacity: 0.62`）+ 粗体券码（`700 12px/15px; -0.02em`）；右侧 `48px` 居中折扣（`600 12px/15px`）；全息箔底 + 斜向金属高光 + 深墨字 `#16171a`。
    - 3 张券数据与底色渐变：
      - 第 0 张：`KIVO70` / `70%`（`#f0d6e4 → #f5e4d6 → #d8f2e8 → #ddd8f7 → #f2d3ec`）
      - 第 1 张：`KIVO50` / `50%`（`#e5ddfb → #dcd4fa → #ebe6fe → #d3cdf8 → #e7defc`）
      - 第 2 张：`KIVO25` / `25%`（`#ebedf2 → #e2f0ec → #f2f3f6 → #e5e7f2 → #f0e7f1`）
  - **已用横幅 `.applied-banner`**（与券条同位叠加，`height: 50px; border-radius: 14px; padding: 0 11px 0 12px; display: flex; align-items: center; gap: 10px`）：左 `24×24` 八瓣圆润绿色锯齿印章 SVG 内嵌对勾，中 `<CODE> applied`（`600 13px/17px`）+ `<PCT>% off · −$<SAVED>`（`500 11.5px/15px`，绿色强调），右 `26×26` 圆形 `×` 移除钮。
- **2. 配送区（Delivery）**：
  - `margin-top: 15px;`。标题行左 `Delivery`（`600 14px/20px`），右 `Change`（`500 12px/18px`，主文字色；点击切换预设地址）。
  - 地址行（`margin: 4px 0 0; font-size: 12px; line-height: 17px`）：`Home,`（`600` 主色）+ ` 48 Crosby Street, New York NY 10012`（`400` 次色）。
  - 配送单选框 `.delivery-box`（`margin-top: 9px; border-radius: 14px; overflow: hidden`），`role="radiogroup"` 两行各高 `46px`、`padding: 0 12px`、行间 `1px` 分隔线：
    - 选项 0（默认选中）：`17×17` 实心圆环+`8.5px` 实心圆点 + `Standard`（`500 12.5px/16px`）& `3–5 business days`（`400 11px/14px`，次色）+ 右 `Free`（`500 12.5px`）。
    - 选项 1：空心圆环 + `Express` & `1–2 business days` + 右 `$12.00`（`500 12.5px; tabular-nums`）。切换配送方式实时重算并滚动更新总价。
- **3. 底部结算栏（Footer）**：
  - `margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line-soft); display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 55px;`
  - 左侧总价列：
    - `Total`（`400 11px/14px`，次色）。
    - `.total-row`（`margin-top: 2px; height: 24px; display: flex; align-items: center;`）：左为 `.mini-slot`（默认宽 `0`，凝结展开为 `58px`，内含 `50×19` 迷你打孔全息券标，标 `KIVO70` / `70%`）+ 滚动总价 `.price-roller`（`700 20px/24px Inter; -0.02em; tabular-nums`；基准价 `$148.00`，用 `KIVO70` 后为 `$44.40`）。
    - 节省行 `.savings`（`height: 15px; margin-top: 2px; 500 11px/15px`，绿色，已用态显示 `You save $103.60`）。
  - 右侧主钮 `.order-btn`：`height: 42px; padding: 0 22px; border-radius: 999px; font: 600 13.5px/18px Inter;` 文案 `Place order`。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；卡片 `#ffffff`，阴影 `0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(23,24,26,0.07)`；焦点环 `#2231dd`。
  - 主文字 `#141518`，次文字 `#585c66`（> 6.5:1）；配送盒底 `#fafafb`，描边 `rgba(23,24,26,0.10)`，分隔线 `rgba(23,24,26,0.08)`，单选选中 `#141518` / 未选 `#7c808b`。
  - 已用横幅 `#f2f4f6`，印章 `#16a34a`（白对勾），节省绿 `#15803d`（> 5.0:1）；主按钮底 `#141518` 字 `#ffffff`。
  - 粒子色板：`['#6941f5', '#0ea5e9', '#df46a3', '#10b981', '#8b5cf6', '#ec4899', '#2563eb', '#6366f1']`。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；卡片 `#0b0b0e`，阴影 `0 18px 44px rgba(0,0,0,0.62), inset 0 0 0 1px rgba(255,255,255,0.10)`；焦点环 `#8f98ff`。
  - 主文字 `#f5f5f7`，次文字 `#9b9ea8`（> 6.7:1）；配送盒底 `#111216`，描边 `rgba(255,255,255,0.11)`，分隔线 `rgba(255,255,255,0.08)`，单选选中 `#ffffff` / 未选 `#6b6e78`。
  - 已用横幅 `#1b1c22`，印章 `#6ee79c`（深绿对勾 `#0a2615`），节省绿 `#6ee79c`（> 9.5:1）；主按钮底 `#ffffff` 字 `#111113`。
  - 粒子色板：`['#ffffff', '#e9d5ff', '#bae6fd', '#fbcfe8', '#a7f3d0', '#c4b5fd', '#f9a8d4', '#93c5fd']`。

## 确定性粒子时间线（总长 `2250ms`）
使用 `Mulberry32(42)` 确定性随机生成 `720` 颗粒子（`36×20` 网格微扰铺满被点券矩形，归一化坐标 `u0, v0 ∈ [0, 1]`），单帧渲染函数 `renderAt(tMs, couponIdx)` 同时服务实时交互与 URL 定格：
1. **`0–560ms` 券面自左向右消散**：被点券 `clip-path: inset(0 0 0 ${wipe * 100}%)` 擦除（`t ≥ 560ms` 完全不可见，其余券留原位直到 `1740–2040ms` 淡出）。
2. **S/C 形三次贝塞尔粒子彗尾流**：
   - 起飞时刻 `tStart = u0 * 480 + jitterA * 50 + dustLag`（18% 概率附加 `0–115ms` 尾尘延迟），飞行时长 `dur = 940 + jitterB * 240`。
   - 归一化进度 `p = clamp((tMs - tStart) / dur, 0, 1)`，曲线参数 `s = easeInOutCubic(p)`。
   - 贝塞尔控制点（卡片坐标系 `W × H`）：
     - `P0 = (ticketLeft + u0 * ticketW, ticketTop + v0 * ticketH)`
     - `P1 = (W * 0.65, H * 0.36)`（从消散券位向右下方优雅扬起，掠过 `KIVO50` 左下与地址行）
     - `P2 = (W * 0.56, H * 0.77)`（穿过配送卡中右区域，弧形弯向左下角）
     - `P3 = (totalRowLeft - 3 + u0 * 24, totalRowCenterY - 7 + v0 * 14)`（精准收口到总价 `$148.00` 左侧）
   - 沿法线方向施加 `(lateralOffset * 13.5 + sin(s * 9 + phase) * 2.6) * sin(s * π)` 柔美宽度展开（中段舒展、首尾收束），其中约 6.5% 为带柔和径向光晕的亮四芒星点，其余为 `0.6–1.6px` 圆点微粒。
3. **`1350–1750ms` 迷你券标凝结**：`.mini-slot` 宽度展开至 `58px`，`50×19` 迷你全息券自左向右揭示。
4. **`1600–2080ms` 总价竖向数字滚轮 + 节省行**：每位 `0–9` 竖条错峰 `35ms` 带轻微模糊滚至折后金额，下方 `You save $103.60` 在 `1720–2060ms` 淡入上浮 `6px → 0`。
5. **`1800–2220ms` 顶部已用横幅显形**：点击 `×` 可平滑收起横幅与迷你券标，将总价滚回原价并恢复券条。

## 截图与 URL 参数
- 封面截图使用视口 `640×400`、`query: "?dissolve=840"`：精确冻结在 `t = 840ms`——第 0 张券（`KIVO70`）已消散、`KIVO50` 与右端渐隐的 `KIVO25` 仍在顶部，完整的 720 颗全息星尘呈饱满 C 形彗尾弧线从 `KIVO50` 左下掠过地址与配送卡中段直抵底部 `$148.00` 总价左侧。
- 支持 `?dissolve=<ms>` 定格任意毫秒、`?applied=0|1|2` 定格已用终态、`?idle` 定格初始态。
