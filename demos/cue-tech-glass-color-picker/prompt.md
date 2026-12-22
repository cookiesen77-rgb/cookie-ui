# Prompt

> 技法参考 Cue 组件 Glass ColorCard Picker（https://www.cuedesign.space/?c=cue293），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：毛玻璃卡片式取色器。静止时以一枚 `40px` 高的深色药丸按钮（色点 + `Accent color` + `#8997FC` + 向下尖角）呈现；点击后卡片沿 `clip-path` 展开为 `352×535px` 磨砂玻璃调色面板，同时一枚 `108×108px`（窄屏 `88×88px`）的液态色球经由 SVG `feGaussianBlur` + `feColorMatrix` 粘连滤镜从卡片左上牵丝脱出，落稳后浮现 `Aa` 与当前十六进制色值。面板内含可编辑色卡名、10 枚预设圆形色板、Hex 输入复制栏、带 `-` / `+` 步进钮与彩色渐变裁切轨道的 HSL 三滑块（`Hue` / `Saturation` / `Lightness`）、实时 WCAG 2.1 对比度读数区（`On white` / `On black` / `Text color`）及 `Reset` / `Copy CSS` / `Done` 底栏。

## 字体、颜色与浅/深双主题

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500;600`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased;`。
- 精确字号 / 字重 / 行高 / 字距：
  - 全局卡片基线：`12px / normal / 400 / letter-spacing: -0.006em`（`-0.072px`）。
  - 折叠胶囊名：`13px / 600`，胶囊色值：`12px / 400 / tabular-nums`。
  - 液滴色球大字 `Aa`：`22px / 22px / 600 / letter-spacing: -0.02em`；下方色值：`11px / 400 / tabular-nums`。
  - 顶部可编辑色卡名 `.gcp-name`：`14.5px / 600`。
  - Hex 输入行 `.gcp-hex`：`12.5px / 400 / tabular-nums / uppercase`；`Copy` 钮：`11.5px / 400`。
  - 分区标题（`Adjust`、`Contrast`）：`12.5px / 600`。
  - 滑块行与对比度行：`12px / 400`，对比度等级（`too low` / `AA large` / `AA` / `AAA`）：`11px / 400`。
  - 底栏链接（`Reset`、`Copy CSS`）：`12px / 400`；`Done` 按钮：`12px / 500`。
- CSS 变量命名严禁使用禁用前缀，统一用 `--page-bg` / `--card` / `--fg` / `--muted` / `--faint` / `--fill` / `--field` / `--line` / `--edge` / `--ring` / `--ok`：
  - 默认浅色页面 + 深色毛玻璃卡片（与封面及原件一致）：
    - `--page-bg: #f3f3f2`
    - `--card: rgba(34, 34, 38, 0.95)`
    - `--fg: #ececf0`，`--muted: rgba(236, 236, 240, 0.55)`，`--faint: rgba(236, 236, 240, 0.42)`
    - `--fill: rgba(255, 255, 255, 0.07)`，`--field: rgba(255, 255, 255, 0.06)`，`--line: rgba(255, 255, 255, 0.10)`，`--edge: rgba(255, 255, 255, 0.16)`
    - `--ring: #2b2b2f`，`--ok: #7fd69e`，`--badge-bg: #1c1c1f`，`--badge-fg: #ffffff`
  - 深色系统主题（`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）：`--page-bg: #141416`、`--card: rgba(36, 36, 40, 0.94)`、`--edge: rgba(255, 255, 255, 0.18)`。
  - 可选浅色卡片变体（`html[data-card="light"]` / `?card=light`）：`--card: rgba(250, 250, 252, 0.96)`、`--fg: #1d1d1f`、`--muted: rgba(29, 29, 31, 0.56)`、`--faint: rgba(29, 29, 31, 0.42)`、`--fill: rgba(0, 0, 0, 0.06)`、`--field: rgba(0, 0, 0, 0.045)`、`--line: rgba(0, 0, 0, 0.09)`、`--edge: rgba(0, 0, 0, 0.10)`、`--ring: #f3f3f5`、`--ok: #1f9d55`。
- `:focus-visible` 焦点环：`outline: 2px solid #6c8cff; outline-offset: 2px;`。
- 凡开启 `font-variant-numeric: tabular-nums` 的非等宽规则体，均加注释 `/* tnum-checked: Inter tabular-nums 冒号间隔正常无撑开 */`。

## 布局与精确几何（`960×600` 封面与 `1440×900` / `390×844` 零溢出）

- 舞台 `.gcp-backdrop`：`min-height: 100dvh; width: 100%; background: var(--page-bg); display: grid; place-items: center; padding: 24px 16px; box-sizing: border-box;`（`@media (max-width: 520px)`：`padding: 12px 16px 28px; align-items: start;`，确保 `390×844` 零横向溢出）。
- 外壳 `.gcp-wrap`：`position: relative; width: 100%; display: flex; justify-content: center; padding: 40px 0;`（不按视口高度缩放 padding；在 `960×600` 下卡片顶边位于 `y = 64px`，底边至 `599px`）。
- 动画舞台 `.gcp-stage`：`position: relative; width: min(352px, 100%); height: 535px; transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);`
  - 收起态：`transform: translate3d(0, 0, 0)`；卡片通过 `clip-path: inset(0 var(--pill-side) calc(100% - 40px) var(--pill-side) round 20px)` 裁成居中 `40px` 高胶囊（`--pill-side` 动态等于 `(cardWidth - pillWidth) / 2`）。
  - 展开态（`.is-open`）：
    - 桌面（`> 520px`）：`transform: translate3d(67px, 0, 0)`；色滴位于卡片左侧 `left: -134px; top: -21px; width: 108px; height: 108px;`（与卡片间隔 `26px`，整组宽 `486px` 精确水平居中）。
    - 窄屏（`≤ 520px`）：`transform: translate3d(0, 122px, 0)`；色滴位于卡片上方 `left: 26px; top: -116px; width: 88px; height: 88px;`。
- 毛玻璃卡片 `.gcp-card`：`width: 100%; height: 535px; border-radius: 17px; background: var(--card); backdrop-filter: blur(28px) saturate(1.7); box-shadow: inset 0 0 0 0.5px var(--edge), inset 0 1px 0 rgba(255, 255, 255, 0.07); transition: clip-path 0.45s cubic-bezier(0.22, 1, 0.36, 1);`，展开时 `clip-path: inset(0px round 17px)`。
- 卡片内区 `.gcp-body`（`padding: 14px`，内宽 `324px`），从上到下严格对应：
  1. **顶栏 `.gcp-head`**（`gap: 11px; padding-bottom: 12px`）：左侧 `38×38` 圆角 `10px` 色块钮（中心 `12×12` 当前色圆点；右下 `right: -4px; bottom: -4px` 叠 `16×16` 圆形编辑徽标 `#1c1c1f` 配 `0 0 0 1.5px var(--ring)` 与 `8×8` 白色铅笔 SVG）+ 右侧可编辑名称 `<input>`（高 `24px`，默认 `Accent color`）。
  2. `0.5px` 发丝线 `<hr>`。
  3. **10 枚预设色板 `.gcp-sw`**（`justify-content: space-between; padding: 12px 1px 10px`）：10 枚 `19×19` 圆钮，颜色依次为 `#8997FC`（默认激活）、`#A98BF5`、`#EE72B5`、`#F29A46`、`#F3CB4F`、`#55B97F`、`#62C8E3`、`#E8565A`、`#E9E9EC`、`#9B9BA1`。激活环 `box-shadow: 0 0 0 2px var(--ring), 0 0 0 3.5px var(--fg)`。
  4. **Hex 输入栏 `.gcp-hex`**（`height: 28px; border-radius: 8px; padding: 0 9px; gap: 8px; margin-bottom: 12px; background: var(--field); box-shadow: inset 0 0 0 0.5px var(--line)`）：`11×11` 色点 + 大写 Hex 输入框（默认 `#8997FC`）+ `Copy` 按钮。
  5. `0.5px` 发丝线 `<hr>`。
  6. **`Adjust` 区域**（`h4` `margin: 11px 0 9px`），3 组 HSL 滑块（默认 `#8997FC` 对应 `Hue = 233°` `Periwinkle`、`Saturation = 95%` `Vivid`、`Lightness = 76%`；**注意 `Lightness` 行右侧仅放 `76%` 数值盒，不显示形容词**，仅 `Hue` 与 `Saturation` 带形容词）：
     - 标签行 `.gcp-row`（`height: 24px; margin-bottom: 7px; color: var(--muted)`）：左侧标签（`Hue` / `Saturation` / `Lightness`）及形容词（`Periwinkle` / `Vivid`）均为 `var(--muted)`；右侧 `56×24px` 数值输入框（`border-radius: 7px; background: var(--field); box-shadow: inset 0 0 0 0.5px var(--line); color: var(--fg)`）。
     - 控条行 `.gcp-sl`（`height: 26px; gap: 7px; margin-bottom: 11px`）：左右各一枚 `24×24` 圆形 `-` / `+` 按钮（`background: var(--fill)`，内含 `9×9` SVG），中间 `flex: 1; height: 26px; border-radius: 999px; background: var(--fill); overflow: hidden;` 轨道：
       - 渐变填充层 `.gcp-grad`（`position: absolute; inset: 0;`）按滑块比例 `p ∈ [0,1]` 裁切右侧：`clip-path: inset(0 calc((1 - p) * (100% - 14px) + 7px) 0 0)`。
       - Hue 渐变精确色标：`linear-gradient(90deg, #f09595 0%, #f0d995 16.6%, #c3f095 33.3%, #95f0ac 50%, #95f0f0 66.6%, #95acf0 78%, #c395f0 88%, #f095d9 94%, #f09595 100%)`；Saturation 为 `hsl(H,0%,L%) → hsl(H,100%,L%)`；Lightness 为 `hsl(H,S%,6%) → hsl(H,S%,50%) → hsl(H,S%,96%)`。
       - 未填充区 5 枚 `3.5×3.5px` 微点位于轨道 `55%, 64%, 73%, 82%, 91%`（仅在滑块右侧显示 `opacity: 0.55`）。
       - 白色竖条滑块 `.gcp-thumb`：`top: 5px; bottom: 5px; width: 5px; margin-left: -2.5px; border-radius: 3px; background: #fff; box-shadow: 0 0 0 0.5px rgba(0,0,0,0.25); left: calc(7px + p * (100% - 14px))`。
  7. `0.5px` 发丝线 `<hr>`。
  8. **`Contrast` 区域**（`h4` `margin: 11px 0 9px`）：3 行（`.gcp-row`，`margin-bottom: 6px; height: auto; color: var(--muted)`，右侧数值 `b` 为 `color: var(--fg); font-weight: 400;`）实时 WCAG 2.1 对比度：
     - `On white`：`2.7 : 1` + `too low`（`<3` `too low`、`≥3` `AA large`、`≥4.5` `AA` 绿色 `--ok`、`≥7` `AAA` 绿色 `--ok`）
     - `On black`：`7.9 : 1` + `AAA`（`--ok`）
     - `Text color`：`Black`（或 `White`）
  9. `0.5px` 发丝线 `<hr>`。
  10. **底栏 `.gcp-foot`**（`padding-top: 11px; justify-content: space-between; align-items: center`）：左 `Reset`（带 `12×12` 复位箭头 SVG）+ `Copy CSS`（`gap: 16px`）；右 `Done` 药丸按钮（`height: 26px; padding: 0 13px; border-radius: 999px; background: var(--line)`）。

## 液态色滴、交互与 URL 参数

- **SVG 粘连色滴**：隐藏 `<svg>` 内定义 `#gcp-goo`（`feGaussianBlur stdDeviation="10"` + `feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"`）；展开/收起过渡期间在 `.gcp-goo` 上启用滤镜，主球沿 `0.9s cubic-bezier(0.55, 0, 0.2, 1)` 牵丝脱出至目标坐标，落稳后显示可点击 `.gcp-drop` 球体（`box-shadow: inset 0 2px 1px rgba(255,255,255,0.35), inset 0 0 0 0.5px rgba(255,255,255,0.25), inset 0 -12px 20px rgba(0,0,0,0.16)`，文字按亮度自动取 `#111111` 或 `#FFFFFF`，点击复制 hex）。
- **交互与键盘**：支持点击胶囊开合、点色板、拖拽/键盘（`ArrowLeft/Right`/`PageUp/Down`/`Home/End`）调三滑块、手动编辑名称与 Hex/数值框、`Reset` 还原、`Copy`/`Copy CSS` 复制、`Escape` 收起归还焦点；`prefers-reduced-motion: reduce` 禁用过渡与粘连滤镜。
- **URL 定格参数**：`?open=1`、`?swatch=0..9`、`?hex=8997FC`、`?theme=light|dark`、`?card=light`、`?static=1`（首帧直接落稳）。封面截取采用 `960×600` + `?open=1&static=1`。

English summary: a frosted glass color picker card (`Inter` 400/500/600) on a neutral `#f3f3f2` (light) / `#141416` (dark) backdrop. At rest it clips into a `40px` pill (`Accent color #8997FC`); clicking expands the `352×535px` dark translucent glass card (`rgba(34,34,38,0.95)`, `backdrop-filter: blur(28px) saturate(1.7)`, `border-radius: 17px`) while shifting right `+67px` on desktop (`+122px` down on `≤520px`) as a `108×108px` (`88×88px` mobile) glossy color orb separates via an SVG gooey metaball filter (`feGaussianBlur` + `feColorMatrix`), revealing contrast-adaptive `Aa` (`22px 600`) and `#8997FC` (`11px`). Inside (`padding: 14px`): `38×38` swatch tile with edit badge + editable name input, 10 circular `19px` preset swatches (`#8997FC` active with double ring), `28px` hex input with Copy button, three `26px` pill HSL sliders (`Hue` 233° Periwinkle, `Saturation` 95% Vivid, `Lightness` 76%) with `±` buttons, clipped gradient fill, 5 subtle right-side dots, and a `5×16px` white bar thumb, live WCAG 2.1 Contrast section (`On white 2.7 : 1 too low`, `On black 7.9 : 1 AAA`, `Text color Black` with `/* tnum-checked */`), and footer with `Reset`, `Copy CSS`, and `Done`. Supports full keyboard navigation, `Escape` close, `prefers-reduced-motion`, zero overflow at `390×844`, and `?open=1&static=1` captured at `960×600`.
