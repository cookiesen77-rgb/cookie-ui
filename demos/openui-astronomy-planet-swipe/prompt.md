# 天文星体轨道变形切换器（Astronomical 3D Planet Morph Switcher）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Astronomy 3D Planets Morph`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1881/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文 100% 中性化星体观测站品牌文案，严禁出现任何原厂品牌或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：
  - `--aps-font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`
  - `--aps-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 页面顶部含 6 枚 `.aps-sr-only` 字重预热节点（`Inter` 400/500/600/700 + `JetBrains Mono` 400/500），并在脚本启动时调用 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。全局写 `[hidden] { display: none !important; }`。

## 2. 双主题色板与深空观测视窗

全部 CSS 类名使用 `.aps-` 前缀，全部 CSS 自定义属性使用 `--aps-` 前缀。按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（严禁 `?scheme=`）与 `?static=1`，脚本同时监听 `matchMedia('(prefers-color-scheme: dark)')` 变化并重绘 Canvas。宇宙视窗内部保持深空黑底（`--aps-space-bg: #04060C; /* theme: fixed */`），外框与舞台随浅/深主题平衡适配：

- **浅色舞台 (`light`)**：`--aps-bg: #E7ECF3`、`--aps-frame-bg: #F5F7FB`、`--aps-frame-border: rgba(15, 23, 42, 0.11)`、`--aps-frame-inner: rgba(255, 255, 255, 0.85)`、`--aps-focus-ring: #38BDF8`，多层低透明阴影 `0 28px 64px -18px rgba(15, 23, 42, 0.22), 0 10px 24px -8px rgba(15, 23, 42, 0.10), 0 1px 3px rgba(15, 23, 42, 0.08)`。
- **深色舞台 (`dark`)**：`--aps-bg: #05070C`、`--aps-frame-bg: #0D111A`、`--aps-frame-border: rgba(255, 255, 255, 0.12)`、`--aps-frame-inner: rgba(255, 255, 255, 0.06)`、`--aps-focus-ring: #7DD3FC`，深空投影 `0 34px 80px -16px rgba(0, 0, 0, 0.86), 0 12px 30px -10px rgba(0, 0, 0, 0.64)`。
- **星体联动色彩变量（随当前视图插值实时更新）**：`--aps-accent`、`--aps-title-start`、`--aps-title-end`、`--aps-title-glow`。

## 3. 页面布局与精确几何

- **居中舞台 `.aps-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: clip;`
- **精密外框 `.aps-frame`**：`width: 100%; max-width: 688px; padding: 6px; border-radius: 32px;`（同心圆角：`外 32px - 6px = 内 26px`）。
- **深空观测视窗 `.aps-viewport`**：`position: relative; width: 100%; height: 432px; border-radius: 26px; background: var(--aps-space-bg); overflow: hidden; touch-action: pan-y; cursor: grab;`（`≤ 540px` 窄屏下高 `468px`、顶部信息栏纵排防溢出）。
  - 全铺 HiDPI `<canvas class="aps-canvas">` + 顶底柔和暗角遮罩 `.aps-vignette`。
  - **顶栏 `.aps-topbar`**（`padding: 16px 20px 0`）：左为发光状态点 + `EPHEMERIS · J2000`（`JetBrains Mono 500 10px`，`letter-spacing: 0.14em`）；右为等宽轨道遥测 `.aps-telemetry`（`LAT` / `DIST` / `PHASE` 三组指标以 `1px × 10px` 细竖线分隔，`JetBrains Mono 10.5px`）。
  - **中上部联动历书时钟 `.aps-ephemeris`**（`top: 38px`，居中）：
    - 副标题 `.aps-subtitle`（`Inter 600 10.5px`，`letter-spacing: 0.17em`，大写，取 `--aps-accent`）。
    - 主时钟 `.aps-clock`：`08:42`（`Inter 700 42px; line-height: 1; letter-spacing: -0.04em; tabular-nums;`）采用纵向渐变文字填充（`--aps-title-start → --aps-title-end`）与星体色晕阴影；右侧 `UTC` 单位绝对定位于 `left: calc(100% + 7px); bottom: 4px;` 保证 `08:42` 严格光学居中。
  - **底部悬浮胶囊与分页坞 `.aps-dock`**（`bottom: 14px`，`gap: 9px`）：
    - 控件行 `.aps-controls-row`（`gap: 8px`）：左/右 `30×30` 圆形毛玻璃翻页按钮 `.aps-nav-btn`（带 `::before` 扩展热区 `inset: -6px`、细尖角箭头光学偏移 `±0.5px`、按压 `scale(0.92)`）；中间 `32px` 高悬浮胶囊 `.aps-pill`（内含 `8px` 发光星体色点 + 视图名 `Inter 600 13px` + 竖线分隔的 `1 / 5` 索引 `JetBrains Mono 500 10px`）。
    - 分页圆点 `.aps-dots`（`role="tablist"`，5 枚 `6×6` 按钮，选中项平滑展开为 `22px` 宽星体强调色发光胶囊）。

## 4. 5 组星体视图数据与确定性程序化 Canvas 2D 渲染

全部纹理与星空由固定种子 PRNG（Mulberry32）与 3D 格点值噪声 fBm（球面坐标无接缝采样）在启动时离屏一次性预渲染生成，主 Canvas 按 `devicePixelRatio`（上限 3）绘制：

| idx | 视图名 | 副标题 | LAT | DIST | PHASE | 主题色 `--aps-accent` | 标题渐变起止 RGB |
|---:|---|---|---|---|---|---|---|
| 0 | `Terra` | `BLUE MARBLE · ORBITAL VIEW` | `24.8° N` | `1.00 AU` | `88.4%` | `rgb(86, 212, 255)` | `[232,248,255] → [98,200,248]` |
| 1 | `Terra Detail` | `LOW ORBIT · HORIZON LIMB` | `18.2° N` | `420 KM` | `94.1%` | `rgb(255, 198, 108)` | `[255,246,224] → [244,186,104]` |
| 2 | `Luna` | `SELENOGRAPHIC · MARE RELIEF` | `11.4° S` | `384K KM` | `76.2%` | `rgb(212, 222, 238)` | `[245,248,254] → [164,178,202]` |
| 3 | `Sol System` | `HELIOCENTRIC · ECLIPTIC MAP` | `0.0° ECL` | `30.1 AU` | `100.0%` | `rgb(255, 206, 114)` | `[255,249,230] → [246,176,72]` |
| 4 | `Ringed Giant` | `GAS GIANT · RING PLANE` | `19.6° S` | `9.54 AU` | `91.8%` | `rgb(242, 184, 104)` | `[255,243,218] → [222,154,78]` |

**核心渲染细则**：
1. **三层视差星空（种子 `20261225`，320 颗星）**：纯黑 `#04060C` 底叠加中心向透明衰减的星体氛围径向晕（终点色必须同 RGB `alpha=0` 防混合暗环）+ 斜向 `-0.34 rad` 淡银河尘带 + 远/中/近三层星点（视差系数 `18 / 42 / 76`，近层亮星带十字星芒）。
2. **`Terra`（`380×380` 球面离屏缓存，`rad = 0.468 * size`，绘制尺寸 `drawSize = r / 0.468`）**：5 层域扭曲 fBm 大陆与平滑反走样海岸线，深海蓝宝石色到浅海青绿大陆架、翡翠绿洲与金赭高原、极地冰盖、带微阴影的涡旋云层、海洋 Blinn-Phong 高光、暗面城市暖金微光，以及 `Fresnel^2.5` 青色大气边缘散射。
3. **`Terra Detail`（`540×540` 高清近景缓存）**：从 `Terra` 切换至 `Terra Detail` 时不淡出替换，而是通过连续相机缩放变形将同一颗地球由居中球体（`r = 0.268·minDim, cy = 0.562·h`）平滑放大并下沉为低轨弯曲地平线（`r = max(0.54·w, 0.86·minDim), cy = 1.215·h`），叠加顶缘金橙与青色晨昏日出光晕。
4. **`Luna`（`380×380` 缓存，种子 `90210`）**：84 枚多尺度程序化陨石坑（凹碗与微凸环形山边缘）叠加低频玄武岩月海与高地银白风化层，沿光照方向做有限差分高度斜率浮雕明暗与 5 处主坑辐射纹，边缘保留锐利无大气明暗界线。
5. **`Sol System`（实时矢量 HiDPI）**：倾角压扁比 `0.76` 的 8 条极细同心椭圆轨道与行星尾迹弧线、140 粒小行星带微点（种子 `441122`）、中心炽白金日冕与十字星芒，及 8 颗带发光晕圈的行星标记（含 Terra 微月与 Saturn 迷你倾斜光环）。
6. **`Ringed Giant`（`380×380` 扁球体 + `540×540` 极坐标冰环离屏缓存）**：略扁气态巨行星（`0.96 / 1.06`）沿 `-0.30 rad` 倾角分布 11 档暖奶油/金赭/焦赭纬向急流带、低纬反气旋椭圆风暴与赤道环影；光环分**三遍深度绘制**（后半环裁剪于球体之后 → 球体本体 → 前半环裁剪于球体之前），压扁比 `0.295`、外径 `2.38·r`，内含暗淡 C 环、高密细纹 B 环、暗色 Cassini 缝、A 环、Encke 缝与外缘 F 环，并在右后象限投射真实行星本影。

## 5. 弹簧物理、手势与零空转门禁

- 使用可中断二阶弹簧（刚度 `k = 190`、阻尼 `d = 24`）驱动连续视图位置 `pos ∈ [0, 4]`，同步驱动星体变形、星空视差、顶栏色系渐变与底部胶囊切换。
- 支持水平指针拖拽（两端带 `0.28` 橡皮筋阻力，短拖取消回弹、快甩提交翻页）、滚轮/触控板防抖切换、点击圆点或左右钮，以及完整键盘操作（`ArrowLeft` / `ArrowRight` / `Home` / `End` / `1–5`）。
- 初始静止、`?static=1`、弹簧收敛（`|target - pos| < 0.0006 && |vel| < 0.0006`）及 `prefers-reduced-motion: reduce` 下严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?view=<0..4>`（默认 `4` 展示 `Ringed Giant`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&view=4&static=1`，深色主题。
