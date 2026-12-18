# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `cell-to-card-calendar-expansion` 的共享元素 FLIP 日历格展开卡片（深浅主题平滑切换、35 格波浪错峰入场、红/青未读点、双 rAF 几何位置过渡与模糊遮罩）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现浅色默认、支持浅深双主题切换的 7×5 周日历网格，点击带事件的日期格会执行共享元素 FLIP 动画，从原格平滑展开成居中详情卡：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap`。

## 视觉与尺寸 Token
- **浅色主题（默认，`body.light-theme`）**：页底 `#f2f2f7`、正文 `#111111`、次级 `#666666`、弱化 `#999999`、日期格 `#ffffff`（悬停 `#fafafa`、描边 `rgba(0,0,0,0.04)`）、顶 tab 底 `#e5e5ea`（激活 `#ffffff`）、卡片底 `#ffffff`、遮罩 `rgba(255,255,255,0.6)`、开关槽 `#e5e5ea`。
- **深色主题（切换后）**：页底 `#000000`、正文 `#ffffff`、次级 `#888888`、弱化 `#666666`、日期格 `#161618`（悬停 `#262629`）、顶 tab 底 `#1a1a1c`（激活 `#242426`）、卡片底 `#000000`（描边 `rgba(255,255,255,0.12)`、阴影 `0 30px 60px rgba(0,0,0,1), inset 0 1px 0 rgba(255,255,255,0.05)`）、遮罩 `rgba(0,0,0,0.6)`、开关槽 `#39393d`。
- 颜色切换过渡统一 `0.4s ease`。字体使用系统无衬线 `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`，数字开 `tabular-nums`。

## 布局与组件结构
1. **居中容器**：整页居中展示，外容器纵向排列 `gap: 6px`。
2. **顶部主题开关**：居中（`margin-bottom: 16px`），尺寸 `56×32`，`r16`，`padding: 3px`，内含 `26×26` 白色圆滑块（深色时 `translateX(24px)`，`0.4s cubic-bezier(0.22, 1, 0.36, 1)`），槽内左右分别有竖线与圆环图标。
3. **7 列星期标签栏**：`grid-template-columns: repeat(7, 48px); gap: 6px`，每项高 `28px`、`r14`、`10px / 600 / uppercase / letter-spacing: 0.5px`，分别为 `MON` 至 `SUN`，默认激活 `WED`。点击切换后重新渲染 35 格数据。
4. **7×5 日历网格（35 格）**：
   - 每格 `48×48`、`r12`、`padding-bottom: 6px`，数字居底 `11px / 500`（当期高亮日 `active-day` 为 `12px / 700` 主色）。空白格透明且 `pointer-events: none`。
   - 切换或首次载入时，每格播放 `fadeScale`（`0.4s cubic-bezier(0.22, 1, 0.36, 1)`，`opacity 0→1, scale(0.9) translateY(4px) → none`），错峰延迟 `i * 0.015s`。
   - 有事件的日期格顶部居中 `top: 6px` 放 `22×22` 内联 SVG 图标（7 种几何/色彩图标），右上角 `top: -1px; right: -1px` 放 `6×6` 未读状态点（青 `#00d2d3` 或红 `#ff4757`）。悬停有事件格时以 `0.2s cubic-bezier(0.34, 1.56, 0.64, 1)` 放大至 `scale(1.1)` 并浮起阴影。

## FLIP 共享元素展开交互
- 点击事件格：
  1. 未读圆点加 `.read`（`opacity: 0; transform: scale(0)`）。
  2. 读取该格 `getBoundingClientRect()`，将 `position: fixed` 的详情卡无过渡贴合到该格位置与尺寸，填入图标、标题与描述，打开全屏 `backdrop-filter: blur(8px)` 遮罩。
  3. 双层 `requestAnimationFrame` 后，以 `0.6s cubic-bezier(0.22, 1, 0.36, 1)` 将详情卡平滑过渡至视口正中 `320×160`、`r20`；内部文案容器延迟 `0.15s` 淡入。
- 点遮罩、点右上 `28×28` 圆形关闭钮或按 `Esc`（输入法组字时不响应）：以 `0.5s cubic-bezier(0.22, 1, 0.36, 1)` 缩回原格位置并在结束后隐藏，焦点归还触发格。

## 响应式与无障碍
- `<= 380px`：格子缩至 `40×40`，展开卡 `max-width: calc(100vw - 32px)`，无横向溢出。
- 全部交互项为原生 `<button>`，支持 Tab 与 `:focus-visible` 环；`prefers-reduced-motion: reduce` 下取消网格错峰与 FLIP 过渡直接显隐。
- 支持 URL 参数 `?open=1` 直接展开首条事件、`?theme=dark` 切至深色主题。
