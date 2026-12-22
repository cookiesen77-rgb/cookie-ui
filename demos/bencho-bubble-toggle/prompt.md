# Prompt · 虹彩气泡折射开关（Bubble Glass Toggle）

> 技法参考 Bencho Finds「Bubble Toggle」（原设计 Cristian Javier，`https://bencho.dev/finds/crisjav-bubble-toggle`）：只借鉴「按压/切换时肥皂泡滑块膨胀溢出轨道 + 凸透镜实时折射绿/灰分界线与 RGB 色散 + 薄膜干涉虹彩边缘 + 曲面 2×2 窗格高光反射」的光学与弹簧编排；文案与代码全部自写，MIT。

做一个单文件 HTML，舞台正中展示一个极具触感与光学质感的虹彩气泡开关：按下或点击时，透明肥皂泡滑块膨胀超出轨道上下缘，滑过绿/灰分界线时像凸透镜一样将直线分界弯曲成饱满的 S 形弧线并伴随虹彩边缘与弯弧窗格反光；支持点击切换、跟手拖拽与键盘操作。

## 公共约定
- 单文件 HTML，除 Google Fonts `<link>` 外零外部依赖；`<head>` 加载 `Inter:wght@400;500`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 双主题配色（文字对比度 ≥ 4.5:1）：
  - **浅色（默认）**：`--stage: #f3f3f4; --on: #17181a; --muted: #575b63; --track-on: #3cda57; --track-off: #d7d7d9; --focus: #2231dd`。
  - **深色（`prefers-color-scheme: dark`）**：`--stage: #111113; --on: #f4f4f6; --muted: #9398a3; --track-on: #2cc94c; --track-off: #2c2d31; --focus: #8f98ff`。
- 舞台居中纵向 flex（`gap: 10px`），无卡片外框。画布下方一行极克制的辅助说明：`On · Click or drag bubble`（关闭态为 `Off · Click or drag bubble`，`Inter 400 12px/18px; color: var(--muted)`，其中 `On`/`Off` 为 `500` 字重、`color: var(--on)`）。桌面 `1440`、组件 `640`、手机 `390` 均无横向溢出。
- 弹簧写法：`a = k·(目标 − x) − c·v`，固定小步长积分，所有弹簧停稳后停止 `requestAnimationFrame`；`prefers-reduced-motion: reduce` 时跳过膨胀与弹性过渡，直接落到目标态。

## 几何与比例
- 外层容器 `width: min(360px, calc(100vw - 24px)); aspect-ratio: 360 / 220`（逻辑画布 `360×220`，按 `devicePixelRatio` 渲染，初始 `width="0" height="0"` 并在 `ResizeObserver` 中更新），为膨胀溢出的气泡与柔和阴影留足四周余量、绝不裁切。
- **轨道（Track，居中）**：宽 `230px`，高 `100px`，全圆角胶囊（半长 `65px`、半径 `50px`）。底层为灰色关闭轨（`--track-off`），其上覆盖一条随进度 `colorFront`（`0 → 1`）从左端向右伸展的**圆头绿色开启胶囊**（`--track-on`，半径同为 `50px`，左圆心固定在 `-65px`，右圆心从 `-82px` 平滑扫至 `+65px`）——正是这个**半圆形圆头绿色前沿**与气泡上下穹顶的垂直折射共同塑造出饱满自然的 S 形/弯月形绿灰分界！
- **气泡滑块（Bubble Capsule）**：
  - **静止态（`inflate = 0`）**：宽 `136px`，高 `86px`（半径 `43px`，距轨道上下左右各内缩 `7px`）；关闭态中心在轨道中心左 `-47px`，开启态在右 `+47px`。
  - **膨胀态（`inflate = 1`）**：宽 `194px`，高 `138px`（半径 `69px`），**显著超出轨道上下缘各 `19px`**，呈饱满晶莹的大肥皂泡胶囊。
  - 拖拽滑动时随水平速度微幅横向拉伸（最多 ±9%）、纵向略收（35% 比例）。

## 原生 WebGL2 光学着色器（附 Canvas 2D 降级）
单张全屏四边形片段着色器完成轨道 + 气泡合成（WebGL2 不可用时平滑降级到 Canvas 2D 多层渐变渲染）：

1. **底层轨道采样 `sampleTrackOnly(p)`（不含外部阴影）**：
   - 用胶囊 SDF `sdCapsuleX(p, 65.0, 50.0)` 精确绘制 `230×100` 轨道；绿色填充也用同半径 `50px` 的**圆头胶囊**（左圆心 `-65px`，右圆心 `rightCapX = mix(-82.0, 65.0, colorFront)`），以 `1.25px` 抗锯齿平滑带宽叠在 `--track-off` 上；轨道外返回舞台底色 `--stage`。
   - **关键**：气泡的柔和外部接触阴影只叠在气泡之外的背景层 `bg` 上，**绝不把阴影混进 `sampleTrackOnly` 被玻璃内部折射**，从而保证气泡内部灰色半区保持明亮通透的浅乳白玻璃质感（不发灰发闷）。
2. **气泡 3D 穹顶法线场**：
   - 计算像素 `p` 到当前气泡胶囊的 SDF `dBub` 与归一化径向深度 `rho = clamp(1 + dBub / bubRadius, 0, 1)`（中心脊线 `0`、边缘 `1`）。
   - 解析梯度 `g = normalize(grad(dBub))` 与穹顶高度 `h = sqrt(max(0, 1 - pow(rho, 2.15)))`，构造 3D 表面法线 `N = normalize(vec3(g * pow(rho, 1.28) * 1.18, max(h, 0.14)))`。
3. **凸透镜折射与 RGB 色散（核心视觉）**：
   - 气泡内部像素按 `offset = N.xy * (15.5 + 20.5 * inflate) * pow(rho, 1.78)` 偏移采样纯净的 `sampleTrackOnly`，并做 RGB 分通道色散：
     - `R` 取 `p - offset * 1.11`、`G` 取 `p - offset * 1.00`、`B` 取 `p - offset * 0.89`。
   - 因为绿色前沿本身是半径 `50px` 的向右圆弧（在 `?mid` 时 `colorFront = 0.44`、`rightCapX ≈ -17px`，右弧顶点位于 `x ≈ +33px`），叠加气泡上下穹顶的垂直折射拉伸后，绿/灰分界在气泡内**天然呈现饱满的 S 形弯弧**：正中明显向右凸鼓约 `15–18px`、靠近上下边缘优雅向左收拢回折！
   - 在绿/灰分界折射色差边缘（`edgeDisp = length(sOuter - sInner)`）叠加柔和的暖金/青白微晕；整颗气泡内部叠加清透的焦散提亮（`+0.038 * (1 - 0.5 * rho) + 0.032 * N.y`），使右侧灰区如通透乳白肥皂泡般晶莹明亮，不沉暗发闷。
4. **肥皂泡薄膜干涉虹彩（Thin-Film Iridescence）**：
   - 掠射菲涅尔项 `fresnel = pow(1 - clamp(N.z, 0, 1), 2.35)`；取整周期角相位 `phase = fresnel * 5.2 + atan(N.y, N.x) + bubCenter.x * 0.012 + rho * 2.0`，计算细腻且清晰的薄膜干涉虹彩 `irid = mix(vec3(0.95, 0.97, 1.0), 0.5 + 0.5 * cos(phase + vec3(0, 2.094, 4.188)), 0.70)`（顶部偏粉紫、右侧偏青绿、底部偏浅金，白底上清晰轻盈不寡淡）。
   - 按 `0.28 * fresnel`（灰区）/ `0.20 * fresnel`（绿区）混入虹彩并加 `0.09 * fresnel` 边缘辉光；叠加顶部丝滑弧光脊线、底部柔和反弹光及约 `1.5px` 珍珠白内边缘高光轮廓。
5. **小巧精致的双曲 2×2 窗格高光反射**：
   - 分别在气泡左、右两端圆弧球冠上通过 3D 反射向量投射小巧的 **2×2 十字窗格高光**（**严格控制为精致角标尺寸，切勿画成大块窗格**）：
     - **左上主窗格**：紧贴左上圆弧内缘斜倾弯曲，整体宽高仅占气泡宽度的 **`9–12%`**（约 `18×12px`），洁白锐利（约 `0.92` 不透明度）。
     - **右下副窗格**：对称位于右下圆弧内缘，更小巧，仅占气泡宽度的 **`6–8%`**（约 `13×9px`），半透明柔和（约 `0.56` 不透明度）。
6. **像素级抗锯齿**：气泡与轨道边界均用约 `1.2px` `smoothstep` 平滑混合，无锯齿。

## 弹簧与交互编排
- 四组联动状态量：
  - `pos`（`0` 关 ↔ `1` 开）：点击切换 `k = 210, c = 20`；拖拽跟手 `k = 520, c = 32`。
  - `inflate`（`0` 静止 ↔ `1` 膨胀）：按下即升至 `1`（`k = 360, c = 24`）；单击翻转状态后保持膨胀跨过中段（约 `340ms`）再平滑收回到 `0`（`k = 300, c = 24`）。
  - `colorFront`（绿/灰分界线 `0` ↔ `1`）：以稍柔和的弹簧（`k = 165, c = 21`）追随 `pos`，形成微小相位差，使分界线在气泡内部滑出明显的折射波。
  - 精细指针悬停（`@media (hover: hover) and (pointer: fine)`）：微膨至 `inflate = 0.08`。
- 拖拽：按下气泡后横向拖动 `> 4px` 进入跟手拖拽模式，可任意来回拖看实时折射；松手按 `pos + vx * 0.12 >= 0.5` 吸附开/关态。
- 键盘无障碍：透明 `<button role="switch" aria-checked="true|false" aria-label="Bubble glass toggle">` 精准覆盖 `230×100` 轨道区域，支持 `Space` / `Enter` 切换，`:focus-visible` 显示 `2px solid var(--focus)` 胶囊外环（`outline-offset: 6px`）；状态变化写入 `aria-live="polite"`。

## 截图定格参数
- 默认加载（无参数）：静止开启态（`checked = true, pos = 1, colorFront = 1, inflate = 0`）。
- `?checked=0`：静止关闭态（`pos = 0, colorFront = 0, inflate = 0`）。
- `?mid`（**封面截图参数**，视口 `640×400` 2× 输出 `1280×800`）：定格在标志性过渡中段折射态（`checked = true, pos = 0.56, colorFront = 0.44, inflate = 1.0`）——气泡饱满膨胀至 `194×138` 上下超出绿色/灰色轨道，左侧露出一小段绿色圆端、右侧露出一小段灰色圆端，气泡内部左侧明亮翠绿、右侧晶莹透灰，中间绿/灰分界被凸透镜折射成明显的 S 形弯弧，气泡外沿带柔和粉紫/青金虹彩光圈，左上与右下可见清晰 2×2 窗格反光，下方文案显示 `On · Click or drag bubble`。
- `?pos=0.4&front=0.55&inflate=1`：支持分别指定任意定格位置、分界线与膨胀度。
