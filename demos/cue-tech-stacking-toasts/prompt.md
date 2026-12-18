# Prompt · 牌堆式堆叠通知（Stacking Toast Notifications）

> 技法参考 Cue 组件 Stacking Toast Notifications（https://www.cuedesign.space/?c=cue297）；代码自写、图标与文案自绘，MIT。

做一个单文件 HTML（零 JS 依赖，通过 Google Fonts `<link>` 加载 `Inter:wght@400;500;600` 与 `JetBrains+Mono:wght@500&display=swap`），在暗色展示壳内实现「角落堆叠、悬停展开、侧滑甩走、含 Promise 异步变形与 Undo 撤销」的 Toast 通知系统：

## 布局与尺寸
- 页面背景：`#3c3c3c`；居中放置暗色展示壳 `.shell`：宽 `min(760px, 100%)`、高 `600px`、圆角 `30px`、`background: #000000`、`padding: 10px`、`overflow: hidden`、`position: relative`。
- 壳内上方控制卡 `.control-card`：`border-radius: 22px`、`background: #1c1c1e`、`padding: 20px`：
  - 眉标 `NOTIFICATIONS`（`JetBrains Mono`, `10px`, `500`, `letter-spacing: 0.8px`, `uppercase`, `#636366`, `margin: 0`）；主标题 `Trigger one`（`Inter`, `22px`, `600`, `letter-spacing: -0.44px`, `margin: 8px 0 4px`, `#ffffff`）；两行说明（`Inter`, `13.5px / 20.25px`, `400`, `#8e8e93`）。
  - 3×2 按钮网格（`gap: 8px`，≤ `520px` 折成 2 列）：6 枚触发按钮（`Success`、`Error`、`Info`、`Promise`、`Undo`、`Plain`），每枚高 `48px`、圆角 `16px`、背景 `#2c2c2e`（悬停 `#363639`，按下 `scale(0.97)`）、字号 `13.5px 600` 白色，左侧带 `6×6px` 语义色圆点（绿 `#30d158`、红 `#ff453a`、蓝 `#0a84ff`、灰 `#8e8e93`、黄 `#ffd60a`、灰 `#8e8e93`）。
  - 网格下方弱化文字按钮 `Clear all`（`12.5px`, `400`, `margin-top: 12px`, `#8e8e93`，悬停变白）。
- 右下角 Toast 堆叠容器（`position: absolute; right: 22px; bottom: 22px; width: min(360px, calc(100% - 44px))`）：
  - 每条 Toast 高 `66px`、圆角 `20px`、`padding: 0 14px`、`background: #1c1c1e`、`box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08), 0 10px 28px rgba(0,0,0,0.45)`，横向排列：`28×28px` 圆形图标（Plain 类型无图标）+ 标题（`14px / 18.2px`, `600`, `letter-spacing: -0.14px`）与副文（`13px / 18.2px`, `400`, `margin-top: 2px`, `#8e8e93`）+ 可选 `Undo` 胶囊钮（高 `30px`、`padding: 0 13px`、`font: 600 13px`、`border-radius: 999px`、`#2c2c2e`）+ 悬停显现的右上角 `22×22px` 圆形 `×` 关闭钮（`13px / 22px`）。

## 堆叠、展开与手势
- 最多同时展示 3 张（第 4 张起隐藏但保留在队列中），索引 `i = 0` 为最新一张（`z-index: 100 - i`）：
  - **堆叠态（默认）**：`i < 3` 时 `transform: translate3d(0, -12*i px, 0) scale(1 - 0.05*i)`（即 `0 / -12px / -24px`，缩放 `1 / 0.95 / 0.90`），`opacity: 1`；`i >= 3` 时 `translate3d(0, -24px, 0) scale(0.85)`、`opacity: 0`。
  - **展开态（悬停或 `:focus-within`）**：卡片向上等距展开，每张间距 `10px`（`66 + 10 = 76px`），即 `translate3d(0, -76*i px, 0) scale(1)`；离开且无焦点时收拢回牌堆。
- 动效曲线与时长：`transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease, height 450ms cubic-bezier(0.22, 1, 0.36, 1)`。
- **侧滑甩走**：使用 `pointerdown` + `setPointerCapture` 1:1 跟踪横向位移并降低透明度；松手时若 `|dx| > 90px` 或速度 `> 0.45 px/ms` 则沿滑动方向甩出 `420px` 并移除，其余卡片平滑补位；否则弹回原位。
- **类型行为**：
  - `Promise`：先显示旋转加载弧（`Uploading bundle…`），1500ms 后就地变形为绿色对勾（`Bundle published`）。
  - `Undo`：点击 `Undo` 按钮移除该条并立即弹出一条 `Success` 确认通知。
  - 默认 5.2s 自动消失（悬停或拖拽时暂停）；按 `Escape` 关闭最前一条。
- 支持 URL 参数：`?demo=stacked` 预填 4 条并保持堆叠态、`?demo=expanded` 预填 4 条并锁定展开态（均不自动消失，供截图）。

## 可访问性与降级
- 所有按钮带 `:focus-visible` 蓝环（`2px solid #3b82f6`）；通知区域标记 `role="region" aria-live="polite"`。
- `prefers-reduced-motion: reduce`：过渡降至 `140ms ease`，加载弧减速至 `2400ms`。
