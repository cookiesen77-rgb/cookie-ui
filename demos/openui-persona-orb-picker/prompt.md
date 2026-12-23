# AI 光球角色五官形变选择器（Persona Orb Carousel Picker）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标、零 emoji），参考 `21ar/open-ui` 条目 `Personality Picker Dark Mode Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/2202/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 含 `.sr-only` 四档字重预热节点与脚本启动 `document.fonts.load(...)`。

## 2. 颜色令牌（深色招牌 + 浅色同等达标）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 与 `?static=1`。类名前缀 `.pop-`。

**深色 (`dark`)**：
- `--bg: #0D0F13`、`--surface: #15171D`、`--surface-elev: #1E212B`、`--border: rgba(255, 255, 255, 0.09)`
- `--fg: #F5F7FA`、`--fg-muted: #9BA3B4`、`--fg-subtle: #6E7688`
- `--quote-bg: rgba(28, 31, 40, 0.88)`、`--quote-border: rgba(255, 255, 255, 0.11)`、`--quote-shadow: 0 10px 26px -6px rgba(0, 0, 0, 0.50)`
- `--pill-bg: rgba(255, 255, 255, 0.06)`、`--pill-border: rgba(255, 255, 255, 0.09)`
- `--nav-bg: rgba(255, 255, 255, 0.08)`、`--nav-hover: rgba(255, 255, 255, 0.14)`
- `--cta-bg: #2F3442`、`--cta-hover: #3B4152`、`--cta-fg: #F8FAFC`
- `--dot: rgba(255, 255, 255, 0.24)`、`--dot-active: #FFFFFF`、`--ambient-alpha: 0.29`
- `--focus-ring: rgba(147, 197, 253, 0.50)`、`--shadow: 0 2px 10px rgba(0, 0, 0, 0.45), 0 24px 48px -14px rgba(0, 0, 0, 0.65)`

**浅色 (`light`)**：
- `--bg: #F2F4F8`、`--surface: #FFFFFF`、`--surface-elev: #F5F7FB`、`--border: rgba(15, 23, 42, 0.09)`
- `--fg: #0F172A`、`--fg-muted: #4B5565`、`--fg-subtle: #7B8496`
- `--quote-bg: rgba(255, 255, 255, 0.92)`、`--quote-border: rgba(15, 23, 42, 0.10)`、`--quote-shadow: 0 8px 22px -6px rgba(15, 23, 42, 0.12)`
- `--pill-bg: #F1F4F9`、`--pill-border: rgba(15, 23, 42, 0.08)`
- `--nav-bg: rgba(15, 23, 42, 0.06)`、`--nav-hover: rgba(15, 23, 42, 0.11)`
- `--cta-bg: #111827`、`--cta-hover: #1F2937`、`--cta-fg: #FFFFFF`
- `--dot: rgba(15, 23, 42, 0.20)`、`--dot-active: #0F172A`、`--ambient-alpha: 0.17`
- `--focus-ring: rgba(37, 99, 235, 0.42)`、`--shadow: 0 2px 6px rgba(15, 23, 42, 0.05), 0 20px 44px -14px rgba(15, 23, 42, 0.12)`

## 3. 页面布局与精确几何

- **居中舞台 `.pop-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.pop-card`**：`width: 100%; max-width: 392px; padding: 18px 22px 18px; border-radius: 26px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; text-align: center; user-select: none;`
  - **顶层氛围光 `.pop-ambient`**：`position: absolute; top: -64px; left: 50%; width: 300px; height: 230px; margin-left: -150px; border-radius: 9999px; opacity: var(--ambient-alpha);`，径向渐变色随轮播位置在 4 角色 RGB 间实时插值。
  1. **顶标题 `.pop-heading`**：`Choose assistant style`（`14px; font-weight: 600; line-height: 1.3; letter-spacing: -0.01em;`）。
  2. **轮播舞台 `.pop-carousel`**（`width: 100%; height: 176px; position: relative; margin-top: 6px; cursor: grab; touch-action: pan-y; display: flex; flex-direction: column; align-items: center;`）：
     - 左右半透明圆形翻页钮 `.pop-nav-btn`（`28×28`, `top: 56px`, `left: 2px` / `right: 2px`, `backdrop-filter: blur(8px)`, 边缘项禁用 `opacity: 0.28`）。
     - **4 枚光球槽 `.pop-orb-slot`**（`top: 16px; left: 50%; width: 112px; height: 112px; margin-left: -56px;`）：按 `offset = i - pos` 计算 `translate3d(offset * 144px, 0, 0) scale(max(0.52, 1 - min(1.2, |offset|) * 0.32))`、`opacity: max(0, 1 - |offset| * 0.74)`、`blur(min(5, |offset| * 4)px)`，使左右相邻光球在两侧柔和露边。每球内含 `inset 0 2px 6px rgba(255,255,255,0.36), inset 0 -10px 18px rgba(0,0,0,0.28)` 立体高光与 `84×60` 内联 SVG 五官：
       - `0` **Companion**：`rgb(94,108,226)`，圆球 `50%`，径向 `#9DB0FF -> #5663DC -> #232966`，柔和竖椭圆双眼。
       - `1` **Sentinel**（默认）：`rgb(228,126,58)`，圆球 `50%`，径向 `#FFD9A8 -> #E07A38 -> #692B14`，顶部悬浮发光椭圆光环（`78×22`, `top: -15px`, `#FFE3A8` 描边配暖光影）+ 沉稳横圆角胶囊双眼（`15×8.5`, `rx=4.25`）。
       - `2` **Analyst**：`rgb(20,172,172)`，微方圆 `48%`，径向 `#B2F7FF -> #0EA5A4 -> #134E5E`，双圆极简细框眼镜（`r=12`, 鼻梁弧线 + 镜片反光斜线）+ 专注圆瞳。
       - `3` **Strategist**：`rgb(222,78,66)`，方圆 `42% 42% 48% 48%`，径向 `#FEB2BC -> #DC4A3E -> #6D1D1E`，锐利内倾倒三角果断眉眼。
     - **倾斜语录气泡 `.pop-quote`**：`margin-top: -16px; z-index: 4; max-width: 252px; padding: 8px 13px; border-radius: 13px; background: var(--quote-bg); border: 1px solid var(--quote-border); box-shadow: var(--quote-shadow); backdrop-filter: blur(10px); font-size: 11.5px; font-weight: 500; line-height: 1.38;`，倾角随角色插值（`-2.5deg` / `+2.5deg` / `-2deg` / `0deg`）。
  3. **分页圆点 `.pop-dots`**（`margin-top: 10px; gap: 7px;`）：4 枚 `6px` 按钮，选中项拉伸至 `18px` 胶囊（`--dot-active`）。
  4. **角色文案区 `.pop-details`**：
     - 名称 `.pop-name`：`margin-top: 10px; font-size: 17px; font-weight: 700;`
     - 3 枚特质胶囊 `.pop-traits`：`margin-top: 8px; gap: 6px;`，每枚 `height: 24px; padding: 0 9px; border-radius: 9999px; font-size: 11px; font-weight: 500;`，配 `12×12` 内联单色 SVG 图标（零 emoji）：
       - Companion：`Supportive` / `Steady` / `Warm`
       - Sentinel：`Balanced` / `Mindful` / `Protective`
       - Analyst：`Precise` / `Curious` / `Structured`
       - Strategist：`Direct` / `Focused` / `Decisive`
     - 简介 `.pop-desc`：`margin-top: 8px; font-size: 12px; line-height: 1.48; color: var(--fg-muted); max-width: 318px; min-height: 36px;`
       - Sentinel 默认语录：`"Keep a calm pace today and protect your focus."`；简介：`Watches for overextension, flags early trade-offs, and nudges you toward sustainable choices.`
  5. **底部 CTA 按钮 `.pop-cta`**：`margin-top: 14px; width: 100%; height: 40px; border-radius: 9999px; background: var(--cta-bg); color: var(--cta-fg); font-size: 13px; font-weight: 600;`，文案 `Continue with Sentinel` + 14px 右箭头 SVG；点击切换确认态 `Selected · Sentinel active` + 对勾 SVG。

## 4. 物理弹簧、交互与性能

- 轮播轨道支持水平指针拖拽/甩动（边缘 `0.32x` 橡胶阻力，阈值 `42px` 或 `|vx| > 0.42` 切页），松手经弹簧 `k=260, d=24, m=0.9`（2 子步积分）归位，五官随速度微偏移视线；切换时名称/特质/简介 `180ms` 错峰淡入。
- 支持左右按钮、分页点、键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End`/`1–4`/`Enter`。收敛后、初始态、`?static=1` 及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?persona=<0..3>`（默认 `1` Sentinel）、`?selected=0|1`、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?theme=dark&persona=1&static=1`。
