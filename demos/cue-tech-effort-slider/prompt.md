# Prompt

> 技法参考 Cue 组件 AI Effort Slider（https://www.cuedesign.space/?c=cue397），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张深色 AI 推理深度滑块卡片，上方配一对极简主题切换钮（`Ember` / `Tide`）。轨道内用 Canvas 实时渲染随强度升温或增涌的流体填充（`Ember` 为流动熔岩余烬、高档位白热前沿与轨道外上方飘散火星；`Tide` 为带起伏正弦弯月面的海潮焦散与微气泡），下方仅在推荐档位淡入提示文字。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500（带 `preconnect`、`display=swap`，唯一外部依赖），字体栈 `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`，`body` 设 `-webkit-font-smoothing: antialiased`。

- 舞台背景 `#0e0e0d`（本控件为原生深色热感表面，浅色与深色系统主题均保持深色舞台以保证高对比）；卡片背景 `#171716`、边框 `1px solid #222220`；轨道底 `#222220`、刻度点 `#4a4a46`。
- 强文字 `#f2f2ee`（激活主题钮与圆点、最低档位名）；弱化文字 `#7d7d78`（未激活主题钮、标题前缀 `Depth`、两端标签 `Swifter` / `Deeper`、底部推荐注脚 `Suggested`）。未激活主题钮悬停切 `#f2f2ee`。
- 档位名颜色（`transition: color 0.5s`）：
  - `Ember` 四档：`0–25` `Calm` `#f2f2ee`、`26–50` `Steady`（默认 `36`）`#e9b8a8`、`51–75` `Fierce` `#ff8a66`、`76–100` `Blaze` `#ff6a3d`。
  - `Tide` 四档：`0–25` `Mist` `#f2f2ee`、`26–50` `Brook` `#a9dcf7`、`51–75` `Current` `#5cbcf2`、`76–100` `Abyss` `#3d8bff`。

## 结构与数值（桌面 1440 与手机 390 尺寸一致，零横向滚动）

- 舞台容器：`min-height: 100vh`，垂直 flex 居中、`gap: 22px`、`padding: 48px 20px`。
- 主题切换组（`role="group" aria-label="Theme"`）：横向 flex、`gap: 22px`。两个 `<button type="button" aria-pressed>`：`display: flex; align-items: center; gap: 8px; padding: 0; border: 0; background: none; font-size: 14px; line-height: normal; transition: color 0.2s`。文字左侧一枚 `6×6px` 圆形 `<i>`（`background: currentColor; transition: opacity 0.2s`），激活 `opacity: 1`，未激活 `opacity: 0`。
- 卡片：`width: min(340px, 100%)`（`340×162px`）、`padding: 20px 20px 18px`、`border-radius: 22px`、`border: 1px solid #222220`、`background: #171716`。
  - 标题行 `<p>`：`margin: 0; display: flex; align-items: baseline; gap: 8px; font-size: 17px; line-height: 20px; font-weight: 400`。左 `Depth`（`#7d7d78`），右当前档位名（默认 `Steady`）。
  - 两端标签行：`display: flex; justify-content: space-between; margin: 20px 0 10px; font-size: 14px; line-height: 17px; color: #7d7d78`，左 `Swifter`，右 `Deeper`。
  - 滑块轨道（`role="slider" tabindex="0" aria-label="Reasoning depth" aria-valuemin="0" aria-valuemax="100"`）：`position: relative; width: 100%; height: 28px`（内部 `298×28px`）、`border-radius: 14px`、`background: #222220`、`touch-action: none; user-select: none; cursor: ew-resize`。内叠两层 `<canvas>`（按 `devicePixelRatio` 同步分辨率，首次绘制确保设置真实像素宽高）：
    1. 轨道画布（`position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 14px; overflow: clip`）：先在 `x = (i / 7) × width`（`i = 1..6`）、`y = height / 2` 绘制 6 颗半径 `1.75px` 的 `#4a4a46` 刻度点；再按填充宽 `fillW = 28 + (displayVal / 100) × (width - 28)` 绘制流体填充并自然盖住左侧刻度点。
    2. 溢出粒子画布（`position: absolute; left: -10px; top: -24px; width: calc(100% + 20px); height: 62px; pointer-events: none`）：当强度 `> 50` 时在填充前沿上方生成柔和飘升粒子（`Ember` 为暖橙/浅金火星，`Tide` 为半透明水珠），高档位（如 `80`）同时可见约 4–10 颗细小火星向外向上淡出。
  - 底部注脚：`margin: 10px 0 0 2px; font-size: 14px; line-height: 17px; color: #7d7d78; transition: opacity 0.3s`，文案 `Suggested`；仅 `26 ≤ value ≤ 50` 时 `opacity: 1`，其余档位 `opacity: 0`（始终占位不塌陷卡片高度）。

## Canvas 流体渲染与交互

- **数值平滑**：拖拽或按键改变目标值后，显示值每帧以指数平滑（系数约 `0.22`）追随；页面初始化或带 URL 参数时直接贴合目标值。
- **Ember 流体**：裁剪为圆角胶囊 `(0, 0, fillW, 28, 14)`，内绘 2D 过程噪声/多层正弦涡流热斑向右流动。低档位暗褐余烬（`#463d38 → #54322a`），中档位铁锈深红（`#573027 → #79281b → #a52a18`），高档位炽红橙焰（`#7e281b → #c0351b → #e75324`），最高档位（`76–100`）前沿亮出琥珀至白热核心（`#a12918 → #dc4b21 → #ffaa66 → #ffe8c4`）。
- **Tide 流体**：左侧半径 `14px` 圆弧，右前沿为轻微起伏正弦液面 `x(y) = fillW - 3 + sin(y × 0.28 + phase × 3.2) × 3`；内部按强度由灰青过渡至蔚蓝深海（`#3e4a51 → #3086b2 → #2a85c6 → #1e4cbd`），叠加青白焦散光纹与 7–18 颗微小气泡漂移。
- **交互与键盘**：轨道支持 Pointer Capture 点击直达与拖拽；键盘 `ArrowRight` / `ArrowUp` `+5`、`ArrowLeft` / `ArrowDown` `-5`、`PageUp` `+10`、`PageDown` `-10`、`Home` `0`、`End` `100`。主题钮与滑块均有清晰 `:focus-visible` 2px 描边（Ember `#e9b8a8`、Tide `#a9dcf7`）。
- **减少动态 `prefers-reduced-motion: reduce`**：停 rAF 循环，冻结在静态首帧且不生成上升粒子，关闭颜色与透明度过渡。
- **URL 参数**：`?theme=ember|tide`（默认 `ember`）、`?value=0..100`（默认 `36`）、`?static=1`（冻结在确定性静态帧）。`preview.png` 用 `640×400` 视口（2× 缩放出 `1280×800`）配 `?theme=ember&value=80` 展示炽热 `Blaze` 态与前沿火星。

English summary: a dark-surface AI reasoning depth slider card (`340×162`, `border-radius: 22px`, `#171716` on `#0e0e0d` stage) with an `Ember` / `Tide` theme toggle above it. Inside the `298×28` pill track (`#222220`), two stacked DPR-synced canvases draw six evenly spaced `#4a4a46` tick dots, an animated procedural fluid fill (`fillW = 28 + value/100 × 270`, molten plasma with white-hot leading bloom for `Ember` and caustic ocean waves with a sine-wave meniscus and micro-bubbles for `Tide`), and overflow rising sparks/droplets when `value > 50`. Four tiers update the header readout color (`0.5s`) and show `Suggested` only in the `26–50` band. Supports pointer-capture drag, keyboard stepping (`±5`/`±10`/`Home`/`End`), `:focus-visible`, `prefers-reduced-motion`, and `?theme=ember|tide&value=0..100&static=1`.
