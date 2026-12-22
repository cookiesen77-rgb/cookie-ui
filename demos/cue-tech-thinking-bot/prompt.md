# Prompt

> 技法参考 Cue 组件 Thinking Bot（https://www.cuedesign.space/?c=cue390），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一个极简的 AI 智能体思考状态指示器。居中横向排布着一个 `41.6×41.6` 的自绘 SVG 小机器人和右侧单行状态词；开场三枚灰点波浪弹跳并向中央收拢，弹性撑开成圆角胶囊机器人头部并眨眼睁开双眼，随后在四个状态阶段（`Ideating` 灯泡、`Studying` 圆框眼镜、`Scanning` 放大镜、`Learning` 学士帽）间每 `4.2s` 循环切换，文字逐字掠过一道柔和的深色扫光波。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）加载 `Inter` 字重 `400`；字体栈 `Inter, ui-sans-serif, system-ui, -apple-system, sans-serif`，`body` 开启 `-webkit-font-smoothing: antialiased`。
- 状态文字：`24px` / 字重 `400` / 行高 `28.8px`（`1.2`） / 字距 `-0.24px`（`-0.01em`）。
- 浅色主题（默认）：
  - 页面背景 `#ffffff`；
  - 机器人头部填充 `#757571`；开场三点左 `#757571`、中 `#cfcfcb`、右 `#b7b7b2`；双眼 `#ffffff`；
  - 道具深色线条与帽体 `#232321`；道具镜片半透明白（眼镜 `rgba(255,255,255,0.14)`、放大镜 `rgba(255,255,255,0.22)`）；灯泡本体与帽穗 `#6e6e6a`；
  - 状态文字静息色 `#a3a39f`，扫光峰值色 `#1c1c1c`；减少动态静态色 `#52524f`；
  - `:focus-visible` 焦点环：`2px solid #232321`，`outline-offset: 8px`，`border-radius: 12px`。
- 深色主题（`@media (prefers-color-scheme: dark)`）：
  - 页面背景 `#111112`；
  - 机器人主体 `#9c9c96`；三点左 `#9c9c96`、中 `#52524f`、右 `#70706c`；双眼 `#111112`；
  - 道具线条与帽体 `#e8e8e4`；灯泡与帽穗 `#b8b8b2`；
  - 文字静息色 `#6e6e6a`，扫光峰值色 `#f4f4f0`，减少动态静态色 `#c4c4be`；焦点环 `#e8e8e4`。

## 结构与数值（1440×900 与 390×844 均居中且无横向滚动）

- 页面容器：`min-height: 100dvh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg);`
- 指示器按钮 `<button type="button" class="tbt">`（零边框背景，天然支持点击和键盘聚焦切换阶段）：
  - `display: inline-flex; align-items: center; gap: 12.8px; height: 41.6px; padding: 0; border: 0; background: transparent; cursor: pointer;`
- 左侧 SVG 角色：`width: 41.6px; height: 41.6px; viewBox="-13 -13 26 26"; overflow: visible; flex-shrink: 0;`（1 SVG 单位 = 1.6px）。
  - **开场三点汇聚（0–850ms）**：三枚半径 `2.5`（视觉 `8px`）圆点水平位于 `x = -7, 0, +7`，先波浪轻弹再向 `x = 0` 聚拢融合，圆角矩形头（宽 `16.4`、高 `12.6`、圆角 `rx = 6.2`）以弹性曲线撑开，两只白色竖椭圆眼睛同步显现。
  - **常驻微动**：头部随正弦轻柔上下浮动（±0.8 单位，周期 `2.4s`）并微倾（±3°）；双眼每 `3.0–3.8s` 自然眨眼一次（`scaleY: 1 → 0.1 → 1`，约 `140ms`）。
  - **四阶段道具（每阶段 `4.2s` 循环）**：
    1. `Ideating`：头顶右上方弹出小灯泡（自绘灯泡轮廓、灯丝与灯座），轻柔发光脉动，眼神微仰；
    2. `Studying`：双圆框眼镜（`stroke-width: 0.85`、鼻梁与镜腿）佩戴在机器人双眼正前方，双眼在镜片后左右缓慢扫读；
    3. `Scanning`：右下方浮出带粗手柄（`stroke-width: 1.7`）与白色弧形高光的放大镜，沿小圆弧缓慢巡视，眼神跟随；
    4. `Learning`：头顶微倾戴着菱形学士帽与小垂穗，随呼吸轻微点头晃穗。
- 右侧状态词容器 `[role="status"]`：`height: 28.8px`，`transition: width 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)`，内置逐字 `<span>`：
  - **逐字符扫光**：由 `requestAnimationFrame` 驱动一道高斯/余弦光波（波宽约 `2.6` 字符、周期 `1.5s`）从左到右掠过整词，字符颜色在静息色 `#a3a39f` 与峰值色 `#1c1c1c` 间平滑插值。
  - **切词纵滑**：旧词向上滑出淡出（`0 → -8px`，`280ms`），新词自下方滑入淡入（`+8px → 0`，`320ms`，`cubic-bezier(0.2, 0.8, 0.2, 1)`）。

## 交互、键盘、减少动态与截图参数

- 点击指示器或按 `Enter` / `Space` / `ArrowRight` 立即切到下一阶段，`ArrowLeft` 回上一阶段，`R` 重播开场三点汇聚动画。
- `prefers-reduced-motion: reduce`：停止连续浮动、眨眼与扫光，静态清晰展示当前阶段机器人+道具与静态文字色，点击与键盘仍可切换四阶段。
- URL 参数支持：
  - `?phase=ideating|studying|scanning|learning|dots`：跳过开场直接进入对应阶段且道具完全就位；
  - `&freeze`（及可选 `&t=0.45`）：将扫光波峰值定格在词中段（默认 `t=0.45`，使中间 2–3 个字母呈现深色峰值）用于截屏对照。

English summary: a minimal centered AI thinking indicator on `#ffffff` (dark `#111112`) using Inter 400 (`24px / 28.8px`, `-0.24px` tracking). On the left sits a `41.6×41.6` SVG (`viewBox="-13 -13 26 26"`, gap `12.8px`) where three grey dots bounce and converge into a rounded-capsule bot head (`#757571`) with blinking white eyes, then cycle every 4.2s across four illustrated prop states: `Ideating` (lightbulb), `Studying` (round glasses), `Scanning` (magnifying glass), and `Learning` (mortarboard cap). On the right, per-character spans render a smooth 1.5s left-to-right shimmer wave (`#a3a39f` to `#1c1c1c`) with vertical slide transitions and width easing (`0.35s`). Clicking or pressing Space/Arrow keys steps stages, `R` replays the dot morph, and `?phase=studying&freeze` locks the glasses bot with mid-word shimmer for capture.
