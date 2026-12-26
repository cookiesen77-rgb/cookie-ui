# 指针追踪 ASCII 光谱按钮（Interactive ASCII Matrix Button）

极简浅灰舞台正中的一枚纯黑大胶囊按钮（`Start Building`）：静止态克制内敛，无多余发光；当指针靠近或悬停按钮时，按钮外缘绽放随指针流动的多光谱虹彩光晕，内部 60fps HTML5 Canvas 浮现由等宽字符阶梯（`. : - = + *`）组成的动态双正弦波浪点阵并随指针形成径向聚光，白色文案后方以柔和暗核遮罩确保极高可读性，按压触发 `scale(0.97)` 弹性回馈与径向 ASCII 能量涟漪。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 `<link>` 加载 Google Fonts），完整还原以下全部结构、精确尺寸、色表、Canvas 算法与 URL 确定性截图参数。

---

## 1. 字体与合规约束

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 加载：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`
- 放置 `1px` 不可见预热节点覆盖 `Inter 400 / 500 / 600` 与 `JetBrains Mono 400 / 500`，确保 `document.fonts` 全部五组字重报告 `loaded`。
- 字体栈严格限定为：
  - `--asb-font: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
  - `--asb-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace;`
- 所有自定义类名使用 `.asb-*`，所有 CSS 变量使用 `--asb-*`。

---

## 2. 配色与深浅双主题

支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（兼认 `?scheme=light|dark`）覆盖 `document.documentElement.dataset.theme`。

### 浅色主题（默认）
- `--asb-bg: #EBEBEB`
- `--asb-pill-bg: #050507`、`--asb-pill-fg: #FFFFFF`
- `--asb-pill-border: rgba(255, 255, 255, 0.08)`
- `--asb-pill-shadow: 0 8px 24px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.08)`
- `--asb-focus: #2563EB`、`--asb-hint-fg: #6E6E76`

### 深色主题
- `--asb-bg: #0C0C0F`
- `--asb-pill-bg: #050507`、`--asb-pill-fg: #FFFFFF`
- `--asb-pill-border: rgba(255, 255, 255, 0.14)`
- `--asb-pill-shadow: 0 12px 32px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.4)`
- `--asb-focus: #60A5FA`、`--asb-hint-fg: #8E8E9A`

---

## 3. 精确构图与多层结构（基准视口 `640×400`）

- **舞台 `.asb-stage`**：`min-height: 100svh; width: 100%; display: grid; place-items: center; padding: 24px 16px; background: var(--asb-bg); overflow: clip;`
- **包裹容器 `.asb-wrap`**：`position: relative; display: inline-flex; align-items: center; justify-content: center; isolation: isolate;`
- **外层虹彩光晕容器 `.asb-aura`**：`position: absolute; inset: -30px; border-radius: 999px; pointer-events: none; z-index: 0; filter: blur(13px);`，内含铺满 `100% × 100%` 的 `<canvas class="asb-aura-canvas">`（扩展内边距 `auraPad = 30px`，宽 `btnW + 60`、高 `btnH + 60`）。
- **主胶囊按钮 `.asb-btn`**（`<button type="button">`）：
  - `position: relative; z-index: 1; width: 420px; height: 124px; padding: 0 36px; border-radius: 999px; border: none; background: var(--asb-pill-bg); color: var(--asb-pill-fg); box-shadow: var(--asb-pill-shadow); overflow: hidden; cursor: pointer;`
  - 伪元素 `::before` 绘制 `1px solid var(--asb-pill-border)` 胶囊细边（`z-index: 4`）；
  - `.is-pressed` 按压缩放 `transform: scale(0.97)`（`120ms cubic-bezier(0.22, 1, 0.36, 1)`）；`:focus-visible` 叠加 `0 0 0 3px var(--asb-bg), 0 0 0 5px var(--asb-focus)` 焦点环；
  - 内部由下至上三层：
    1. `<canvas class="asb-canvas">`（`position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1`）；
    2. 文字保护暗核 `.asb-scrim`（`position: absolute; width: 286px; height: 72px; border-radius: 999px; z-index: 2; background: radial-gradient(ellipse at center, rgba(5, 5, 7, 0.94) 46%, rgba(5, 5, 7, 0.72) 72%, rgba(5, 5, 7, 0) 100%);`）；
    3. 主文案 `<span class="asb-label">Start Building</span>`（`position: relative; z-index: 5; font: 500 34px/1 var(--asb-font); letter-spacing: -0.022em; color: #FFFFFF; text-shadow: 0 1px 10px rgba(0, 0, 0, 0.65);`）。
- **窄屏适配（`@media (max-width: 480px)`）**：按钮收缩为 `width: min(312px, calc(100vw - 48px)); height: 92px;`，文字 `25px`，暗核 `210×54px`，保证 `390×844` 零横向溢出。

---

## 4. 双 Canvas 光谱与 ASCII 波浪渲染算法

两个 Canvas 均按 `dpr = Math.min(window.devicePixelRatio || 1, 3)` 缩放。

### A. 统一 6 段循环光谱色板与坐标映射
- `PALETTE`（RGB）：`[0,194,255]`（电光青）→ `[59,130,246]`（钴蓝）→ `[139,92,246]`（紫罗兰）→ `[236,72,153]`（亮玫红）→ `[251,146,60]`（珊瑚橙）→ `[253,224,71]`（暖金）。`samplePalette(u)` 对 `u` 取 `[0,1)` 循环并用 `smoothstep` 插值相邻色标。
- `spectralCoord(nx, ny, px, py, phase)`：
  - `dy = ny - 0.5`
  - `uCool = 0.04 + nx * 0.38 - dy * 0.06`
  - `uWarm = 0.76 - nx * 0.54 + dy * 0.09`
  - `wWarm = smoothstep(0.19, 0.41, px)`、`wRight = smoothstep(0.60, 0.90, px)`
  - 返回 `uCool + (uWarm - uCool) * wWarm + wRight * (nx - 0.25) * 0.52 + (phase - 2.65) * 0.06`。

### B. 外层虹彩光晕 `.asb-aura-canvas`
- 当 `energy > 0.004` 时，增益 `auraGain = (darkTheme ? 0.96 : 0.88) * energy`。
- 沿胶囊轮廓均匀采样 `56` 个周长点 `(bx, by)`，对每点计算归一化坐标 `(nx, ny)` 与指针椭圆距 `distPtr = hypot((nx - px) * 1.15, (ny - py) * 0.65)`、`focus = smoothstep(0.92, 0.04, distPtr)`、`tail = 0.14 + 0.86 * focus^1.35`、`alpha = auraGain * tail * 0.42`，在 `(pad + bx, pad + by)` 绘制半径 `18 + focus * 17` 的三段径向渐变圆（中心 `alpha * 1.35`、中段 `0.55` 处 `alpha * 0.55`、外缘 `0`）。
- 在离指针最近的胶囊边缘点叠加一枚半径 `44px` 的白芯光谱焦点光斑（`0`: `rgba(255,255,255, 0.55*auraGain)`、`0.35`: `focalRgb @ 0.52*auraGain`、`1`: 透明）。

### C. 内层 ASCII 波浪矩阵与同源内轮廓 `.asb-canvas`
1. 底色填充 `#050507`。当 `energy <= 0.004` 直接返回纯净纯黑胶囊。
2. **内缘柔光**：沿胶囊周长采样 `44` 点，以 `rimAlpha = energy * (0.06 + 0.36 * focus^1.3)` 绘制半径 `20 + focus * 14` 的光谱径向柔光。
3. **ASCII 点阵**：
   - 字符阶梯 `CHARS = [' ', '.', ':', '-', '=', '+', '*']`；
   - 网格步长 `stepX = 9.5`、`stepY = 10.5`（居中排布于按钮内），字体 `500 10.5px "JetBrains Mono", ui-monospace, monospace`，居中对齐；
   - 跳过距胶囊内壁 `wallDepth < 3.2` 的点；
   - 双正弦波浪场：`wave = 0.5 + 0.35 * sin(col * 0.28 - t * 2.4 + sin(row * 0.55 + t * 1.1) * 1.4) + 0.15 * cos(col * 0.17 + row * 0.42 + t * 1.6)`；
   - 径向聚光 + 边缘余辉：`ellDist = hypot((nx - px) * 1.18, (ny - py) * 0.68)`、`spotCore = smoothstep(0.88, 0.06, ellDist)`、`edgeRing = smoothstep(26, 4, wallDepth) * 0.28`、`spot = max(0.22 * spotCore + 0.12, min(1, spotCore * 0.88 + edgeRing))`；
   - 文字暗核遮罩：`lx = (nx - 0.5) / 0.275`、`ly = (ny - 0.5) / 0.235`，当 `lx^2 + ly^2 < 1.65` 时按 `0.05 + 0.95 * smoothstep(0.42, 1.45, sqrt(lDist2))` 压暗字符透明度；
   - 字符索引：`floor(clamp(wave * (0.38 + 0.68 * spot) + rippleBoost * 0.45, 0, 0.999) * CHARS.length)`；透明度：`clamp(((wave * 0.78 + 0.22) * spot * energy + rippleBoost * 0.55) * textMask * smoothstep(3.0, 7.5, wallDepth) * 1.18, 0, 0.98)`；颜色取 `samplePalette(spectralCoord(nx, ny, px, py, t) + (wave - 0.5) * 0.06)` 并在波峰处轻微提白（`lift = clamp(spotCore * wave * 0.32 + rippleBoost * 0.45, 0, 0.55)`）。
4. **分段光谱内描边**：沿缩进 `1px` 的胶囊内轮廓采样 `84` 段弧线，`lineWidth = 2.1`，每段按 `segAlpha = energy * (0.08 + 0.84 * focus^1.25)` 与 `spectralCoord` 着色，使胶囊边缘锋利透亮。

---

## 5. 交互状态机与降级规则

- **120px 邻近预热 + 悬停全亮**：指针距按钮外缘 `< 120px` 时以 `0.14 + 0.24 * prox^2` 柔和预热光晕；移入按钮内 `targetEnergy = 1`；移出平滑衰减至 `0`（指数平滑追踪指针与能量，时间相位 `phase += dt * 1.15`）。
- **按压与触屏**：`pointerdown` 添加 `.is-pressed`（`115ms` 恢复）并发射一道径向扩展波纹（`radius += dt * 1.85, decay *= exp(-4.6 * dt)`）；触屏点击后点亮 `900ms` 再自然熄灭。
- **键盘无障碍**：`:focus-visible` 自动点亮能量；`Enter`/`Space` 触发按压反馈与波纹。
- **`prefers-reduced-motion: reduce`**：冻结时间流动与波纹缩放，仅保留柔和能量淡入淡出。

---

## 6. URL 确定性截图参数

- `?active=1`（或 `true`）：页面载入即锁定静态高亮态（`energy = 1`，禁用自动漂移），确保截图逐像素可复现。
- `?px=0..1&py=0..1`：指定归一化指针坐标（默认 `px = 0.44, py = 0.58`）。
- `?phase=<number>`：指定静态波浪相位（默认 `2.65`）。
- `?theme=light|dark`（兼认 `?scheme=light|dark`）：强制浅/深主题。
- **主封面参数**：`?active=1&px=0.44&py=0.58`，封面视口 **`640×400`**（输出 `1280×800`）。
