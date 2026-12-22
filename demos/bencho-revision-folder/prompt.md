# Prompt · 3D 弹射修订文件夹（Revision Feedback Folder）

> 技法复刻：借鉴「紫罗兰页签背板与洋红渐变 3D 斜掀前盖、悬停半开窥视、点击 24ms 错峰弹性弹射 7 枚错落倾斜的纯白圆角批注胶囊（末枚越过夹口叠压前盖上沿）」的结构、配色与时序；全部文案、图标与代码自写，MIT。

做一个居中摆放的 3D 弹射修订文件夹（Revision Feedback Folder）：闭合态是一枚明艳紫红渐变的立体文件夹，背板带左上斜坡梯形页签，洋红前盖左下角以等宽字体排布 `Design Feedback` / `Endless rounds`。指针悬停时前盖轻掀窥视、顶部数枚白胶囊探出半截；点击文件夹（或按 `Enter`/`Space`）后，前盖以弹性弹簧向右侧 3D 透视斜掀，**7 枚纯白圆角批注胶囊**按 `24ms` 错峰齐刷刷弹射而出，在夹口上方扇形错落层叠（最前排第 7 枚俏皮压过洋红前盖上沿形成强烈纵深感）。展开态下悬停单枚胶囊会轻抬放大、点击触发弹性轻晃并播报内容；再次点击文件夹、点画布空白处或按 `Escape` 即可逆序迅捷收回并合拢前盖。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`），并确保声明的全部字重完成加载；`-webkit-font-smoothing: antialiased`。
- 字体回退栈严格限定为：
  - 无衬线：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - 等宽：`"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- CSS 变量名只使用 `--bg`、`--fg`、`--focus-ring`、`--pill-bg`、`--pill-fg`、`--pill-shadow`、`--pill-shadow-hover`、`--folder-glow` 等语义变量；支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`（`?theme=` 优先于系统主题）。
- 固定步长 `dt = 1/240` 二阶弹簧 `a = k·(to − x) − c·v`，全部动效随时可打断；悬停窥视门控在 `@media (hover: hover) and (pointer: fine)` 内；`@media (prefers-reduced-motion: reduce)` 下直接跳至目标态无过冲。
- `1440×900` 与 `390×844` 深浅双主题严格零横向溢出，浏览器控制台 `0` 报错。

## 结构、精确几何与坐标
- **舞台与居中锚点**：
  - `body`：`min-height: 100svh; display: grid; place-items: center; padding: 24px 16px; overflow-x: hidden;`。
  - `.folder-scene`：`position: relative; width: 224px; height: 172px; transform: translateY(42px);`（使展开后的「上方 7 枚胶囊 + 下方文件夹」整体精确落在 `640×400` 视口视觉中心）。
  - 内部 `.folder-rig`：`position: relative; width: 100%; height: 100%; perspective: 960px; transform-origin: 50% 85%;`。
- **紫罗兰背板 `.folder-back`**（`224×172px`, `z-index: 1`, `filter: drop-shadow(0 10px 22px rgba(96,4,146,0.16))`）：
  - 原生 SVG（`viewBox="0 0 224 172"`）一体绘制带左上圆角梯形页签的圆角背板：
    - 路径：`M0 11 C0 4.925 4.925 0 11 0 H57.5 C62.2 0 66.5 2.45 68.9 6.5 L74.6 16.1 C76.8 19.75 80.75 22 85 22 H214 C219.523 22 224 26.477 224 32 V160 C224 166.627 218.627 172 212 172 H12 C5.373 172 0 166.627 0 160 V11 Z`
    - 竖向渐变填充：`#ac16f5`（0%）→ `#9e06ea`（55%）→ `#8b03d1`（100%），顶边 1px `rgba(255,255,255,0.22)` 细高光线，内腔叠加 `rect x="4" y="24" width="216" height="90" rx="8"` 的深紫向底柔影（`#350057 0% → #2a0047 28%`）。
- **洋红渐变 3D 斜掀前盖 `.folder-front`**（包裹在 `z-index: 5` 的 `<button class="folder-trigger">` 内部）：
  - `position: absolute; left: 0; bottom: 0; width: 224px; height: 140px; border-radius: 11px; transform-origin: 50% 100%;`
  - 表面渐变：`background: linear-gradient(132deg, #f53ef4 0%, #ee2ae7 34%, #e718d8 74%, #dc11cb 100%);`
  - 立体边缘光影：`box-shadow: inset 0 1.5px 0 rgba(255,255,255,0.36), inset 2px 0 5px rgba(255,255,255,0.14), inset 0 -5px 8px rgba(122,0,112,0.46), var(--folder-glow);`
  - 3D 掀盖映射（由弹簧 `p ∈ [0, 1]` 驱动，闭合 `p = 0`，窥视 `p = 0.28`，全开 `p = 1.0`）：
    `transform: rotateX(${p * -15}deg) skewX(${p * -11.5}deg) scaleY(${1 - p * 0.11});`
  - 左下等宽标签（`position: absolute; left: 14px; bottom: 14px; display: flex; flex-direction: column; gap: 2px;`）：
    - 主标题 `Design Feedback`（`JetBrains Mono`, `13.5px/18px`, 500, `-0.02em`, `#ffffff`）
    - 副标题 `Endless rounds`（`JetBrains Mono`, `10.5px/14px`, 400, `-0.01em`, `rgba(255,255,255,0.82)`）
- **7 枚原创纯白圆角批注胶囊 `.feedback-pill`**：
  - 通用样式：`position: absolute; top: 0; left: 0; height: 31px; padding: 0 14px; border-radius: 999px; background: var(--pill-bg); color: var(--pill-fg); box-shadow: var(--pill-shadow); white-space: nowrap; font: 500 12px/15px var(--font-sans); letter-spacing: -0.01em;`；定位采用 `translate3d(x, y, 0) translate(-50%, -50%) rotate(rot) scale(sc)`（以胶囊自身中心为坐标锚点，相对 `.folder-scene` 左上角 `(0, 0)`）。
  - 7 枚胶囊的精确三态目标坐标 `(x, y, rot, scale, op)` 与 `z-index`：
    1. `Needs one more pass`（`z: 2`）— closed `(86, 92, -3°, 0.78, 0)` | peek `(66, 24, -3°, 0.92, 1)` | open `(56, -64, -8°, 1, 1)`
    2. `Almost there, just...`（`z: 2`）— closed `(138, 92, 2°, 0.78, 0)` | peek `(162, 24, 1.5°, 0.92, 1)` | open `(206, -74, 0°, 1, 1)`
    3. `Feels slightly off`（`z: 3`）— closed `(96, 96, 0°, 0.78, 0)` | peek `(88, 36, -1°, 0.90, 1)` | open `(74, -29, 0°, 1, 1)`
    4. `Prefer version one`（`z: 3`）— closed `(142, 96, -2°, 0.78, 0)` | peek `(166, 38, -2°, 0.90, 1)` | open `(210, -37, -8°, 1, 1)`
    5. `Make it bolder`（`z: 4`）— closed `(84, 100, 0°, 0.76, 0)` | peek `(76, 66, 0°, 0.86, 0)` | open `(18, -9, 0°, 1, 1)`
    6. `Blend both options?`（`z: 4`）— closed `(140, 100, 4°, 0.76, 0)` | peek `(148, 68, 4°, 0.86, 0)` | open `(190, 8, 11°, 1, 1)`
    7. `Make it feel sharper`（闭合/窥视 `z: 4`，全开且 `p > 0.42` 升至 **`z: 6`** 叠压在 `z: 5` 前盖上沿！）— closed `(108, 104, 6°, 0.76, 0)` | peek `(106, 74, 6°, 0.84, 0)` | open `(92, 24, 14°, 1, 1)`

## 双主题精确配色
- **浅色主题（默认 / `?theme=light`）**：`--bg: #eeeeee`；`--fg: #18191e`；`--focus-ring: #8a00d6`；`--pill-bg: #ffffff`；`--pill-fg: #191a1f`；`--pill-shadow: 0 6px 18px rgba(18,18,28,0.11), 0 1px 3px rgba(18,18,28,0.08), inset 0 1px 0 rgba(255,255,255,0.92)`；`--folder-glow: 0 14px 30px rgba(164,10,182,0.18), 0 4px 10px rgba(0,0,0,0.09)`。
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #121216`；`--fg: #f3f4f7`；`--focus-ring: #f066ff`；`--pill-bg: #f5f5f8`；`--pill-fg: #14151a`；`--pill-shadow: 0 10px 24px rgba(0,0,0,0.46), 0 2px 6px rgba(0,0,0,0.32)`；`--folder-glow: 0 22px 48px rgba(215,20,210,0.25), 0 6px 16px rgba(0,0,0,0.55)`。

## 交互、弹簧与 URL 参数
- 前盖弹簧 `flapSpring`：全开 `k = 360, c = 24`、窥视 `k = 380, c = 28`、合拢 `k = 460, c = 32`；按压反馈 `pressSpring`（`pointerdown` 整机 `scale(0.97)`，`k = 480, c = 30`）。
- 7 枚胶囊各自独立弹簧（`x, y, rot, scale, op, hoverLift`）：展开按 `24ms` 错峰启动（`k = 320, c = 21` 弹性过冲）；窥视按 `14ms`（`k = 360, c = 26`）；合拢按逆序 `14ms` 快速回收（`k = 500, c = 36`）。
- 展开态单胶囊交互：悬停抬高 `4.5px`、放大 `1.045` 并升至 `z: 8`；点击给旋转速度冲量 `±145 deg/s` 与缩放冲量 `+1.6`，同时通过 `aria-live="polite"` 播报选中批注。
- 严格遵循再点收起（点空白处关闭时排除 `.folder-scene` 内部避免与触发钮冲突）、`Escape` 收起并还焦触发钮、`:focus-visible` 清晰外环。
- **截图与 URL 参数**：
  - 封面截图视口 `640×400`（DPR 2 输出 `1280×800`）、`query: "?open"`（默认 `#eeeeee` 浅色舞台）：直接定格完全展开终态——紫罗兰页签背板居中偏下，洋红渐变前盖以 `rotateX(-15deg) skewX(-11.5deg) scaleY(0.89)` 3D 斜掀，左下等宽字 `Design Feedback / Endless rounds` 随盖倾斜，7 枚纯白圆角批注胶囊按上述精确坐标扇形层叠在夹口上方，第 7 枚 `Make it feel sharper`（`+14°`）清晰叠压在前盖上沿。
  - 另支持 `?peek`（悬停半开窥视态）、`?closed`（闭合态）及 `?theme=light|dark`。
