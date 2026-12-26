# Prompt · 悬停语义微动效图标（Animated icons）

> 技法参考 lucide-animated（https://lucide-animated.com ，MIT）：核心技法是「悬停、聚焦或点击时按图标自身含义播放一段弹簧或描边微动效，离开时从当前计算值连续回位」；代码自写。图标路径取自 Lucide（ISC License），`<head>` 注释保留 Lucide 版权与 ISC 许可；send 图标尾迹曲线自绘。

居中一张放大展示单个图标的主舞台卡，底部是一条紧凑的 12 图标切换条。悬停、键盘聚焦或点击主卡，图标按自身含义演一段微动效（纸飞机拖尾飞出、铃铛摇晃、齿轮弹簧转半圈、对勾描出、静音化作声波等），离开后从当前状态无缝回到常态；切换底部图标会立刻切主角并试播一次。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `JetBrains Mono:wght@400`（带 `preconnect`、`display=swap`）。`-webkit-font-smoothing: antialiased`。
- 主题跟随系统，另支持 `?theme=light|dark`（`<head>` 同步脚本写 `html[data-theme]`）。
  - 浅色：页面 `#f2f2f2`，主卡 `#ffffff`，切换底槽 `rgba(0,0,0,.05)`，发丝线 `rgba(0,0,0,.07)`，图标 `#222224`，标签 `#767680`。
  - 深色：页面 `#141416`，主卡 `#1c1c1f`，切换底槽 `rgba(255,255,255,.06)`，发丝线 `rgba(255,255,255,.08)`，图标 `#f5f5f5`，标签 `#a3a3ad`。
  - 强调色（焦点环、减少动态反馈）两种主题都是 `#ee4822`。
- 动画全部用 Web Animations API（`element.animate`，`fill: 'both'`），不用第三方库。

## 布局（单主角 + 边角小切换器）
- `body` 网格居中、`padding: 20px 16px`。外容器 `.showcase` 宽 `min(468px, 100%)`，纵向 flex、`gap: 10px`。
- **主舞台卡 `.hero-card`**（`<button type="button">`）：宽 `100%`、高 `274px`（`≤480px` 为 `248px`）、圆角 `26px`（支持 `corner-shape: squircle` 时 `34px` + squircle）、`var(--card)` 底 + 1px 发丝内描边与轻柔投影；居中放 `118×118px`（窄屏 `104×104px`）大图标（`viewBox="0 0 24 24"`, `stroke-width: 1.75`, `overflow: visible`），下方 `22px` 是 JetBrains Mono `14px/20px` 图标名。
- **底部紧凑切换条 `.switcher`**（`role="radiogroup"`）：宽 `100%`、`padding: 4px`、圆角 `14px`、`var(--dock)` 底，12 列等宽网格（`≤480px` 折成 6 列两行），每枚按钮高 `34px`、圆角 `10px`、内含 `16×16px` 静态图标，选中项白/暗卡底 + 轻阴影；方向键切换且只有选中项可 Tab。
- 所有图标子元素 `transform-box: fill-box; transform-origin: center`。`:focus-visible` 2px 强调色描边。

## 12 个图标与动效
「分段」指关键帧数组，每段 ease-in-out（`cubic-bezier(.42,0,.58,1)`）；「弹簧 k/c」指质量 1 阻尼弹簧，数值积分从 0 到 1 直到静止，60fps 取样拼成 CSS `linear(...)` 缓动。单目标值动画先读取当前 `getComputedStyle` 再取消旧动画，保证中途打断连续回位。

| 图标（Lucide 名） | 悬停 / 聚焦 | 离开 |
|---|---|---|
| bell | svg `rotate` 分段 0 → −10° → 10° → −10° → 0，500ms | 500ms 回 0 |
| settings | svg 转到 180°，弹簧 50/10 | 同弹簧回 0 |
| heart | svg `scale` 分段 1 → 1.08 → 1，450ms × 3 次 | 450ms 回 1 |
| arrow-right | 箭杆 `stroke-dasharray` 分段 14→9→14，箭头 `translate` 0→−3px→0，400ms | 300ms 回常态 |
| check | 对勾（`pathLength="1"`）`dashoffset` 1→0、`scale` .5→1（400ms），opacity 0→1（100ms） | 300ms 回全显 |
| search | svg `translate` 分段 (0,0)→(0,−4)→(−3,0)→(0,0)，1000ms | 300ms 回原位 |
| copy | 前框 `translate(−3px,−3px)`、后折角 `(3px,3px)`，弹簧 160/17 | 同弹簧分开 |
| download | 箭头组下沉 2px，弹簧 200/10 | 同弹簧回 |
| refresh-cw | svg 转 50°，弹簧 250/25 | 同弹簧回 0 |
| sun | 八道光芒顺时针 opacity 0→1，300ms，延迟 `(i+1)×100ms` | 150ms 全亮 |
| send | 纸飞机 `translate(3px,−3px) scale(.8)` 500ms；身后 1px 卷曲尾迹延迟 100ms 后 550ms 画出淡入归位 | 飞机 500ms 回；尾迹 300ms 收回 |
| volume | 叉号立刻隐去，两道声波延迟 100/200ms 依次淡入 300ms | 声波淡出 300ms，叉号延迟 400/500ms 依次描回 |

## 减少动态与截图参数
- `prefers-reduced-motion: reduce`：所有动画时长和延迟置 0 直接到语义终态，悬停/聚焦主卡图标切强调色反馈。
- `?icon=<名>` 指定默认主角（默认 `send`）；`?pose` 播放并暂停在对应代表时刻（`send` 为 `480ms`）。封面视口 `640×400`、DPR 2、`query: "?pose"`。
