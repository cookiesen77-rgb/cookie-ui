# Prompt · 支付状态变形胶囊（Payment Status Pill）

> 技法参考 Cue 组件 Payment Status Pill（https://www.cuedesign.space/?c=cue362）；代码自写、图标与文案自绘，MIT。

做一个单文件 HTML（零 JS 依赖，通过 Google Fonts `<link>` 加载 `Inter:wght@400;500&display=swap`），页面正中展示「状态通知胶囊 + 触发支付按钮」组合，点击按钮后胶囊弹簧弹出并依次走完处理中 → 确认中 → 已完成三态连续变形：

## 布局与尺寸
- 页面背景：浅色 `#ffffff`、深色 `#111113`；`min-height: 100dvh; display: grid; place-items: center; padding: 24px 16px`。
- 纵向堆叠容器：宽度 `min(420px, 100%)`，居中对齐，`gap: 22px`。
- 上方状态胶囊槽高 `58px`，内部胶囊 `.status-pill`（`role="status" aria-live="polite"`）：
  - 高 `56px`，`padding: 8px 22px 8px 9px`，`gap: 12px`，`border-radius: 999px`，背景浅色 `#ffffff` / 深色 `#1c1c1f`，发丝边框 `1px solid #e6e6e8`（深色 `rgba(255,255,255,0.1)`），`overflow: hidden`。
  - 左侧主图标：`32×32px` 蓝色圆形货币徽标（`#2563eb` 实圆 + 白色 `$` 与双弧线 SVG）；右下角叠一个 `17×17px` 圆形子角标（带 `1.5px` 与胶囊同色描边）：处理中为浅灰底 `#f1f1f2` + 旋转加载弧（`900ms linear infinite`），完成态变为 `#2563eb` 蓝底 + 白色对勾（`background-color 250ms ease`）。
  - 右侧两行文字（`gap: 1px`）：
    - 主标题：`Inter`，`14px / 19.6px`，`font-weight: 500`，`letter-spacing: -0.14px`，颜色 `#0a0a0a`（深色 `#f4f4f5`）。
    - 副标题：`Inter`，`12.5px / 17.5px`，`font-weight: 400`，颜色 `#71717a`（深色 `#a1a1aa`），开启 `font-variant-numeric: tabular-nums`。
  - 完成态柔光：胶囊内覆盖一层向右渐强的天蓝色微光（`linear-gradient(90deg, transparent 48%, rgba(59,130,246,0.08) 72%, rgba(96,165,250,0.28) 100%)`），在 `done` 态以 `420ms cubic-bezier(0.22, 1, 0.36, 1)` 淡入。
- 下方触发按钮：最小宽 `148px`、高 `44px`、`padding: 0 24px`、`border-radius: 999px`、`font: 500 14px/normal Inter`、`letter-spacing: -0.07px`、`tabular-nums`；空闲态黑底 `#0a0a0a` 白字（深色反转），文案 `Send $42.50`；处理中背景变为 `#3f3f46`、按钮微缩 `scale(0.95)`、文案 `Sending…`。

## 状态机与动效
- 胶囊入退场：隐藏态 `opacity: 0; filter: blur(4px); transform: translateY(-8px) scale(0.96)`；显示态 `opacity: 1; filter: blur(0); transform: translateY(0) scale(1)`；过渡 `opacity 350ms ease, transform 550ms cubic-bezier(0.3, 1.35, 0.5, 1), filter 350ms ease`。
- 三态文字使用同格层叠（`display: grid; grid-area: 1/1`），切换时旧行向上淡出（`translateY(-10px) blur(2px)`）、新行从下方入位（`translateY(10px) → 0`），`380ms cubic-bezier(0.22, 1, 0.36, 1)`：
  1. `processing`（0ms）：`Transfer processing…` / `$42.50 · awaiting confirmation`
  2. `confirming`（1100ms）：`Confirming ledger…` / `$42.50 · verifying receipt`
  3. `done`（2100ms）：`Transfer completed` / `$42.50 · credited to balance`，按钮恢复空闲态；用户点击触发时 5200ms 后胶囊自动收起，可随时重播。
- 默认打开页面自动播放一遍并停在完成态（减少动态偏好下直接显示完成态）；支持 URL 参数 `?state=processing`、`?state=confirming`、`?state=done`、`?state=idle` 固定状态供截图。

## 可访问性与降级
- 按钮带 `:focus-visible` 焦点环（`2px solid #2563eb; outline-offset: 3px`）与 `:active` 按压反馈。
- `prefers-reduced-motion: reduce`：移除模糊与位移缩放（`filter: none; transform: none`），过渡统一降为 `150ms ease`，加载弧减速至 `2400ms`。
