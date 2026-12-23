# Prompt

> 技法参考 Cue 组件 Lenticular Dual-View Card（https://www.cuedesign.space/?c=cue333），本文按公开预览实测数值重写，代码与日夜同构双联工作室建筑插画内联 SVG 全自写（零外链图）。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：3D 光学柱面光栅双视角卡片（`Lenticular Dual-View Card`）。一张居中圆角立卡在 `900px` 透视舞台内随指针划过、触摸拖拽、底栏左右按钮或键盘方向键于 `-19.2°` 至 `+19.2°` 之间平滑偏转，通过超幅视差画框、动态横向扫幕 `mask-image`、中段钟形光学微虚焦（`0 → 1.05px → 0`）与细密竖向光栅棱镜高光，将同一座地中海雕塑拱门庭院的「白昼 ↔ 静夜」两幅原创内联 SVG 无缝交融切换，弹簧收敛即停 `rAF`（严格 `0` 空转）：

1. **顶部声明、字体与双主题令牌**：
   - 顶部注明参考 Cue · `Lenticular Dual-View Card`（`https://www.cuedesign.space/?c=cue333`）与中英双语 MIT 原创声明。
   - 仅用 Google Fonts 固定字重 `Inter:wght@400;500`（带 `preconnect` 与 `display=swap`），回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.lntc-sr` 预热 400/500 并调用 `document.fonts.load`。
   - 全部类名与变量使用 `.lntc-*` / `--lntc-*`（严禁 `--ink*`、`--toast*`、`?scheme=`）。
   - 三层双主题（`:root` 浅色、`@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]` 深色、`:root[data-theme="light"]` 浅色），`<head>` 同步脚本只读 `?theme=light|dark`，并监听 `matchMedia('(prefers-color-scheme: dark)') change`：
     - 浅色：`--lntc-bg: #f7f6f2`、`--lntc-card-bg: #e9e8e4`、`--lntc-btn-on-bg: #1a1a1d`、`--lntc-btn-on-fg: #ffffff`、`--lntc-btn-off-bg: #ececee`、`--lntc-btn-off-fg: #6b6b73`、`--lntc-label: #62626a`、`--lntc-rim-outer: rgba(17,17,24,0.10)`、`--lntc-rim-inner: rgba(255,255,255,0.50)`；
     - 深色：`--lntc-bg: #101114`、`--lntc-card-bg: #1c1d22`、`--lntc-btn-on-bg: #f3f3f6`、`--lntc-btn-on-fg: #141417`、`--lntc-btn-off-bg: #23242a`、`--lntc-btn-off-fg: #8c8c96`、`--lntc-label: #a0a0aa`、`--lntc-rim-outer: rgba(255,255,255,0.14)`、`--lntc-rim-inner: rgba(255,255,255,0.18)`。

2. **精确几何与柱面光栅光学算法（`1440×900` Δ0px & `390×844` 零溢出）**：
   - 外舞台 `.lntc-bd`：`min-height: 100vh; display: grid; place-items: center; padding: 56px 16px; background: var(--lntc-bg); overflow-x: clip;`
   - 居中栈 `.lntc-in`：桌面 `width: 340px;`（`1440×900` 下居中 `340×481px`）；`<= 420px` 缩为 `width: min(312px, calc(100vw - 48px));` 确保 3D 透视旋转后在 `390×844` 严格零横向溢出！
   - 3D 舞台 `.lntc-stage`：`width: 100%; aspect-ratio: 340 / 425; perspective: 900px; touch-action: pan-y; cursor: grab;`（`tabindex="0" role="slider" aria-label="Lenticular angle" aria-valuemin="0" aria-valuemax="100"`，支持 `ArrowLeft`/`ArrowRight`/`Home`/`End` 键盘控制）。
   - 卡片 `.lntc-card`：`width: 100%; height: 100%; border-radius: 26px; overflow: hidden; background: var(--lntc-card-bg); position: relative;`
     - `::after` 玻璃厚边高光：`inset: 0; border-radius: 26px; pointer-events: none; box-shadow: inset 0 0 0 1px var(--lntc-rim-outer), inset 0 0 0 2.5px var(--lntc-rim-inner);`
     - 细密光栅竖纹与随角度平移的镜面光泽层 `.lntc-ribs`：`repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, rgba(0,0,0,0.03) 1px 2.5px, transparent 2.5px 4px)` 叠一条宽柔和白光斜带。
     - 随归一化角度 `t ∈ [0, 1]`（`0` 为 `Left view`，`0.5` 为 `Turning`，`1` 为 `Right view`）同步驱动：
       - 卡片 3D 偏转：`transform: rotateY(${(-19.2 + t * 38.4).toFixed(3)}deg);`（`prefers-reduced-motion: reduce` 减至 `±5deg`）；
       - 超幅视差画框 `.lntc-pics`（`width: 112%; height: 112%; left: -6%; top: -6%; position: absolute;`）：`transform: translateX(${(10.56 - t * 21.12).toFixed(2)}px);`；
       - 光学中段微虚焦：`blurPx = +(1.05 * Math.sin(t * Math.PI)).toFixed(2)`（两端 `0px` 锐利，中段约 `1.05px`）；
       - 底画 `.lntc-a`（白昼视角）：`transform: translateX(${(-t * 14).toFixed(2)}px) scale(${(1 + t * 0.025).toFixed(4)}); filter: blur(${blurPx}px);`；
       - 顶画 `.lntc-b`（静夜视角）：`opacity: ${t <= 0.005 ? 0 : 1}; transform-origin: 50% 18%; transform: translateX(${(15.23 * (1 - t)).toFixed(2)}px) scale(${(1.0865 - t * 0.04).toFixed(4)}); filter: blur(${blurPx}px); mask-image: linear-gradient(to right, #000 ${(t * 180 - 80).toFixed(1)}%, transparent ${(t * 180).toFixed(1)}%);`（如 `t=0.46` 时左半清晰呈现静夜靛蓝与暖灯、右半呈现白昼赤陶阳光，中段柔融！）。

3. **两幅同构日夜双联工作室插画（100% 原创内联 SVG，`viewBox="0 0 380 476"`，零外链图）**：
   - 两幅画的拱门外墙、半圆拱洞、左侧细立石柱、海平面与右下盆栽龙舌兰轮廓几何完全重合，形成真实光栅同位变幻：
     - **Left view（`Solstice Day`）**：赤陶暖橘外墙（`#cf6b49`）配深陶拱圈（`#9e462b`）、拱内暖杏日光天穹（`#f6cca4`）+ 偏左上白炽太阳圆盘 + 钴蓝海面带（`#3364b4`）+ 暖砂滩地 + 米白石柱 + 右下赤陶盆绿叶龙舌兰 + 地面暖白日光与冷灰斜影。
     - **Right view（`Solstice Night`）**：深午夜靛蓝外墙（`#282f5c`）配暗青拱圈（`#1a2042`）、拱内深空星穹（`#171e42`）+ 细碎微星 + 右上银白弯月 + 拱顶垂吊暖琥珀圆球吊灯（`#f8d38d` 带多层径向暖光晕）+ 静夜蓝海面 + 冷月光石柱与深蓝长影。

4. **底部导航、弹簧物理、URL 参数与封面**：
   - 底栏 `.lntc-nav`：`margin-top: 18px; height: 38px; display: flex; align-items: center; justify-content: center; gap: 10px;`
     - 左钮（`38×38 r:10px`，`<` SVG，`aria-label="Turn to the left view"`）；
     - 中间状态文本（`width: 84px; text-align: center; Inter 13px/15.6px w500 var(--lntc-label)`）：`Left view`（`t < 0.2`）、`Turning`（`0.2..0.8`）、`Right view`（`t > 0.8`）；
     - 右钮（`38×38 r:10px`，`>` SVG，`aria-label="Turn to the right view"`）；端点不可再转方向切 `.off` 弱灰态。
   - 阻尼弹簧（`k=150, c=24`）平滑跟随指针划动、拖拽、点击与键盘操作，当 `|t - target| < 0.0005 && |v| < 0.0005` 时吸附终点并**立即停止 `rAF`**（严格 `0` 空转）。
   - 支持 `?theme=light|dark`、`?view=left|mid|right`、`?t=0..1`、`?static=1`。
   - **封面截图**：`1280×800 @1x`，`?t=0.46&theme=light&static=1`。

English summary: A zero-dependency single-file HTML Lenticular Dual-View Card (`Inter` 400/500 via Google Fonts, `.lntc-*` / `--lntc-*`, light/dark themes via `?theme=light|dark`, `?view=left|mid|right`, `?t=0..1`, `?static=1`). A `340×425px` rounded card (`26px` radius, `perspective: 900px`, double inset rim highlight, fine vertical lenticular ribs) tilts smoothly between `-19.2deg` and `+19.2deg` via pointer hover/drag, bottom chevron controls (`Left view / Turning / Right view`), or keyboard arrows (`role="slider"`). An oversized `112%` parallax image stage blends two identically aligned original inline-SVG architectural illustrations — `Solstice Day` (terracotta Mediterranean arch, sunlit apricot sky, cobalt sea, white column, potted agave) and `Solstice Night` (midnight indigo arch, crescent moon, glowing hanging amber lantern) — using a horizontal linear-gradient `mask-image` sweep and mid-turn optical blur (`1.05 * sin(πt) px`). Critically damped spring cancels `rAF` upon settling (`0` idle `rAF`). Captured at `1280×800 @1x` with `?t=0.46&theme=light&static=1`.
