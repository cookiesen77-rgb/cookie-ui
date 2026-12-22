# 机械翻页时刻表（Split-Flap Departure Board）

原生单文件 HTML/CSS/JS 实现（零 React/Tailwind/Framer Motion CDN），改写自 beUI Split-Flap（MIT License，Copyright (c) 2026 Saurabh Chauhan）。在 `<head>` 顶部保留简洁 MIT 改写注释。

## 1. 字体与加载

使用 Google Fonts（必须带 `preconnect` 与 `display=swap`，**严禁**声明任何可变字重后缀的自托管字体名）：
- `Inter`：`wght@400;500`
- `JetBrains Mono`：`wght@600`
- CSS 字体栈（仅使用标准系统回退名）：
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace;`
- 页面脚本启动时可调用 `document.fonts.load` 预热 `400 12px Inter`、`500 12px Inter`、`600 18px "JetBrains Mono"`。

## 2. 颜色令牌（浅 / 深双主题）

通过 `:root` 默认浅色、`@media (prefers-color-scheme: dark)` 自动深色，并用 `html[data-theme="light"|"dark"]` 覆盖（由 URL 参数 `?theme=light|dark` 在 `<head>` 内联脚本中第一时间写入）。禁止使用任何私有变量前缀。

**浅色主题**（默认）：
- 页面背景 `--bg`: `#fcfcfc`
- 主文字 `--fg`: `#0b0b0b`
- 次要文字 `--muted-fg`: `#636363`
- 翻页格底色 `--tile-bg`: `#f1f1f2`
- 翻页格上半片 `--tile-top`: `#f4f4f5`
- 翻页格下半片 `--tile-bottom`: `#ececee`
- 翻页格内发丝框 `--tile-border`: `rgba(11, 11, 11, 0.08)`
- 中央铰链缝 `--hinge`: `rgba(252, 252, 252, 0.78)`
- 控件描边 `--border`: `rgba(11, 11, 11, 0.08)`
- 控件底色 `--control-bg`: `#f5f5f5`，悬停 `--control-hover-bg`: `#ebebed`
- 控件选中态 `--control-active-bg`: `#171717`，文字 `--control-active-fg`: `#fafafa`
- 焦点环 `--focus-ring`: `#171717`

**深色主题**：
- `--bg`: `#151515`，`--fg`: `#f2f2f2`，`--muted-fg`: `#8c8c8c`
- `--tile-bg`: `#1f1f21`，`--tile-top`: `#232326`，`--tile-bottom`: `#1b1b1e`
- `--tile-border`: `rgba(255, 255, 255, 0.07)`，`--hinge`: `rgba(21, 21, 21, 0.82)`
- `--border`: `rgba(255, 255, 255, 0.08)`，`--control-bg`: `#1c1c1c`，`--control-hover-bg`: `#252528`
- `--control-active-bg`: `#f5f5f5`，`--control-active-fg`: `#151515`，`--focus-ring`: `#f5f5f5`

## 3. 页面布局与精确几何

- 视口居中舞台 `.stage`：`min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px;`
- 容器 `.board-wrap`：`display: flex; flex-direction: column; align-items: center; gap: 20px; max-width: 100%;`
- **3 列网格 `.board`**（`role="table"`）：
  - `display: grid; grid-template-columns: repeat(3, auto); column-gap: 0.6em; row-gap: 0.3em;`
  - 桌面端（`> 560px`，含 `640×400` 封面视口与 `1440×900`）：`font-size: 18px`（整表总宽恰好 `24em = 432px`）。
  - 手机端（`≤ 560px`，含 `390×844`）：`font-size: 13px`（总宽 `312px`，保证零横向溢出）。
- **表头行 `.col-head`**（3 列：`Time`、`Station`、`Status`）：
  - `font-family: var(--font-sans); font-size: 12px; line-height: 16px; font-weight: 500; color: var(--muted-fg); padding-bottom: 4px; text-align: left;`
- **每格词组 `.flap-group`**（长度：`Time=5`、`Station=8`、`Status=8`，每行 21 格，4 行共 84 格）：
  - `display: inline-flex; gap: 0.1em; font-family: var(--font-mono); font-weight: 600; line-height: 1;`
  - 内含 `.sr-only` 完整可读文本与 `aria-hidden="true"` 的瓦片列。
- **单枚翻页格 `.flap-tile`**：
  - `position: relative; display: inline-block; width: 1em; height: 1.4em; flex-shrink: 0; border-radius: 0.14em; background: var(--tile-bg); color: var(--fg); perspective: 4em;`
  - 内描边：`::after` 覆盖 `inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--tile-border); z-index: 6; pointer-events: none;`
  - 4 个半片层（静态上 `.half-top`、静态下 `.half-bottom`、翻落上 `.flap-fall`、落定下 `.flap-land`）：
    - 共享 `position: absolute; left: 0; right: 0; height: 50%; overflow: hidden; backface-visibility: hidden;`
    - 上半片：`top: 0; transform-origin: bottom center; border-radius: 0.14em 0.14em 0 0; background: var(--tile-top);`
    - 下半片：`bottom: 0; transform-origin: top center; border-radius: 0 0 0.14em 0.14em; background: var(--tile-bottom);`
    - 内部字形 `.half-glyph`：`position: absolute; left: 0; right: 0; height: 200%; display: flex; align-items: center; justify-content: center;`（上半片 `top: 0`，下半片 `bottom: 0`）。
    - 内部阴影层 `.half-shade`：`position: absolute; inset: 0; background: #000; opacity: 0;`
  - 中央铰链缝 `.flap-hinge`：`position: absolute; left: 0; right: 0; top: 50%; height: 0.045em; min-height: 1px; transform: translateY(-50%); background: var(--hinge); z-index: 5;`
- **底部轻量控制条 `.controls`**（位于表格下方 `gap: 20px` 处，`display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px;`）：
  1. 3 枚分段胶囊组 `.pill-group`（`padding: 2px; gap: 2px; border-radius: 999px; background: var(--control-bg); border: 1px solid var(--border);`）：按钮文案 `01`、`02`、`03`（`height: 24px; padding: 0 10px; border-radius: 999px; font-size: 12px; font-weight: 500;`；选中态实心 `--control-active-bg` / `--control-active-fg`）。
  2. 自动轮播切换钮（`height: 28px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--control-bg); font-size: 12px; font-weight: 400; color: var(--muted-fg);`）：激活显示 `Auto`（`aria-pressed="true"` 实心反色），暂停或 `?static=1` 下显示 `Paused`（`aria-pressed="false"` 描边胶囊）。
  3. 声音切换钮（同尺寸 `height: 28px; padding: 0 12px; gap: 5px;`）：左侧 `13×13` 喇叭静音/发声线性 SVG（`viewBox="0 0 24 24"`, `stroke-width="1.85"`，静音带 `×` 两条交叉线 `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"` + `x1=22 y1=9 x2=16 y2=15` 与 `x1=16 y1=9 x2=22 y2=15`）+ 文字 `Sound`，默认 `aria-pressed="false"`。
  - 所有按钮 `:active { transform: scale(0.97); }`，`:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }`。

## 4. 中性时刻表数据（3 组 × 4 行，左对齐右侧补空格）

字符滚筒顺序：`" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.,-/!?&'+"`

- **Board 0（`01`）**：
  1. `07:20` | `WESTPORT` | `BOARDING`
  2. `07:45` | `EASTBAY`  | `ON TIME`
  3. `08:10` | `NORTHWAY` | `DELAYED`
  4. `08:35` | `SUNRIDGE` | `ON TIME`
- **Board 1（`02`）**：
  1. `07:45` | `EASTBAY`  | `BOARDING`
  2. `08:10` | `NORTHWAY` | `DELAYED`
  3. `08:35` | `SUNRIDGE` | `ON TIME`
  4. `09:00` | `MIDVALE`  | `ON TIME`
- **Board 2（`03`）**：
  1. `08:10` | `NORTHWAY` | `TRACK 04`
  2. `08:35` | `SUNRIDGE` | `BOARDING`
  3. `09:00` | `MIDVALE`  | `ON TIME`
  4. `09:25` | `LAKEVIEW` | `HOLDING`

## 5. 双阶段 3D 翻页动效与合成音效

- 曲线：`FALL_EASING = cubic-bezier(0.55, 0, 1, 0.45)`，`LAND_EASING = cubic-bezier(0.16, 1, 0.3, 1)`，`SWING_EASING = cubic-bezier(0.3, 0.3, 0.8, 0.6)`。
- 时序参数：`flipDuration = 80ms`、`stagger = 30ms`（同行格内递延）、`rowDelay = rowIndex * 120ms`、`maxFlips = 10`（距目标超 10 步则跳至距目标 9 步处继续顺转）、`SPIN_PACE = 0.7`、`LAND_STRETCH = 1.9`、`BOUNCE_DEG = 14`、`JITTER = 0.14`（每格伪随机速度微扰 `1 + ((fract(sin(seed*12.9898 + step*78.233)*43758.5453))*2 - 1)*0.14`）。
- 单次翻页（Web Animations API）：
  1. **上半片翻落**（时长 `isLast ? pace : pace * 0.7`）：`fallFlap` `rotateX(0deg → -90deg)`、`fallShade` `0 → 0.4`、`topShade` `0.3 → 0`、`bottomShade` `0 → 0.25`（均用 `FALL_EASING`）。
  2. **下半片落定**（时长 `isLast ? pace * 1.9 : pace * 0.7`）：非末页 `rotateX(90deg → 0deg)`（`SWING_EASING`）；末页 4 帧关键帧 `90deg (0%) → 0deg (55%, LAND_EASING) → 14deg (75%, FALL_EASING) → 0deg (100%)`，阴影同步 `0.4 → 0 → 0.08 → 0`。
- **可中断转向**：每枚瓦片维护独立 `shown` / `goal`，翻页中途切换班次时只更新 `goal`，循环自动转向新字符不卡顿不跳帧。
- **Web Audio 机械棘轮声**：开启 `Sound` 时延迟创建 `AudioContext`，生成 16ms 缓冲（980Hz/1820Hz/3160Hz 三非谐振衰减正弦 + 差分白噪瞬态，28ms 节流间隔）。
- 自动轮播间隔 `4500ms`；正常非静态首次进入从空白格级联翻入 Board 0。

## 6. 键盘交互、减少动态与 URL 参数

- 键盘：`1`/`2`/`3` 直达对应班次，`ArrowLeft`/`ArrowRight` 切换前后班次，`Space`（非按钮焦点时）暂停/继续自动轮播，`M` 开关声音；`aria-live="polite"` 播报班次变更。
- `prefers-reduced-motion: reduce`：禁用 3D 翻页与自动轮播，切表即时落定。
- URL 参数：
  - `?theme=light|dark`：强制浅/深主题
  - `?board=0|1|2`：初始班次（默认 `0`）
  - `?static=1`：直接渲染落定终态、暂停自动轮播（显示 `Paused`）、无开场动画；用户点击按钮或按键后解除静态并正常播放翻页动画
  - `?auto=0|1`：覆盖自动轮播开关
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?board=0&static=1`，浅色模式。
