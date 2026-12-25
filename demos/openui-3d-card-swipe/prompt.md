# 3D 圆柱卡片轮播（3D Cylindrical Card Swipe Wheel）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `3D Card Swipe Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0978/DESIGN.md`）的公开视频与可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名、金融品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `JetBrains Mono`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;`
- 含 `.sr-only` 六档字重预热节点（Inter 400/500/600/700 + JetBrains Mono 400/500）与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。含全局 `[hidden] { display: none !important; }`。

## 2. 双主题色板

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义，并挂载 `matchMedia('(prefers-color-scheme: dark)')` 变化监听。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。类名前缀 `.csw-`。

**浅色 (`light`)**：
- `--bg: #ECEEF3`、`--bg-radial: radial-gradient(72% 58% at 50% 42%, rgba(255, 255, 255, 0.85) 0%, rgba(236, 238, 243, 0) 100%)`
- `--fg: #141720`、`--fg-muted: #525A6B`、`--fg-subtle: #667085`
- `--control-bg: rgba(255, 255, 255, 0.82)`、`--control-bg-hover: #FFFFFF`、`--control-bg-disabled: rgba(255, 255, 255, 0.42)`、`--control-fg: #181C26`、`--control-fg-disabled: #9AA2B2`、`--control-border: rgba(15, 23, 42, 0.11)`
- `--dot-idle: rgba(20, 23, 32, 0.22)`、`--dot-hover: rgba(20, 23, 32, 0.45)`、`--dot-active: #141720`
- `--pill-status-bg: rgba(255, 255, 255, 0.78)`、`--pill-status-border: rgba(15, 23, 42, 0.09)`、`--focus-ring: #2563EB`
- `--card-shadow-active: 0 28px 54px -16px rgba(15, 23, 42, 0.34), 0 8px 20px -6px rgba(15, 23, 42, 0.18)`

**深色 (`dark`)**：
- `--bg: #07080D`、`--bg-radial: radial-gradient(64% 52% at 50% 44%, rgba(56, 72, 128, 0.19) 0%, rgba(7, 8, 13, 0) 100%)`
- `--fg: #F3F5FA`、`--fg-muted: #9AA3B6`、`--fg-subtle: #788299`
- `--control-bg: rgba(255, 255, 255, 0.07)`、`--control-bg-hover: rgba(255, 255, 255, 0.13)`、`--control-bg-disabled: rgba(255, 255, 255, 0.03)`、`--control-fg: #EEF2FA`、`--control-fg-disabled: #4D5568`、`--control-border: rgba(255, 255, 255, 0.12)`
- `--dot-idle: rgba(243, 245, 250, 0.24)`、`--dot-hover: rgba(243, 245, 250, 0.50)`、`--dot-active: #F3F5FA`
- `--pill-status-bg: rgba(255, 255, 255, 0.05)`、`--pill-status-border: rgba(255, 255, 255, 0.10)`、`--focus-ring: #60A5FA`
- `--card-shadow-active: 0 32px 64px -14px rgba(0, 0, 0, 0.78), 0 10px 24px -6px rgba(0, 0, 0, 0.56)`

## 3. 页面布局与精确几何

- **居中舞台 `.csw-stage`**：`min-height: 100vh; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px; background-color: var(--bg); background-image: var(--bg-radial); overflow-x: clip;`
- **主容器 `.csw-shell`**：`width: 100%; max-width: 760px; display: flex; flex-direction: column; align-items: center; gap: 16px;`
- **顶部状态胶囊 `.csw-header`**：`height: 28px; padding: 0 12px; border-radius: 9999px; gap: 10px;`，左 `STUDIO PASSES`（`11px; font-weight: 600; letter-spacing: 0.14em; padding-left: 0.14em;`），中 `3×3px` 圆点，右等宽序号 `03 / 05`（`JetBrains Mono 500`, `11px`, `tabular-nums`）。
- **3D 圆柱舞台 `.csw-viewport` / `.csw-track`**：`.csw-viewport` 宽 `100%`、高 `364px`（`<= 520px` 降为 `344px`），`touch-action: pan-y; cursor: grab; user-select: none;`；内部 `.csw-track` 设置 `perspective: 1100px; perspective-origin: 50% 50%;`（保持默认扁平堆叠、不设 `preserve-3d`，由每张卡片的 `z-index = round(100 - |d| * 20)` 严格控制前后遮挡，杜绝侧翼卡片 3D 穿模）。底部中央置 `340×32px` 柔化地影 `.csw-floor-shadow`。
- **单张通行证卡片 `.csw-card`**：
  - 桌面 `256×340px`、`border-radius: 22px`、`padding: 18px 20px`（`<= 520px` 降为 `236×318px`、`border-radius: 20px`、`padding: 16px 18px`）；绝对定位居中并以 `margin-top: -170px; margin-left: -128px;` 对齐中轴。
  - 外层双效叠加：倾角联动金属箔光泽层 `.csw-card-sheen`（`115deg` 线性高光带，随卡片位移角度平移 `translate3d(-clampedD * 42%, 0, 0)`）与景深压暗层 `.csw-card-shade`（`#05060A`，透明度 `min(0.64, |d|^1.1 * 0.28)`），配合 `::after` 内发丝金属描边环。
  - 内部自上而下 5 区：
    1. 顶栏 `.csw-card-top`：左等宽 `PASS 01..05`（`10px`），右圆角标签 `ED · 26`（`9.5px`, `height: 20px`）。
    2. 中央几何徽章 `.csw-emblem`（`height: 112px`，`108×108` 原创内联 SVG 精密几何纹章，无 emoji）。
    3. 标题区 `.csw-title-block`：居中全大写类别眉标（`9.5px; font-weight: 600; letter-spacing: 0.16em;`）+ 主标题（`20px; font-weight: 700; letter-spacing: -0.025em;`）。
    4. 结构化元数据行 `.csw-meta`（顶 1px 发丝分隔线，双列 `1fr auto`）：左 `ACCESS` + 权益地名，右 `SERIAL` + 右对齐等宽编码（`JetBrains Mono 500`, `11px`）。
    5. 底部按钮区 `.csw-card-foot`：高对比胶囊钮 `.csw-cta`（`height: 30px; padding: 0 14px 0 16px; border-radius: 9999px; font-size: 11px; font-weight: 600;`），深色卡面用 `#F5F7FC` 白底黑字、陶瓷白卡面用 `#141720` 黑底白字；点击当前居中卡片的按钮可切换 `Select Pass` ↔ `Pass Active` 激活态。
- **底部导航控制条 `.csw-controls`**（`height: 36px; gap: 14px;`）：
  - 左/右 `34×34px` 圆形翻页钮 `.csw-nav-btn`（箭头做 `±0.5px` 光学居中偏移；首尾端禁用去阴影降对比）。
  - 中央 5 枚分页圆点 `.csw-dots`（`gap: 6px`）：未选中 `7×7px` 圆形，当前项平滑拉长至 `24×7px` 胶囊；用 `::before { inset: -11px -4px; }` 扩展点击热区。

## 4. 五张工作室通行证卡组数据（默认居中 `index=2`）

| idx | variant | 材质色板 | Title | Eyebrow | Access | Serial | 几何 SVG 徽章 |
|---:|---|---|---|---|---|---|---|
| 0 | `nocturne` | 黑曜紫 `#2E1F5E → #151128 → #0B0916` | `Nocturne Pass` | `EVENING ACCESS` | `Gallery Late Hours` | `NCT-014` | 同心轨道环 + 弦月日蚀 + 子午刻度 |
| 1 | `solstice` | 暖铜琥珀 `#562E19 → #26150E → #130B08` | `Solstice Edition` | `SEASONAL EXHIBITION` | `Pavilion Terrace` | `SLS-028` | 日晷双框菱形星盘 + 暖金中心盘 |
| 2 | `atelier` | 钴蓝午夜 `#1E3259 → #101A31 → #0A0F1D` | `Atelier Tier` | `STUDIO MEMBERSHIP` | `Main Wing & Salon` | `ATL-035` | 等轴六边形棱柱建筑线框 + 银蓝节点 |
| 3 | `meridian` | 暖白陶瓷 `#FAF8F3 → #ECE8DF → #E0DBD0` | `Meridian Access` | `CURATORIAL ACCESS` | `Archive Vault` | `MRD-042` | 石墨墨线经纬仪球体 + 琥珀定点标记 |
| 4 | `kinetic` | 墨绿碳纤 `#15403A → #0D2421 → #081413` | `Kinetic Archive` | `RESEARCH ARCHIVE` | `Motion & Print Lab` | `KNT-059` | 四层递旋圆角方阵隧道 + 翡翠中心点 |

## 5. 3D 圆柱变换与物理弹簧交互

- 对每张卡片相对当前连续位置 `pos` 的偏移 `d = i - pos`（夹限 `[-2.6, 2.6]`）：
  - `tx = clampedD * stepX - sign(d) * |clampedD|^1.72 * outerCompress`（桌面 `stepX = 172`, `outerCompress = 28`；`<= 460px` 按视口宽自适应缩至 `max(106, w * 0.30)`）
  - `ty = |clampedD|^1.35 * 6.5`
  - `tz = -|clampedD|^1.12 * 124`
  - `rotateY = clamp(clampedD * 28, -56, 56)deg`（居中 `0°` 端正，左右两侧沿圆柱外弧向景深偏转）
  - `rotateZ = clamp(clampedD * 2.1, -6, 6)deg`、`scale = max(0.70, 1 - |clampedD| * 0.105)`
- **物理弹簧与可中断手势**：
  - 弹簧参数固定为 `k = 260, d = 24, m = 0.9`；支持水平指针拖拽、边缘橡皮筋阻力（越界按 `over / (1 + over * 2.1) * 0.82` 压缩）、基于近 95ms 采样的速度甩动惯性（`|vel| >= 1.15` 进一档、`>= 4.4` 进两档，短拖 `< 0.28` 取消回弹）、滚轮/触控板横滑（220ms 节流）、点击侧翼卡片平滑切换、按钮与分页点点击，以及 `ArrowLeft` / `ArrowRight` / `Home` / `End` 全键盘导航。任何动画中途再次拖动或按键立即打断并从当前位置无缝接管。
- **严格零空转门禁**：初始同步渲染、弹簧收敛（`|pos - target| < 0.0008 && |vel| < 0.004`）、`?static=1` 及 `prefers-reduced-motion: reduce` 下均严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?index=<0..4>`（默认 `2`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&index=2&static=1`。
