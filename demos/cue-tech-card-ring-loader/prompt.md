# Prompt

> 技法参考 Cue 组件 Card Ring Preloader（https://www.cuedesign.space/?c=cue334），本文按公开预览实测数值重写，代码、展示词与 8 幅现代主义版画内联 SVG 作品全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：3D 倾仰卡片环预加载舞台（`Card Ring Preloader — Editorial`）。在浅灰页面底 `#f3f3f2`（深色 `#0d0d10`）居中展示一块 `max-width: 1392px; height: min(720px, calc(100vh - 48px))` 的纯白舞台框（深色 `#16161a`），底部横跨巨型 `Editorial` 排印字标，右上角显示等宽百分比进度，中央由 `perspective: 1800px` 3D 舞台驱动 8 张原创现代主义版画卡片演绎六阶段 `9400ms` 完整编排（入场升起 → 升至 12 点钟 → 顺时针扇开 8 卡圆环 → 3D 透视倾仰巡航 → 展平逆时针收拢回主角卡 → 落定静止并零空转 `rAF`）：

1. **外框、舞台、排印与进度读数**：
   - `.crl-shell`：`min-height: 100vh; display: grid; place-items: center; padding: 24px; background: var(--crl-outer);`（`<= 520px` 改 `padding: 12px 10px; align-items: start;`）。
   - `.crl-stage`（`role="progressbar" aria-label="Editorial preloader" aria-valuemin="0" aria-valuemax="100"`）：`width: 100%; max-width: 1392px; height: min(720px, calc(100vh - 48px)); position: relative; overflow: hidden; background: var(--crl-stage);`（`<= 520px` 高 `min(720px, calc(100vh - 24px))`）。
   - `<h1 class="crl-word">`：**`Editorial`**，`position: absolute; left: 0; right: 0; bottom: calc(var(--crl-sw) * 0.025); text-align: center; margin: 0; font-weight: 600; font-size: calc(var(--crl-sw) * 0.265); line-height: 0.82; letter-spacing: -0.06em; color: var(--crl-word); white-space: nowrap; pointer-events: none;`（JS 通过 `ResizeObserver` 同步 `--crl-sw = stageW`，若 `wordEl.scrollWidth > stageW - 16` 按比例微缩防溢出）。
   - `.crl-pct`：`position: absolute; top: 41.75px; right: 41.75px; z-index: 4; font: 500 13px/1 var(--crl-font); font-variant-numeric: tabular-nums; color: var(--crl-muted);`（规则内写 `/* tnum-checked: Inter tabular numerals verified without widened separators */`；`<= 520px` 改 `top: 16px; right: 16px;`）。
   - 左上控制钮 `.crl-replay`（`left: 20px; top: 20px; height: 28px; padding: 0 12px; border-radius: 999px; background: var(--crl-ctrl-bg); font: 500 12px/1 var(--crl-font);`），切换 `Pause`/`Play`/`Replay`；`html[data-static="1"] .crl-replay { display: none !important; }`。

2. **3D 卡片环几何与光泽层**：
   - `.crl-scene`：`position: absolute; inset: 0; perspective: 1800px; pointer-events: none; z-index: 2;`。
   - `.crl-ring`：`position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d;`。
   - 尺寸由 `S = Math.min(stageW, stageH)` 与系数 `factor = stageW >= 520 ? 0.36 : 0.32` 计算：
     - `cardW = S * factor`（`1440×900` 下 `720 * 0.36 = 259.2px`，`390×844` 下 `118.4px`）；
     - `cardH = cardW / 1.4`（`185.14px` / `84.57px`）；
     - `radius = cardW * 0.055`（`14.256px` / `6.512px`）；
     - `ringR = S * 0.29`（`208.8px` / `107.3px`）；`zStep = 3 * (S / 720)`；`entryY = 165 * (S / 720)`。
   - 8 张 `.crl-card`（`i = 0..7`，`z-index: 8 - i`）：`position: absolute; left: 0; top: 0; width: var(--crl-cw); height: var(--crl-ch); margin-left: calc(var(--crl-cw) * -0.5); margin-top: calc(var(--crl-ch) * -0.5); border-radius: var(--crl-r); background: var(--crl-card-bg); border: 1px solid var(--crl-card-border); overflow: hidden; backface-visibility: hidden;`。
   - **斜向光泽层 `.crl-card::after`**：`background: linear-gradient(115deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.08));`。
   - **内嵌画框 `.crl-art`**：`position: absolute; left: 50%; top: 50%; width: var(--crl-ch); height: var(--crl-cw); transform: translate(-50%, -50%) rotate(90deg);`（抵消卡片基础 `-90deg` 旋转，使 12 点钟 Card 0 竖幅端正朝上；当 `?art=0` 时隐藏 `.crl-art` 仅展示纯光泽白卡）。

3. **8 幅原创现代主义版画内联 SVG（每幅 `viewBox="0 0 185 260"`）**：
   - **Card 0（12:00 主角卡）**：暖天青底 `#76B9E8`，顶部奶油白圆环 `cx=92.5,cy=76,r=38` `#FAF5EB` + 暖赭太阳 `r=23` `#E88D4F`，下方三层嵌套建筑拱门（外拱 `x=26..159, top=86` 深墨蓝 `#1A2B49`、中拱 `x=50..135, top=116` `#E88D4F`、内拱 `x=71..114, top=147` `#FAF5EB`）与 `y=218` 半透明蓝横带。
   - **Card 1（1:30）**：暖象牙 `#F4ECE0`，右上朱红圆日 `cx=116,cy=74,r=36` `#E24D34`，矿青拱门 `x=28..140, top=86` `#15616D` 挖空象牙拱门内嵌小红圆 `cx=84,cy=154,r=13` `#E24D34`。
   - **Card 2（3:00）**：雾灰蓝 `#DCE4EE`，右上鹅黄新月 `#F0C35A` + 左侧圆点 `cx=54,cy=96,r=18` `#F0C35A`，底部三阶上行钴蓝矩形阶梯（`#25539E` / `#1B3E7A` / `#25539E`）。
   - **Card 3（4:30）**：沙米 `#EFE5D3`，底部陶土半圆穹顶 `y=172..232` `#C96A4B`，上方鼠尾草绿三叶剪影 `#3C7A5D` 与深绿细茎 `#264E3B`。
   - **Card 4（6:00）**：深夜靛 `#1E273B`，同心银白圆环（外 `r=62 stroke-width=10`、偏心深靛遮月、内 `r=36 stroke-width=5` `#E8EDF5`）+ 右上珊瑚四角星 `#EF6F52` 与左下珊瑚小圆点。
   - **Card 5（7:30）**：淡桃粉 `#F6DFD6`，深梅色 `#6A2E4D` 3×3 编织网格框（`x=34..151, y=42..218`）+ 中央实心深梅圆角方印（`65,92,55×74`）镂空桃粉圆点 `r=14`。
   - **Card 6（9:00）**：暖石灰 `#E7E3DB`，上方暖金圆弧 `#D99B38`（`stroke-width=12`）与中央深炭陶瓶剪影 `#2A2E35` 配金圆心 `cx=92.5,cy=166,r=15`。
   - **Card 7（10:30）**：柔薄荷 `#DDECE5`，中央深松绿菱形折纸风筝（`92.5,44 / 148,126 / 92.5,216 / 37,126`，主色 `#1E5B4C`、亮面 `#2D7B67`、暗面 `#164438`）与中央琥珀圆点 `r=18` `#E37B39`。

4. **六阶段 `9400ms` 精确时序数学**：
   - `pct` 百分比：`t<850`: `0%`（`op=0`）；`850..1700`: 淡入 `op = easeOutCubic((t-850)/300)` 且 `0 -> 12%`；`1700..4100`: `12 -> 81%`（`easeOutCubic`）；`4100..5900`: `81 -> 100%`（`1 - (1-u)^1.85`）；`>=5900`: `100%` 且 `op` 在 `5900..6250` 淡出至 `0`。
   - **3D 倾仰量 `tiltAmt`**：`4100..5200` `easeInOutCubic(0 -> 1)`、`5200..5900` 保持 `1`、`5900..6800` `easeInOutCubic(1 -> 0)`。当 `tiltAmt > 0` 时：`.crl-ring` 设 `rotateX(12*tiltAmt deg) rotateY(9*tiltAmt deg) rotateZ(-5*tiltAmt deg)`，每卡追加局部 `rotateX(22*tiltAmt deg)`。
   - **8 卡位置**：
     - `t < 700`：仅 Card 0 可见，自 `y = +entryY` 升至 `0`（微倾 `-1.83° -> 0°`）；
     - `850..1700`：升至 12 点钟 `y = -ringR`；
     - `1700..6800`：Card 0 停 `0°`，Card `i (1..7)` 自 `fanStart = 1700 + (i-1)*140` 经 `1350ms easeOutCubic` 顺时针扫至 `theta = i * 45°`（前 `180ms` 淡入），坐标 `x = ringR*sin(theta), y = -ringR*cos(theta), z = -zStep*i`；
     - `6800..8300`：自 Card 7 到 Card 1 逆序以 `colStart = 6800 + (7-i)*110` 经 `760ms easeInOutCubic` 逆时针收拢回 `0°`；
     - `8300..9400`：主角叠卡自 `y = -ringR` 落回 `y = 0` 并**立刻停止 `rAF`（静止 `0` 空转）**。
     - 每卡统一写：`translate3d(x, y, z) rotateZ(theta - 90deg) rotateX(22*tiltAmt deg)`。

5. **字体、双主题、键盘与参数**：
   - 顶部双语 MIT 注释注明 Cue `Card Ring Preloader`（`https://www.cuedesign.space/?c=cue334`）；Google Fonts 固定加载 `Inter:wght@400;500;600` + `.crl-sr-only` 预热 + `document.fonts.load`；前缀 `.crl-*` / `--crl-*`。
   - 浅色：`--crl-outer: #f3f3f2`、`--crl-stage: #ffffff`、`--crl-word: #111114`、`--crl-muted: #8a8a90`；深色：`--crl-outer: #0d0d10`、`--crl-stage: #16161a`、`--crl-word: #f3f3f6`、`--crl-muted: #9898a4`。
   - 仅通过 `?theme=light|dark` 控制双主题，监听 `matchMedia change`；支持 `?p=0..1`、`?t=0..9400`、`?art=0|1`、`?static=1`；键盘支持 `Space`（播放/暂停）、`R`（重播）、`ArrowLeft`/`ArrowRight`（`5%` 步进检视）；`prefers-reduced-motion: reduce` 直接定格完整 3D 环（`p = 0.56`）且 `0` rAF。
   - **封面截图**：`1280×800 @1x`，`?p=0.56&theme=light&static=1`（`97%` 完整 3D 倾仰 8 卡环浮于 `Editorial` 巨型字标上方）。

English summary: A zero-dependency single-file HTML 3D Card Ring Preloader (`Inter` 400/500/600 via Google Fonts, `.crl-*` / `--crl-*`, light `#f3f3f2`/`#ffffff` and dark `#0d0d10`/`#16161a` themes, `?p=0..1`, `?t=0..9400`, `?art=0|1`, `?theme=light|dark`, `?static=1`). Inside a centered `max-width: 1392px; height: min(720px, calc(100vh - 48px))` stage frame over giant bottom-anchored `Editorial` typography (`font-weight: 600; font-size: calc(var(--crl-sw) * 0.265); line-height: 0.82; letter-spacing: -0.06em`) and a top-right tabular-nums percentage readout (`/* tnum-checked */`), eight cards (`cardW = min(sw,sh) * 0.36`, aspect `1.4:1`, radius `5.5%`, `ringR = min(sw,sh) * 0.29`, optical `115deg` glossy sheen `::after`) carrying 8 original modernist print inline SVGs (`viewBox="0 0 185 260"`, counter-rotated `+90deg`) perform a 6-stage `9400ms` 3D choreography in a `perspective: 1800px` scene: rise, lift to 12 o'clock, clockwise fan-out at `45°` intervals, 3D ring tilt (`rotateX(12deg) rotateY(9deg) rotateZ(-5deg)`) + per-card `rotateX(22deg)` cruise, flatten & counter-clockwise collapse behind Card 0, and settle to 0 idle `rAF`. Supports `Space`/`R`/`ArrowLeft`/`ArrowRight` and reduced-motion static ring fallback. Captured at `1280×800 @1x` with `?p=0.56&theme=light&static=1`.
