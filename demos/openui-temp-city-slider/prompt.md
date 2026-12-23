# 触感立体城市温标滑块（Tactile 3D City Temperature Slider）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `City Temperature Slider`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0112/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌名或手机边框。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 与 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- `Oswald`：`wght@700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;`、`--font-display: 'Oswald', ui-sans-serif, system-ui, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 含 `.sr-only` 五档字重预热节点与脚本启动 `document.fonts.load(...)`；所有开启 `font-variant-numeric: tabular-nums;` 的规则体内必须写 `/* tnum-checked: verified clean separator spacing */`。

## 2. 双主题色板与昼夜氛围联动

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`**（**严禁 `?scheme=`**）与 `?static=1`。卡片自身带 `data-mode="day|dusk|night"` 随所选时刻自动切换日间/暮色/暗夜内部变量。类名前缀 `.tcs-`。

**浅色 (`light`)**：
- `--bg: #ECEEF2`、`--card-day: #FFFFFF`、`--card-dusk: #F3F2F6`、`--card-night: #171920`
- `--border-day: rgba(15, 23, 42, 0.09)`、`--border-night: rgba(255, 255, 255, 0.12)`
- `--fg-day: #181A20`、`--fg-muted-day: #5E6675`、`--fg-subtle-day: #8A93A3`、`--track-day: #EFF2F7`、`--track-border-day: rgba(15, 23, 42, 0.08)`、`--btn-day: #F2F4F8`
- `--temp-face-day: #1A1C22`、`--temp-shadow-day: 0 1px 0 #383D49, 0 2.5px 0 #111318, 0 8px 18px rgba(17, 19, 24, 0.16), 0 -1px 0 rgba(238, 56, 62, 0.12)`
- `--fg-night: #F3F5FA`、`--fg-muted-night: #9AA3B5`、`--fg-subtle-night: #697285`、`--track-night: #232733`、`--track-border-night: rgba(255, 255, 255, 0.10)`、`--btn-night: #252936`
- `--temp-face-night: #EEF2F8`、`--temp-shadow-night: 0 1px 0 #BCC5D4, 0 2.5px 0 #7C8598, 0 10px 22px rgba(0, 0, 0, 0.50)`
- `--sky-blue: #188CE5`、`--sky-blue-bright: #28A0F6`、`--focus-ring: rgba(24, 140, 229, 0.52)`
- `--shadow: 0 22px 48px -14px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06)`

**深色 (`dark`)**：
- `--bg: #090A0E`、`--card-day: #1B1E27`、`--card-dusk: #161820`、`--card-night: #101218`、`--border-day: rgba(255, 255, 255, 0.10)`
- `--fg-day: #F2F5FA`、`--fg-muted-day: #9BA4B5`、`--fg-subtle-day: #6D7688`、`--track-day: #262A37`、`--btn-day: #262B38`、`--temp-face-day: #F2F5FA`
- `--sky-blue: #188CE5`、`--sky-blue-bright: #38BDF8`、`--focus-ring: rgba(56, 189, 248, 0.55)`
- `--shadow: 0 26px 56px -14px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.42)`

## 3. 页面布局与精确几何

- **居中舞台 `.tcs-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.tcs-card`**：`position: relative; width: 100%; max-width: 348px; height: 432px; border-radius: 28px; padding: 18px 22px 18px; background: var(--tcs-surface); border: 1px solid var(--tcs-border); box-shadow: var(--shadow); display: flex; flex-direction: column; align-items: center; justify-content: space-between; overflow: hidden; user-select: none;`
- **顶部城市栏 `.tcs-top`**（`width: 100%; height: 28px; display: flex; align-items: center; justify-content: space-between;`）：
  - 左 `28×28` 占位；中居中大写城市名 `.tcs-city`（`11px; font-weight: 700; letter-spacing: 0.16em;` 默认 `KYOTO`）；右 `28×28` 圆形城市切换按钮 `.tcs-city-btn`（极简同心圆 SVG，点击或按 `C` 循环切换 `KYOTO` / `ZURICH` / `OSLO`）。
- **中上部 3D 天气微缩雕塑 `.tcs-diorama`**（内联 `<svg viewBox="0 0 260 108" width="248" height="104">`）：
  - 夜间月晕与 3 枚极细星点（`data-mode="night"` 显露）。
  - 哑光珊瑚红太阳球（`cx="154" cy="37" r="30"`，径向渐变 `#FF7B7E → #EE383E → #AE171E`），随 `sun` 权重升降显隐。
  - 7 枚交叠体积哑光黑炭球体构成的 3D 积云（底部柔和投影椭圆 `cx="129" cy="83" rx="64" ry="8"`，球心 `(75,67,r19)`, `(99,54,r24)`, `(129,49,r28)`, `(158,55,r23)`, `(182,67,r18.5)`, `(109,69,r21)`, `(147,69,r21.5)`，采用顶左柔光径向渐变 `#535864 → #292D35 → #14161B`）。
  - 6 条斜 `16°` 蓝色胶囊雨滴（`#67C3FF → #1D8FE8`），在降水概率 > 0 时按降雨量显露。
- **中央巨型 3D 温度数字 `.tcs-temp-stage`**：
  - `height: 118px; padding-left: 16px; font-family: var(--font-display); font-weight: 700; font-size: 118px; line-height: 0.94; letter-spacing: -0.02em; color: var(--tcs-temp-face); text-shadow: var(--tcs-temp-shadow); tabular-nums;`
  - 十位与个位各置 `56×114` `perspective: 460px` 翻页槽内，右侧配 `62px` `°` 符号；温度切换时执行 `rotateX(±84deg)` 圆柱翻页滚转并经弹簧（`k=310, d=22`）落定回弹。
- **天气状况行 `.tcs-cond`**（`font-size: 14px; font-weight: 700; gap: 6px;`）：如 `Rain` + 蓝字 `15%`（`var(--sky-blue-bright)`），或 `Cloudy` / `Calm Night`（**严禁使用 `Clear`**）。
- **底部滑块区 `.tcs-slider-area`**（`width: 100%; padding-top: 26px; display: flex; flex-direction: column; gap: 6px; position: relative;`）：
  - 悬浮时间胶囊 `.tcs-time-badge`（`top: 0; height: 22px; min-width: 48px; padding: 0 9px; border-radius: 9999px; background: var(--sky-blue); color: #FFFFFF; font-size: 11px; font-weight: 700;`，夜间切 `#D8DEE9` / `#14171F`），弹簧（`k=380, d=30`）跟随当前时刻水平移动。
  - 嵌入式胶囊滑轨 `.tcs-track`（`height: 28px; border-radius: 9999px; background: var(--tcs-track-bg); border: 1px solid var(--tcs-track-border); padding: 0 5px 0 11px; role="slider"`）：左侧含 5 条天蓝降水微柱 + 小弯月图标；右侧含低温数 `19` + 蓝色高温胶囊 `26`（`height: 20px; padding: 0 8px; border-radius: 9999px; background: var(--sky-blue); color: #FFFFFF;`）；轨内 `4px` 宽圆角指示竖条 `.tcs-playhead` 对齐选中时刻。
  - 底部 8 档时刻刻度 `.tcs-ticks`（`grid-template-columns: repeat(8, 1fr); font-size: 10px; font-weight: 600;`）：`NOW`、`03`、`06`、`09`、`13`、`16`、`20`、`23`，当前项加粗 `var(--tcs-fg)`。

## 4. 默认城市 `KYOTO` 8 时刻数据（`ZURICH` 与 `OSLO` 各配完整 8 时刻）

| idx | Time | Short | Temp | Cond | Rain% | Mode |
|---:|---|---|---:|---|---:|---|
| 0 | `NOW` | `NOW` | 24 | `Cloudy` | 10 | `day` |
| 1 | `03:00` | `03` | 19 | `Calm Night` | 0 | `night` |
| 2 | `06:00` | `06` | 20 | `Morning Mist` | 5 | `dusk` |
| 3 | `09:00` | `09` | 23 | `Partly Cloudy` | 12 | `day` |
| 4 | `13:00` | `13` | 26 | `Rain` | 15 | `day` |
| 5 | `16:00` | `16` | 25 | `Rain` | 32 | `day` |
| 6 | `20:00` | `20` | 21 | `Cloudy` | 8 | `night` |
| 7 | `23:00` | `23` | 19 | `Starlit Sky` | 0 | `night` |

## 5. 交互与零空转门禁

- 支持拖拽滑轨、点击刻度、`ArrowLeft`/`ArrowRight`/`Home`/`End` 切换时刻，点击右上按钮或按 `C` 切换城市；焦点保持在控件不丢回 `body`。
- 初始静止、`?static=1`、弹簧收敛后及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 6. URL 参数与封面验证

- `?hour=<0..7>`（默认 `4`）、`?city=kyoto|zurich|oslo`（默认 `kyoto`）、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），URL `?hour=4&static=1`，浅色模式。
