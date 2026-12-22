# Prompt

> 技法参考 Cue 组件 Mood-Reactive Counter Pill（https://www.cuedesign.space/?c=cue357），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：居中展示的情绪联动触感计数器胶囊。中央深色圆角胶囊内置一枚 11 瓣扇贝圆云吉祥物与 `JetBrains Mono` 按位差异纵滑模糊滚动里程表数字（初始 `1,248`），两侧配圆形 `-` / `+` 步进按钮（支持单击 ±1、长按加速连发、`Shift` 点击 ±10），下方附操作提示行、24 种完整情绪迷你选择网格与当前情绪标签；计数增减与点击情绪格均会触发吉祥物颜色渐变、五官缩放交叉淡入淡出与弹性挤压拉伸。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@500;600&display=swap`
- 字体栈：
  - 正文/提示/标签：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`
  - 计数数字：`'JetBrains Mono', ui-monospace, Consolas, monospace`
  - `body` 开启 `-webkit-font-smoothing: antialiased`。
- 精确字号 / 字重 / 行高 / 字距（1440×900、640×400 封面与 390×844 一致）：
  - 胶囊数字 `.mc-pill`：`28px` / `600` / `line-height: 1`（滚轮槽高 `1.2em = 33.6px`）/ `letter-spacing: -0.02em`（`-0.56px`）/ `font-variant-numeric: tabular-nums`。
  - 操作提示 `.mc-hint`：`12px` / `400` / `line-height: 1.25`（`15px`）/ `normal`。
  - 底部情绪名 `.mc-cap`：`13px` / `500` / `line-height: 1.25`（`16px`）/ `normal`，`text-transform: capitalize`。
- **浅色主题（默认）**：
  - 舞台背景 `--bg`: `#ffffff`
  - 胶囊背景 `--pill-bg`: `#17181a`，胶囊字色 `--pill-fg`: `#f4f3ee`
  - 圆形 `-`/`+` 按钮底色 `--step-bg`: `rgba(23, 24, 26, 0.05)`，悬停 `--step-bg-hover`: `rgba(23, 24, 26, 0.09)`，图标色 `--fg`: `#17181a`
  - 操作提示字色 `--hint-fg`: `#767570`（与白底对比度 ≥ 4.5:1）
  - 底部情绪标签字色 `--cap-fg`: `#666560`
  - 迷你情绪格选中底 `--mini-on`: `rgba(23, 24, 26, 0.08)`
  - `:focus-visible` 焦点环：`2px solid #3d50e8`（按钮 `outline-offset: 2px`，胶囊 `outline-offset: 3px`）
- **深色主题（`@media (prefers-color-scheme: dark)` 或 `?theme=dark`）**：
  - 舞台背景 `--bg`: `#111113`
  - 胶囊背景 `--pill-bg`: `#1e2024`（叠 `box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12)`），字色 `--pill-fg`: `#f4f3ee`
  - 圆形步进按钮底 `--step-bg`: `rgba(255, 255, 255, 0.08)`，悬停 `rgba(255, 255, 255, 0.14)`，图标色 `--fg`: `#f4f4f5`
  - 提示字色 `--hint-fg`: `#94938e`，情绪标签 `--cap-fg`: `#b0afa9`，迷你格选中底 `--mini-on`: `rgba(255, 255, 255, 0.14)`，焦点环 `#7586ff`。

## 结构与精确几何（1440×900 与 390×844 零横向溢出）

- 全屏居中舞台 `.mc-page`：`display: flex; width: 100%; min-height: 100vh; min-height: 100dvh; align-items: center; justify-content: center; padding: 48px 16px; background: var(--bg);`
- 主内容列 `.mc-demo`：`display: flex; flex-direction: column; align-items: center; gap: 26px; max-width: 100%; min-width: 0;`（桌面端精确 `498 × 231px`，移动端 `314 × 267px` 零溢出）。
- **第 1 行：控制行 `.mc-row`**：`display: flex; align-items: center; gap: 14px;`（精确 `293.4 × 56px`）。
  - 左侧减号按钮 `.mc-step[data-dir="-1"]` 与右侧加号按钮 `.mc-step[data-dir="1"]`：均为 `48px × 48px`、`border-radius: 50%`、`border: 0`、`background: var(--step-bg)`、`color: var(--fg)`、`display: grid; place-items: center;`；悬停 `scale(1.06)`、`:active` `scale(0.9)`；内嵌 `18×18` SVG（减号 `M5 12h14`，加号 `M12 5v14M5 12h14`，`stroke-width="2.4" stroke-linecap="round"`）。
  - 中央黑色计数胶囊 `.mc-pill`（`role="status" aria-live="polite" tabindex="0"`）：
    - `display: inline-flex; align-items: center; gap: 10px; height: 56px; padding: 0 22px 0 8px; border: 0; border-radius: 999px; background: var(--pill-bg); color: var(--pill-fg); font: 600 28px/1 'JetBrains Mono', ui-monospace, Consolas, monospace; letter-spacing: -0.02em; white-space: nowrap;`（4 位含逗号如 `1,248` 精确宽 `169.4px × 56px`）。
    - 左侧吉祥物 SVG `.mc-face`：`width: 46px; height: 46px; flex-shrink: 0; overflow: visible; display: block; transform-origin: 50% 70%;`。
    - 右侧里程表数字 `.mc-num`：`display: inline-flex; height: 1.2em; overflow: hidden; font-variant-numeric: tabular-nums;`；每位数字槽 `.mc-slot`：`position: relative; display: inline-block; width: 0.6em; height: 1.2em; text-align: center;`；千位逗号/负号槽 `.mc-slot.narrow`：`width: auto; min-width: 0.3em;`；字符 `.mc-ch`：`position: absolute; inset: 0; display: block; line-height: 1.2em;`（在 `.narrow` 内静态字符为 `position: relative` 撑开自然逗号宽）。
- **第 2 行：提示行 `.mc-hint`**：`margin-top: -12px; font: 400 12px/1.25 Inter, ui-sans-serif, system-ui, sans-serif; color: var(--hint-fg); text-align: center;`，文案精确为：`Tap to step by 1 · hold to repeat · Shift-click for 10`。
- **第 3 行：24 情绪网格 `.mc-strip`（`role="group" aria-label="Choose mood"`）**：
  - 桌面端：`display: grid; grid-template-columns: repeat(12, 36px); gap: 6px; max-width: 100%;`（12 列 × 2 行 = `498 × 78px`）。
  - 移动端 `@media (max-width: 520px)`：`grid-template-columns: repeat(8, 34px);`（8 列 × 3 行 = `314 × 114px`），`.mc-mini` 同步改 `34px × 34px`，保证 `390×844` 零横向溢出。
  - 每枚迷你格 `.mc-mini`：`width: 36px; height: 36px; padding: 3px; border: 0; border-radius: 10px; background: transparent; cursor: pointer; transition: background 0.2s, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);`，悬停 `translateY(-2px) scale(1.08)`，选中 `.on` `background: var(--mini-on);`。
- **第 4 行：当前情绪名 `.mc-cap`**：`font: 500 13px/1.25 Inter, ui-sans-serif, system-ui, sans-serif; color: var(--cap-fg); text-transform: capitalize; min-height: 16px;`（默认 `Love`）。

## 24 枚波浪花瓣吉祥物与精准色表（`viewBox="0 0 48 48"`）

- **统一 11 瓣扇贝圆云外廓**：11 枚外凸圆瓣 `r="5.2"` 均匀分布于圆心 `(24, 24)`、半径 `17.2`（角度 `k * 2π / 11`，`k = 0..10`）+ 中心主圆 `cx="24" cy="24" r="18.6"`；主体色由 `.mc-body` 控制并带 `transition: fill 0.6s cubic-bezier(0.4, 0, 0.2, 1)`；主胶囊大头像额头叠高光椭圆 `<ellipse cx="18" cy="15" rx="6" ry="3.2" fill="#fff" opacity="0.35" transform="rotate(-25 18 15)"/>`。五官描边与瞳孔主色为 `#1c1b1f`（腮红 `#ff8fa6` `opacity="0.75"`，红心 `#ff3b6b`，舌头 `#ff7a8a`，泪滴/汗滴 `#7ec8ff`）。
- **24 种情绪精确顺序、底色与五官**（第 1 行 0–11，第 2 行 12–23）：
  1. `joy` `#FFD84D`：弯月笑眼 + 开口笑含粉舌 + 粉腮红
  2. `love` `#FF9EC0`（**默认选中**）：双实心红心眼 `#ff3b6b` + 微笑弧 + 粉腮红
  3. `proud` `#FFC45C`：扬眉 + 弯月笑眼 + 自信斜笑 + 四角星闪光
  4. `excited` `#FFE066`：扬眉 + 五角星眼 + 竖椭圆欢呼嘴 + 双星闪光
  5. `cheeky` `#FFB36B`：左眨弯眼 + 右亮圆眼 + 吐粉舌 + 腮红
  6. `calm` `#A8E6C9`：微闭平眼 + 温和微笑 + 腮红
  7. `content` `#BDE9A8`：弯月笑眼 + 猫咪 `w` 微笑嘴
  8. `cool` `#8FD3FF`：单挑眉 + 斜视圆眼 + 自信歪嘴笑
  9. `neutral` `#F2EFE6`：圆点眼 + 短平嘴
  10. `curious` `#D7E8FF`：挑眉 + 高光大椭圆眼 + 小 o 惊奇嘴
  11. `shy` `#FFC8D6`：八字软眉 + 偏视圆眼 + 腼腆小嘴 + 腮红
  12. `rich` `#B6F08A`：扬眉 + 双 `$` 符号眼 + 开口笑 + 星闪
  13. `surprised` `#FFF0A8`：挑眉 + 白底黑瞳圆大眼 + 竖椭圆惊讶嘴
  14. `nervous` `#FFD9A0`：八字眉 + 高光大眼 + 波浪嘴 + 额角蓝汗滴
  15. `sleepy` `#CDBEFF`：下垂闭眼弧 + 小嘴 + 右上 `zZ` 睡眠符
  16. `bored` `#D9D6CE`：平直半睁眼 + 平直嘴
  17. `sad` `#9DBBFF`：八字眉 + 下垂眼 + 倒弯哭嘴 + 左泪滴
  18. `crying` `#86AEFF`：八字眉 + 双高光湿润大眼 + 波浪嘴 + 泪滴
  19. `dizzy` `#E2C6FF`：双螺旋眼 + 锯齿晕嘴
  20. `sick` `#C8E58A`：泛绿脸晕 + 八字眉 + 紧闭平眼 + 波浪嘴
  21. `annoyed` `#FFB08A`：`> <` 挤眼 + 平直嘴
  22. `angry` `#FF7A5C`：倒八字怒眉 + 半月怒眼 + 倒弯嘴 + 额角红青筋 `#e5303f`
  23. `furious` `#FF5047`：倒八字怒眉 + 怒眼 + 白底咬牙格嘴 + 青筋 + 双侧怒气线
  24. `dead` `#C9C9C9`：双 `× ×` 眼 + 吐粉舌

## 动效、交互、减少动态与截图参数

- **按位差异纵滑模糊里程表（`380ms`）**：仅变动字符位执行 `in-up`/`out-up`（递增）或 `in-down`/`out-down`（递减），伴随 `translateY(±100%)`、`opacity: 0` 与 `filter: blur(2px)` 弹入曲线 `cubic-bezier(0.22, 1.2, 0.36, 1)`。
- **表情交叉淡入淡出 & 挤压拉伸**：切换情绪时旧五官 `.mc-feat.out` `420ms` 微放淡出，新五官 `.mc-feat.in` `600ms` 自 `scale(0.82)` 弹入；睁眼表情带 `4.8s` 周期眨眼（迷你格与 `?static=1` 禁眨眼）；增减计数时主头像触发轻快弹性挤压拉伸（`~340ms` 可中断）。
- **完整交互与键盘**：单击 ±1、长按 `360ms` 后加速连发（`110ms → 55ms`）、`Shift` 点击 ±10；连续步进自动联动情绪升/降，亦可点击任意 24 枚情绪格即时切换；支持方向键/`+`/`-`（配 `Shift` ±10）与 `Tab` 焦点环。
- **`prefers-reduced-motion: reduce`**：将数字滚动、五官切换与眨眼动画缩至 `1ms`，关闭颜色长过渡与头像挤压弹跳。
- **URL 参数**：`?mood=<name>`（默认 `love`）、`?count=<int>`（默认 `1248`，格式化为 `1,248`）、`?static=1`（冻结开场动画与眨眼直出定格态）、`?theme=light|dark`。
- **封面截图配置**：`640×400` 视口（`2×` → `1280×800`）+ `?mood=love&count=1248&static=1`。

English summary: a centered mood-reactive tactile counter pill (`Inter` 400/500 + `JetBrains Mono` 500/600, light `#ffffff` / dark `#111113`). The main row (`293.4×56`, `gap: 14px`) pairs two `48×48` circular `-`/`+` stepper buttons (`rgba(23,24,26,0.05)`) around a `#17181a` pill (`height: 56px`, `padding: 0 22px 0 8px`, `gap: 10px`, `border-radius: 999px`, width `169.4px` for `1,248`) housing a `46×46` 11-petal scalloped cloud-blob mascot SVG (`viewBox="0 0 48 48"`) and a `28px/1` `600` `-0.02em` JetBrains Mono per-digit vertical blur odometer. Below sit a `12px` `#767570` hint line (`Tap to step by 1 · hold to repeat · Shift-click for 10`), a `12×2` grid of `36×36` mini mood buttons (`gap: 6px`, switching to `8×3` `34×34` at `≤520px` for zero overflow on 390px) covering all 24 color-coded expressive moods (`joy`, `love`, `proud`, `excited`, `cheeky`, `calm`, `content`, `cool`, `neutral`, `curious`, `shy`, `rich`, `surprised`, `nervous`, `sleepy`, `bored`, `sad`, `crying`, `dizzy`, `sick`, `annoyed`, `angry`, `furious`, `dead`), and a `13px/500` `#666560` capitalized mood caption. Supports press-and-hold repeat, Shift ±10, mood-count coupling, keyboard arrows, reduced-motion fallback, and `?mood=love&count=1248&static=1` captured at `640×400`.
