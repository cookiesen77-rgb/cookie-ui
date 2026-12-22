# Prompt · 3D 折射玻璃胶囊液滴开关（3D Glass Capsule Toggle）

> 技法复刻：借鉴「天幕蓝渐变空间中的 3D 透明玻璃胶囊壳、解析外/内腔折射求交与影棚灯带高光、双球耦合弹簧平滑并集 `smin` 黏性沙漏液滴开关（青苹果绿 ↔ 暖琥珀 ↔ 樱桃莓红）及无万向锁 360° 四元数自由轨道旋转」的几何着色与物理交互；全部着色器与代码从零自写，MIT。

做一个铺满视口的纯净 3D 折射玻璃胶囊开关（3D Glass Capsule Toggle）：一枚晶莹剔透、带清晰菲涅尔双线轮廓与影棚条形柔光箱高光的 3D 透明玻璃胶囊悬浮在通透天蓝渐变空间中，内部封装一颗饱满顺滑的黏性液态水滴。点击胶囊（或按 `Space`/`Enter`）切换开关时，前导液球以高刚度弹簧率先冲向对侧、尾球以低刚度弹簧滞后追随，经多项式平滑并集 `smin` 与内腔平滑裁切 `smax` 拉出一条紧绷圆滑的**黏性沙漏液桥**，色相从鲜润青苹果绿（左端 `ON`）平滑过渡至樱桃莓红（右端 `OFF`），落位伴随轻微体积挤压与胶囊本体微弹反冲；按住拖拽可基于四元数无万向锁 360° 轨道旋转（松手带柔和角动量阻尼），滚轮或 `+`/`-` 平滑缩放，`R` 键复位默认视角。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`），并用隐藏占位或 `document.fonts.load` 确保 400/500/600 全部 `loaded`。
- 字体回退栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`。
- CSS 变量只用 `--bg-top`、`--bg-mid`、`--bg-bot`、`--focus-ring`、`--focus-glow`、`--font-sans`；支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（`?theme=` 优先于系统主题）。
- 保持画面 100% 纯净无多余面板/文字遮挡；通过居中透明 `<button class="capsule-focus-proxy" role="switch" aria-checked="true" aria-label="3D glass capsule liquid switch">` 与 `aria-live="polite"` 区域实现完整无障碍支持（`:focus-visible` 显现 `2.5px solid var(--focus-ring)` 圆角焦点环）；悬停胶囊切 `cursor: pointer`，空白处 `cursor: grab`，拖拽时 `cursor: grabbing`。
- `@media (prefers-reduced-motion: reduce)` 下关闭拖后惯性与过渡延迟，切换直接落位。
- `1440×900` 与 `390×844` 深浅双主题严格零横向溢出，浏览器控制台 `0` 报错。

## 精确 3D 相机、天幕配色与 WebGL 着色器参数
- **画布与相机**：
  - 全屏 `<canvas>`（`dpr = Math.min(window.devicePixelRatio || 1, 2)`，上下文开启 `preserveDrawingBuffer: true` 保证按需静止渲染帧稳定保留），优先 WebGL2 并兼容 WebGL1。
  - 像素归一化坐标 `ndc = (fragCoord - 0.5 * uRes) / min(uRes.x, uRes.y)`，相机位于 `roW = vec3(0.0, 0.0, uCamDist)`，透视视线 `rdW = normalize(vec3(ndc, -1.92))`（焦距 `1.92`）。
  - 胶囊旋转用四元数 `quatFromEulerYXZ(yaw, pitch, roll)`（顺序 `qY * qX * qZ`）转 `mat3 uRot`（局部到世界），相机射线变换至胶囊局部空间：`ro = (roW * uRot) / uScale`、`rd = normalize(rdW * uRot)`。
  - **2×2 旋转网格超采样抗锯齿**：先用扩张胶囊包围壳 `R_OUT + 0.035` 做快速早期剔除（纯天空像素直接采样天幕返回），命中区域按 `(+0.125,+0.375), (-0.375,+0.125), (+0.375,-0.125), (-0.125,-0.375)` 四子像素均值渲染。
- **双主题天幕渐变 `sampleSkyScreen(uv)`**（`y = clamp(uv.y, 0.0, 1.0)`，WebGL 底部 `y=0` 到顶部 `y=1`）：
  - **浅色主题（`uDark = 0.0`）**：底 `vec3(0.498, 0.710, 0.988)`（`#7fb5fc`）→ 中 `vec3(0.306, 0.588, 0.980)`（`#4e96fa`）→ 顶 `vec3(0.145, 0.490, 0.965)`（`#267ef6`），按 `mix(bot, mid, smoothstep(0.0, 0.56, y))` 再 `mix(..., top, smoothstep(0.46, 1.0, y))`。
  - **深色主题（`uDark = 1.0`）**：底 `vec3(0.118, 0.247, 0.451)`（`#1e3f73`）→ 中 `vec3(0.075, 0.165, 0.322)`（`#132a52`）→ 顶 `vec3(0.043, 0.098, 0.200)`（`#0b1933`）。
- **胶囊外壳与内腔精确尺寸（沿局部 X 轴）**：
  - 外玻璃壳：半柱长 `L_OUT = 0.74`，外半径 `R_OUT = 0.50`（总长宽比 `2.48 : 1`）。
  - 内空腔：半柱长 `L_IN = 0.715`，内半径 `R_IN = 0.463`。
  - 使用**解析射线-胶囊求交** `intersectCapsuleX(ro, rd, L, R)`（分别求解柱面 `y²+z²=R²` 与左右半球 `(-L,0,0)/(+L,0,0)` 的 `[tMin, tMax]`），先求外玻璃入点 `pOut` 与法线 `nOut`，再以 `IOR = 1.15`（`refract(rd, nOut, 1.0 / 1.15)`）折入内腔 `innerHit`。
- **内部黏性 Metaball 液滴 SDF**：
  - 双球沿局部 X 轴位于 `uX1`（前导球，半径 `uR1`）与 `uX2`（拖尾球，半径 `uR2`），轴向体积守恒微挤压 `q.x /= uSquash; q.yz *= sqrt(uSquash);`。
  - 平滑并集 `smin(d1, d2, uBlendK)`（标准二次多项式 `h = clamp(0.5 + 0.5*(b-a)/k, 0, 1); mix(b,a,h) - k*h*(1-h)`），再与内腔 `sdCapsuleX(p, L_IN, R_IN - 0.004)` 做平滑交集 `smax(dBlob, dCav, 0.024)`，使贴壁端饱满贴合半球内壁、拉伸腰部顺滑连续。
  - 在 `[t0, t1]` 区间做 34 步有界球面追踪 + 4 步二分精修求精确液面交点 `pLiq` 与四面体法线 `nLiq`。
  - **动态半径与融合公式**（`span = |x1 - x2|`, `stretch = min(1, span / 1.02)`）：
    - `uR1 = 0.39 - 0.065 * stretch`（前导球略纤细）
    - `uR2 = 0.39 + 0.055 * stretch`（尾球饱满贴壁）
    - `uBlendK = 0.36 + 0.26 * stretch`
- **液滴与玻璃光学着色**：
  - **液滴色板**：
    - 青苹果绿（`ON`, `uColorMix = 0`）：`greenBase = vec3(0.510, 0.760, 0.140)`、`greenWarm = vec3(0.680, 0.890, 0.220)`、`greenDark = vec3(0.225, 0.395, 0.062)`。
    - 樱桃莓红（`OFF`, `uColorMix = 1`）：`redBase = vec3(0.765, 0.205, 0.320)`、`redWarm = vec3(0.885, 0.355, 0.455)`、`redDark = vec3(0.365, 0.078, 0.145)`。
    - 局部微渐变 `localTint = clamp(uColorMix + pLiq.x * 0.045 * (1.0 - abs(2.0 * uColorMix - 1.0)), 0.0, 1.0)`；主光方向 `keyDir = normalize(vec3(-0.42, 0.58, 0.69))`，包裹漫射 + 边缘体吸收暗化（`mix(0.65, 1.03, pow(liqNdv, 0.38))`）。
  - **液滴窗格清漆高光 `sampleDropletWindow(pLiq, nLiqW)`**：在法线空间 `vec2(nLiqW.x + 0.34, nLiqW.y - 0.08) / vec2(0.10, 0.22)` 构造圆角矩形柔光窗高光，并乘以凹陷细腰自遮蔽 `mix(1.0, smoothstep(0.22, 0.33, length(pLiq.yz)), clamp(span / 0.85, 0.0, 1.0))` 消除细腰正中杂点；以 `mix(liqCol, vec3(0.98, 0.995, 1.0), specAmt)` 叠纯白高光防偏黄。
  - **玻璃外壳与影棚灯带反射**：
    - 折射天空底色叠加微弱边缘玻璃暗带（`shellRimDark`）与内腔左端盖弯月折痕反光（`innerCrescent`）。
    - 外壁主圆柱柔光灯带：`cylMask = 1.0 - smoothstep(0.64, 0.90, abs(pLocal.x))`，`bandY = 1.0 - smoothstep(0.092, 0.168, abs(nLocal.y + 0.11))`，`frontFace = smoothstep(0.32, 0.74, nW.z)`；左半球竖向窗弧 `vec2(nW.x + 0.48, nW.y - 0.02) / vec2(0.085, 0.25)`；顶部冠缘微光 `smoothstep(0.80, 0.96, nW.y)`；整体按 `mix(col, vec3(0.97, 0.99, 1.0), outerSoftbox * 0.40)` 混合。
    - 菲涅尔 `fresnel = pow(1.0 - ndv, 3.3)` 与锐利外轮廓 `crispRim = smoothstep(0.23, 0.02, ndv)` 按 `mix(col, vec3(0.95, 0.98, 1.0), fresnel * 0.50 + crispRim * 0.26)` 叠加，边缘按穿透厚度 `smoothstep(0.0, 0.085, outerHit.y - tEnter)` 柔滑抗锯齿。

## 弹簧物理、交互与 URL 参数
- 固定步长 `dt = 1/240`：端点 `REST_POS = 0.72`；前导球 `headSpring`（`k = 215, c = 20.5`）、拖尾球 `tailSpring`（`k = 92, c = 16.0`）、点击反冲缩放 `pulseSpring`（`k = 380, c = 22`，点击时注入初速 `v = -1.65`）。
- 切换颜色进度按中心位移 `rawU = clamp((0.5*(x1+x2) + 0.72) / 1.44, 0, 1)` 经 `smoothstep(0.12, 0.88, rawU)` 过渡，初段保留鲜绿/鲜红再平滑跨过暖琥珀。
- 交互：点击胶囊（拖拽总位移 `< 6px` 且命中胶囊屏幕投影段）立即切换开关，可中途打断反向折返；拖拽任意位置以 `0.0072 rad/px` 增量四元数自由轨道旋转，松手每帧 `* 0.92` 阻尼滑行；滚轮缩放 `camDist ∈ [2.6, 7.4]`；键盘支持 `Space`/`Enter` 切换、方向键旋转、`+`/`-` 缩放、`R` 重置。
- **截图与 URL 参数**：
  - 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?state=stretch"`（默认浅色天蓝渐变舞台）：直接定格优雅 3/4 倾斜的玻璃胶囊（`yaw = -0.32, pitch = 0.15, roll = -0.21, camDist = 4.68`），内部鲜亮青苹果绿黏性液滴正从左端向右端拉伸过桥（`x2 = -0.64` 饱满左尾球、`x1 = +0.36` 纤细右前导球、`colorMix = 0.04`、`uSquash = 1.0`），清晰展示宽幅横向玻璃柔光灯带、左端弯月反射与顺滑无杂点的沙漏液桥。
  - 另支持 `?state=on`（左端静止青绿）、`?state=off`（右端静止樱桃红）、`?state=vertical`（`yaw = -0.22, pitch = 0.12, roll = -1.50, camDist = 4.85, x1 = 0.42, x2 = -0.58, colorMix = 0.34` 竖直下拉拉伸态）及 `?theme=light|dark`。
