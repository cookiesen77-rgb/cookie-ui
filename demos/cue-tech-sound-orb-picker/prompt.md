# Prompt

> 技法参考 Cue 组件 Sound Orb Picker（https://www.cuedesign.space/?c=cue395），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张大圆角白卡内的「音效球体与弧形滚轮选择器」。左侧一颗 330px 的过程流云大理石 Canvas 球体，切换 12 档 UI 音效时平滑过渡三色调色板，点击球体或激活行圆钮时用 Web Audio 合成对应短音效并触发球体缩放脉冲；右侧是沿半径 640px 隐形圆弧排布的 12 项滚轮列表，距中心越远越向右弯、微倾、缩小并渐隐；卡片内缘覆以柔和毛玻璃与白色内晕边。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500（带 `preconnect`、`display=swap`，唯一外部依赖），字体栈 `Inter, system-ui, sans-serif`，`body` 设 `-webkit-font-smoothing: antialiased`。

- **浅色主题（默认）**：舞台 `#f3f3f1`；卡片 `#ffffff`、边 `1px solid #efefed`、内晕边 `inset 0 0 40px 18px #ffffff`；激活标题 `#141414`；序号、未激活标题、分类标签与底部提示 `#9b9b97`；播放圆钮 `#3a3a3a` 配白色播放三角。
- **深色主题（`@media (prefers-color-scheme: dark)`）**：舞台 `#0e0e0f`；卡片 `#161618`、边 `1px solid #26262a`、内晕边 `inset 0 0 40px 18px #161618`；激活标题 `#f2f2f0`；次要文字 `#88888d`；播放圆钮 `#e8e8e6` 配 `#141414` 播放三角。

## 结构与数值（桌面 1440 与手机 390，零横向滚动）

- 舞台容器：`min-height: 100vh; min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 48px 40px;`；在 **`@media (min-width: 640px) and (max-height: 680px)`** 时收紧为 `padding: 20px 40px`（确保 `1024×640` 视口下 `600px` 卡片上下各留 `20px` 边距，底圆角不被裁出视口）；`< 640px` 改为 `align-items: flex-start; padding: 60px 26px`。
- 卡片：`position: relative; display: flex; align-items: center; width: min(1040px, 100%); height: 600px; border-radius: 44px; border: 1px solid var(--card-border); background: var(--card-bg); overflow: hidden;`
- **左侧球体区（`flex: 0 0 52%; height: 100%; position: relative; cursor: pointer`，`role="button" tabindex="-1"`）**：
  - 球体 `<canvas>`：`position: absolute; top: 50%; left: 50%; width: min(330px, 100%); aspect-ratio: 1; border-radius: 50%; transform: translate(-50%, -50%); transition: transform 0.5s cubic-bezier(0.2, 0.9, 0.25, 1);`（1440 下精确 `330×330`、按 DPR 同步像素尺寸）。点击播放瞬间脉冲放大至 `scale(1.05)` 并扩散一圈 500ms 柔光环。
  - 球体下方 `bottom: 26px` 居中放 12px 当前分类名（位于 `.orb-stage` 内、无 `z-index`，刻意**置于 `z-index: 5` 柔雾与内晕边下方**而被底部柔雾柔和淡隐，不要提到柔雾层之上）；卡片左栏正下方 `left: 26%; bottom: 10px; transform: translateX(-50%); z-index: 6` 放 11px 次要色 `Click anywhere for audio`（位于柔雾层**上方**保持清晰，首次触发音效后 `opacity: 0`）。
- **右侧弧形滚轮（`<ul role="listbox" tabindex="0" aria-label="Sound effects">`）**：
  - `position: relative; flex: 0 0 48%; height: 100%; margin: 0; padding: 0 0 0 40px; list-style: none; overflow: hidden; user-select: none;`
  - 12 个 `<li role="option">`：`position: absolute; top: 50%; left: 40px; display: flex; align-items: baseline; gap: 14px; white-space: nowrap; transform-origin: 0 50%; cursor: pointer;`
  - 项内结构：
    1. 两位序号 `01`–`12`：`12px / 400`、`min-width: 18px`、`tabular-nums`、`#9b9b97`；
    2. 音效名：`28px / 400`、字距 `-0.56px`（`-0.02em`）、`transition: color 0.3s`（激活 `#141414`，非激活 `#9b9b97`；`:focus-visible` 时激活项底加 `1px` 下划线）；
    3. 仅激活项显示的播放圆钮：`40×40px`、`border-radius: 50%`、`margin: 0 2px 0 6px`、`align-self: center`、`background: #3a3a3a`，内置 `10×11` 白色 SVG 播放三角（光学右偏 `1px`）；
    4. 分类标签：`12px / 400`、`#9b9b97`。
- **卡片边缘 3 层渐进柔雾**（`position: absolute; inset: 0; border-radius: 44px; pointer-events: none; z-index: 5`）：
  - 层 1：`backdrop-filter: blur(4px)` + 径向遮罩 `radial-gradient(62% 50% at 50% 50%, transparent 68%, black 98%)`；
  - 层 2：`backdrop-filter: blur(14px)` + 径向遮罩 `radial-gradient(62% 50% at 50% 50%, transparent 80%, black 100%)`；
  - 层 3：`box-shadow: inset 0 0 40px 18px var(--card-bg)`。

## 弧形几何、过程球体与 12 套音效

- **弧形定位公式**：维护连续浮点位置 `pos`（弹簧阻尼追随目标索引，约 420ms 收敛）。对第 `i` 项令 `d = i - pos`、弧角 `a = clamp(d × 0.20, -1.30, 1.30)`、半径 `R = 640`：
  - `tx = 640 × (1 - cos(a))`
  - `ty = 640 × sin(a)`
  - `rot = -d × 6.3deg`
  - `scale = max(0.76, 1 - 0.08 × |d|)`
  - `opacity = max(0, 1 - 0.26 × |d|)`
  - 写入 `transform: translate3d(tx, calc(-50% + ty), 0) rotate(rot) scale(scale)`。
- **2D Canvas 球体**：用 `176×176` 离屏像素缓冲放大绘制到圆形裁剪区；先做球面透视投影（`nz = sqrt(1 − r²)`，`proj = 1 / (0.62 + 0.38·nz)`，`sx = nx·proj, sy = ny·proj`），再旋转 `30°` 得各向异性坐标：沿条纹方向 `along = sx·cos30° − sy·sin30°`（左下→右上斜向约 `-30°`）与垂直条纹方向 `across = sx·sin30° + sy·cos30°`。在 `across` 轴使用高于 `along` 轴 2–3 倍的采样频率，以低频 `fbm(along·0.95, across·2.15)` 域扭曲中频拉丝 `fbm(along·1.35 + warp, across·4.35 + warp·1.3)` 与高频丝绸 `fbm(along·2.35, across·7.6 + streak·1.15)`，叠加斜向正弦波纹 `0.5 + 0.5·sin(across·5.4 + (warp − 0.5)·3.6 + along·0.85)` 混合并 smoothstep，生成清晰、平行流动的左下至右上斜向丝带（非各向同性团状星云）；随后结合左上偏中主光（`ndotl = clamp(−0.28·nx − 0.34·ny + 0.88·nz, 0, 1)`）与球面边缘压暗（`limb = nz^0.44`）映射到暗→主→亮三色调色板（`0–0.48` 暗到主、`0.48–1` 主到亮），在条纹亮脊叠柔和珠光高光并在球缘加轻径向暗角（外缘 `rgba(0,0,0,0.26)`）。切换选项时三色调色板在 `450ms` 内平滑插值，`?static=1` 冻结在 `phase = 0`。
- **12 项原创音效（编号 · 名称 · 分类 · 球体暗/主/亮三色）**：
  1. `01 Warm pop` · `Tap`（`#4d200a / #d95b1e / #ffd066`）
  2. `02 Silk glide` · `Move`（`#5c1c1e / #e05a47 / #ffbfa3`）
  3. `03 Crisp tick` · `Tick`（`#3d1440 / #b03e8c / #f5a8d4`）
  4. `04 Detent click` · `Tick`（`#2f1c59 / #7c52e0 / #f7a6d8`）
  5. `05 Clipped` · `Success`（`#0f3d2e / #28a87a / #a3f0cc`）
  6. `06 Chime burst` · `Success`（`#173b36 / #39b89c / #d4f7b5`）
  7. `07 Dew drop` · `Drop`（`#122e4f / #2a82c9 / #9ce0ff`）
  8. `08 Ripple touch` · `Drop`（`#1c2366 / #4775ff / #b69cff`）
  9. `09 Dial snap` · `Select`（`#15284d / #2f6bd6 / #8fc4ff`）
  10. `10 Crystal bell` · `Note`（`#283652 / #6c8ec4 / #dceaff`）
  11. `11 Wood tone` · `Note`（`#472712 / #bd6f2f / #f5cf93`）
  12. `12 Soft settle` · `Welcome`（`#451e33 / #c9627b / #ffd9b8`）
- **Web Audio 与交互**：使用 Web Audio API 合成 12 种 60–450ms 短音效（静音或受限时静默容错，视觉脉冲照常）。支持鼠标滚轮切换、点选任意项、点球体/播放钮重播；键盘 `ArrowUp`/`ArrowDown`/`Home`/`End` 切换、`Enter`/`Space` 播放。`prefers-reduced-motion: reduce` 下冻结球体循环动画并关闭弹簧滚动。
- **URL 参数**：`?index=0..11`（默认 `0`）、`?static=1`（冻结在确定性静态帧）。`preview.png` 用 `1024×640` 视口（1.25× 缩放出 `1280×800`）配 `?index=3&static=1` 展示紫粉星云球与 `04 Detent click`。

English summary: a rounded `1040×600` (`border-radius: 44px`) sound effect picker card split 52% / 48%. On the left, a `330×330` 2D-canvas procedural marble orb smoothly interpolates 12 three-stop palettes and pulses (`scale(1.05)`) with a 500ms ring when synthesizing each short Web Audio tone. On the right, 12 sound rows ride an invisible `R = 640px` arc (`a = clamp(d × 0.20, -1.30, 1.30)`, `tx = R(1 - cos a)`, `ty = R sin a`, `rot = -6.3d deg`, `scale = max(0.76, 1 - 0.08|d|)`, `opacity = max(0, 1 - 0.26|d|)`) with an active `40×40` dark play button; three frosted vignette overlays soften the card edges. Supports wheel, click, keyboard navigation, light/dark themes, `prefers-reduced-motion`, and `?index=0..11&static=1`.
