# Prompt · 步进播放条（Step player）

> 技法参考 Bencho Block「Step player」（https://bencho.dev/blocks/step-player）：只借鉴「圆点拉长成当前步 + 墨条匀速填充 + 播放 / 暂停多边形变形」的结构与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个 5 步的步进播放条，右边一个播放 / 暂停键。没有文字，不加载字体。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` 用 grid 居中。
- 外层 `role="group"`，`display: flex; gap: 18px`（`≤ 500px` 窄屏 `gap: 10px`），`aria-label` 写「第 n 步，共 5 步」。
- 左侧胶囊：桌面 `height: 86px; padding: 34px; border-radius: 43px`（窄屏 `height: 52px; padding: 20px; border-radius: 26px`），底色浅色白、深色 `#232427`；里面轨道桌面 `248×18px`（`88 + 4×40 = 248`）、窄屏 `156×12px`，相对定位。
- 5 个点都是 `<button>`：绝对定位 `left/top: 0`，高 `18px`（窄屏 `12px`）、`border-radius: 999px`，底色浅色 `#dadadb`、深色 `#3d3e43`；`aria-label`「第 i 步」，当前步 `aria-current="step"`。热区用 `::before { inset: -14px -6px }` 扩大，不改视觉。
  - 宽：当前步 `88px`（窄屏 `56px`），其余 `18px`（窄屏 `12px`）。
  - 位置 `translateX`：`i ≤ 当前` 时 `i×PITCH`（桌面 `40`、窄屏 `25`），之后的点 `i×PITCH + (LONG − DOT)`。
  - 宽与位移都 `transition: 520ms cubic-bezier(0.33, 1, 0.68, 1)`。
- 每个点里一条墨 `<i>`：绝对定位、高 `18px`（窄屏 `12px`）、全圆角，颜色浅色 `#17181a`、深色 `#f4f4f5`，`pointer-events: none`。已完成的点墨宽 `100%`（跟着点宽变化），未到的点墨宽 0。
- 右侧按键：桌面 `86×86`、`border-radius: 43px`（窄屏 `52×52`、`border-radius: 26px`）、同胶囊底色，图标色同墨色；`transition: color 160ms ease, scale 160ms cubic-bezier(0.22, 1, 0.36, 1)`；悬停图标色浅色 `#7f8081`、深色 `#8e8f94`；`:active` 时 `scale: 0.96`。
- 图标：桌面 `32×32`（窄屏 `20×20`）的 SVG，`viewBox 0 0 24 24`，`fill` 与 `stroke` 都用 `currentColor`、`stroke-width: 2`、`stroke-linejoin: round`（圆角三角）。两片四边形：
  - 播放：`(6.5,4)(13.25,8)(13.25,16)(6.5,20)` 与 `(13.25,8)(20,12)(20,12)(13.25,16)`——三角重心右移 1.25 单位做光学居中。
  - 暂停：`(6,4)(10,4)(10,20)(6,20)` 与 `(14,4)(18,4)(18,20)(14,20)`。
  - 切换时逐点插值 300ms（easeInOutCubic），同时 SVG 做 300ms ease-in-out 的 `none → matrix(0.86, −0.135, 0.172, 1.096, 0, 0) → none` 小歪斜。
- `:focus-visible`：点和按键都 `outline: 2px solid` 主色、`outline-offset: 2px`。

## 播放时间线（实测）
- 初始：第 1 步是 36px 灰胶囊，墨不显示，按键是播放。
- 按播放：当前步墨以 `8px` 宽出现，透明度 0→1 淡入 300ms；按下后 750ms 开始增长。
- 增长：墨宽 `8 → 36px` 线性，`12px/s`（约 2.3s）；用 rAF 按时间算，不用 CSS 过渡。
- 填满后自动推进：当前点变已完成（墨 100%，随宽度缩回 8px 成黑点），下一点拉长；新一步的墨 8px 立即淡入 300ms，切换后 750ms 才开始增长。每步合计约 3.1s。
- 最后一步填满：停止，所有点为黑，最后一个保持 36px，按键变回播放；再按播放从第 1 步重来：墨立即以 8px 显出，750ms 后开始增长，其余点的墨在 480ms 后清空。
- 暂停：墨宽冻结；再播放从当前宽度接着长。
- 点任意点跳转：该点成为当前步、墨回到 8px；如果它原本已完成，墨先在 220ms 后 260ms 淡出；后面原本已完成的点墨 120ms 缩回 8px、480ms 后清空。正在播放时，480ms 后重新淡入并在 750ms 后开始增长；暂停时保持不显示，等按播放。

## 降级
- `prefers-reduced-motion: reduce`：点的宽度 / 位移、墨的淡入淡出、图标变形与歪斜、按压缩放全部去掉，直接切到终态；墨条的匀速增长保留（它表达进度）。

## 截图参数
- `?mid`：第 3 步播放中途定格——前两点已完成（黑），第 3 点 36px、墨宽 22px，按键显示暂停。
