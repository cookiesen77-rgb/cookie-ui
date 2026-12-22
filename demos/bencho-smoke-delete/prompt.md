# Prompt · 双喷口烟雾推进与爆破节点（Smoke Thruster Node）

> 技法参考 Bencho Finds「Smoke delete」（原设计 Figma Weave，https://bencho.dev/finds/figmaweave-smoke-delete）：只借鉴「深色节点式创作画布、主角节点底缘双喷口喷射高密度立体分叶体积白烟柱起飞爬升并牵引实时三次贝塞尔连线、落位悬停亮起靛蓝选中框以及双翼爆发浓烟将节点推射爆破删除」的物理模拟与视觉语言；全部节点名称、提示词与原创矢量影棚静物图自写，代码自写，MIT。

做一个交互式节点工作流画布（`Flow · Smoke Thruster`）：深炭点阵画布中以平滑紫/青三次贝塞尔曲线连接 5 张节点卡（`Reference`、`Prompt`、`Color Grade`、`Render · Studio v2` 与主角双喷口节点 `Draft Prompt`），三张图像节点均内嵌同一套原创极简几何影棚矢量插画（冷灰蓝穹顶、中上悬浮白石膏有机双腿拱雕、底排深炭方块台座与 5 根错落暖琥珀立柱）。点击底部 `Fly node`（或按 `L`）时，`Draft Prompt` 节点底缘左右双喷口点燃并向下喷射两条由多层雕塑感分叶云团组成的厚重翻滚白烟柱，底部铺展融合为宽约 `340px` 的蓬松云雾墙；节点顺势右倾爬升滑行至中上停靠位并牵引右侧紫色连线动态弯曲；点击 `Smoke delete`（或按 `Backspace`/`Delete`）时，双侧瞬间爆出浓密对称白烟云将选中节点推射出画布删除并断开连线，可点 `Respawn`（或按 `R`）复原；全部节点均支持鼠标拖拽且连线实时跟随。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600` 与 `JetBrains Mono:wght@400;500`（带 `preconnect` 与 `display=swap`）；回退栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` 与 `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
- CSS 变量仅使用 `--bg`、`--dot`、`--surface`、`--surface-2`、`--fg`、`--fg-rgb`、`--muted`、`--border`、`--border-strong`、`--select-ring`、`--wire-text`、`--wire-img`、`--danger`、`--focus` 等语义名，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=dark|light`（`?theme=` 优先于系统主题，封面用 `?state=showcase&theme=dark` 展示深色画布）。
- 所有节点卡与底栏按钮均可键盘聚焦（`2px solid var(--focus)` 的 `:focus-visible` 焦点环）、支持 `L` 起飞、`Delete`/`Backspace` 烟雾删除、`R` 复原与 `aria-live="polite"` 状态播报；`@media (prefers-reduced-motion: reduce)` 下降低粒子数并关闭机身倾角摆动；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、精确坐标与原创内容
- **视口与虚拟世界容器**：
  - `body` 铺 `20px × 20px` 极细点阵背景（`radial-gradient(var(--dot) 1px, transparent 1px)`）。
  - 顶角两枚极简 HUD 胶囊（`position: fixed; top: 14px; height: 32px; padding: 0 12px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border);`）：
    - 左上（`left: 14px`）：`7px` 状态圆点（飞行时琥珀橙 `#f5a524` 带光晕，就绪青绿，删除红）+ `Flow · Smoke Thruster`（`12px` 500 `--fg`）。
    - 右上（`right: 14px`）：等宽状态字（`11px` 500 `JetBrains Mono` `--muted`），飞行态显示 `5 nodes · Thrusters active`，就绪显示 `5 nodes · Ready`。
  - `.world`：居中固定虚拟坐标 `960×600px`，以 `--world-scale: min(1, calc(100vw / 960px), calc((100svh - 24px) / 600px))` 等比缩放适配所有视口。
- **三张图像节点共享的原创矢量影棚静物 SVG（`viewBox="0 0 160 100"`）**：
  - 背景墙壁（`y = 0..68`）：冷灰蓝竖向渐变 `#9cb0bf → #758899 → #455360`（`Color Grade` 略暖 `#aeb7bd → #7e8890 → #4b4b4c` 并叠 `rgba(230,169,59,0.08)`）；地面（`y = 68..100`）：`#536270 → #2c353e`。
  - 下半部错落台座与立柱群（`y = 51..88`）：4 根深炭竖方块立柱（`x=13 w=9 h=24`、`x=35 w=11 h=27`、`x=115 w=12 h=27`、`x=140 w=9 h=25`，色 `#1b1e23–#23272c`）、中央深炭低矮梯形台座（`x=58..104, y=65..83`）及右下暗方块（`x=119, y=67, w=15, h=16`）；穿插 **5 根错落暖琥珀色立柱/人像**（`#d99126–#ebaa3b`，位于 `x=26 w=6 h=19`、`x=51 w=5 h=19`、`x=105 w=6 h=21`、`x=131 w=6 h=22`，居中前景主立像 `x=70 y=57 w=9 h=31` 带小暗圆顶 `cx=74.5 cy=53.5 r=3`，以及右下角暖琥珀坐姿块 `x=110..121 y=68..84`）。
  - 中上方悬浮白色石膏雕塑（中心 `(80, 29)`，约 `38×32px`）：柔润有机横向白弧体（`#f2f1ec`，下沿 `#bfc3c7` 微影）右侧翘首、下方伸出两道细白斜撑腿，在地面 `cx=81, cy=76` 投下 `rx=22, ry=4.5` 暗椭圆影；`Render · Studio v2` 另在地面叠 `cx=80, cy=83, rx=68, ry=12` 的 `rgba(236,240,246,0.16)` 薄雾椭圆。
- **5 张节点卡精确几何（在 `960×600` `.world` 内，圆角 `12px`，`padding: 9px 10px 10px`；每张节点头部均含左侧 `13×13px` `--muted` 线框小图标 + `11.5px` 600 标题 + 右侧 `···` `11px` `opacity: 0.7`；底行 `9.5px` `JetBrains Mono` `--muted`）**：
  1. `Reference`（`x: 42, y: 148, w: 182, h: 160`）：图片框图标 + `100px` 高影棚 SVG，底行 `+ Add caption` / `1024×640`，右青色端口 `(w, 80)`。
  2. `Prompt`（`x: 264, y: 44, w: 186, h: 150`）：`T` 文本图标 + 圆角深底文本域 `Minimal studio hall with floating white plaster arch, warm amber columns, soft overhead bounce light, 50mm lens.`，底行 `+ Add token` / `TXT`，右紫色端口 `(w, 54)`。
  3. `Color Grade`（`x: 314, y: 242, w: 186, h: 208`）：三滑块图标 + `88px` 高暖调影棚 SVG + 3 行等宽参数控件（`9.5px` `JetBrains Mono`）：
     - `Tint`：右端 `9px` 琥珀色点 `#e6a93b` + `#E6A93B`（`--fg` 500）
     - `Grain`：中间 `78px` 细轨（背景 `rgba(var(--fg-rgb), 0.12)`，左侧 `28%` 填充为**浅灰白 `rgba(var(--fg-rgb), 0.55)`** 配 `7px` `var(--fg)` 圆柄，绝非彩色）+ `24%`
     - `Contrast`：同款中性浅灰白滑条（`68%` 填充与圆柄）+ `68%`
     - 左/右青色端口 `(0, 68)` / `(w, 68)`。
  4. `Render · Studio v2`（`x: 740, y: 144, w: 184, h: 164`）：星芒图标 + `100px` 高带薄雾影棚 SVG，底行 `+ Variation` / `1.4s`，左 3 端口（紫 `(0, 50)`、青 `(0, 78)`、青 `(0, 106)`）+ 右青输出口 `(w, 66)`。
  5. **`Draft Prompt` 主角双喷口节点**（`w: 170, h: 132`，静止底位 `x: 524, y: 382`，停靠位 `x: 524, y: 138`）：`T` 图标 + 正文 `Add volumetric mist drifting across the studio floor and boost rim light.`，底行 `Thruster · Dual` / `MOD`，右紫色端口 `(w, 48)`；底缘左右 `15%` / `85%` 处设两道 `18×3px` 喷口微亮条，点火时亮白 `#fff7eb` 发光；选中态描边 `1.5px solid var(--select-ring)` 配 `0 0 26px var(--select-glow)` 外晕。
- **5 条实时三次贝塞尔连线（`1.5px` 线宽，水平控制柄 `max(58, |dx| * 0.44)`）**：`Prompt → Render(紫)`、`Reference → Render(青中)`、`Reference → Color Grade(青)`、`Color Grade → Render(青下)`、`Draft Prompt → Render(紫)`（末条每帧按主角旋转后的右端口世界坐标实时重算）。
- **高密度厚重体积烟雾 Canvas 2D 引擎（`z-index: 4`，`1920×1200` 2x 分辨率）**：
  - 使用 **Mulberry32 确定性 PRNG**（种子 `20261222`）离屏预生成 `6` 枚 `168×168` 不规则多叶云团笔刷（8 枚不均分布外围云耳 + 2 枚内部主体云叶），每枚叠 3 层柔和径向渐变：
    1. 暗灰底影袋（深色主题 `rgba(68,74,88,0.34)`，偏移 `(+5.5, +8.5)`）；
    2. 银灰云体中层（`rgba(186,193,206,0.36)`，偏移 `(+1.5, +2.5)`）；
    3. 亮白受光云冠（`rgba(255,255,255,0.56)`，偏移 `(-2.5, -3.5)`）。
  - **精确发射与底部融合扩散参数**：
    - `60Hz` 步进（`dt = 1/60`）每帧每喷口（局部 `(w*0.17, h+2)` 与 `(w*0.83, h+2)`）发射 **`3` 颗**高密度云团（双口合计 `6` 颗/帧）；
    - 喷射初速 `285–440 px/s`（叠加 `±0.21 rad` 蛇形偏角与横向 `54 px/s` 旋涡初速），指数阻力 `drag = 1.95–2.40 /s`；
    - 粒子寿命 `life = 1.08–1.56s`，初始半径 `r0 = 13–19px` 迅速按 `1 - (1 - u)^1.95` 膨胀至 **`r1 = 54–88px`**，叠加横向卡门涡街摆动 `sin(age*10.5 - spawnTime*9 + phase) * 275` 与次级旋涡扰动，不透明度 `fadeIn * (1 - u)^1.38 * 0.90`（喷口核心 `u < 0.16` 叠柔和亮白径向高光）；
    - **底缘融合铺展**：当粒子落至 `y > 528` 时触发地面横向推散（`vx ± 72*dt`、`vy` 回弹），并在 `y > 445` 额外叠一层宽扁柔和地面反光散雾（`scale(1.28, 0.62)`, `alpha * 0.16`），使两条粗壮白烟柱向下自然融合成一整片横跨约 `340px`（`y = 430..600`）的宽阔蓬松云雾墙，铺展于底部工具栏后方！
  - **起飞轨迹**：`0..1.56s` 沿缓入缓出三次贝塞尔 `(524, 382) → (564, 342) → (562, 196) → (524, 138)` 爬升，机身倾角 `18.5 * sin(t/1.48 * π)^0.78` 度。
- **底部居中工具栏（`.dock`）**：`position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%); padding: 5px; gap: 4px; border-radius: 12px; background: var(--surface); border: 1px solid var(--border-strong);`，依次排 `Fly node`（实心反色激活胶囊）、`Smoke delete`（`--danger` 红色文字）、`Respawn`、竖分割线与 `100%`。

## 双主题精确配色
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #171719`；`--dot: rgba(255, 255, 255, 0.062)`；`--surface: #262729`；`--surface-2: #313336`；`--fg: #eceef2`；`--fg-rgb: 236, 238, 242`；`--muted: #9699a2`；`--border: rgba(255, 255, 255, 0.08)`；`--border-strong: rgba(255, 255, 255, 0.14)`；`--select-ring: #6370f6`；`--wire-text: #a87ce0`；`--wire-img: #57b89c`；`--danger: #f06565`；`--focus: #7c88ff`。
- **浅色主题（默认系统浅色 / `?theme=light`）**：`--bg: #eceef2`；`--dot: rgba(22, 24, 30, 0.085)`；`--surface: #ffffff`；`--surface-2: #f3f4f8`；`--fg: #16181d`；`--fg-rgb: 22, 24, 29`；`--muted: #5c616e`；`--border: rgba(20, 22, 28, 0.10)`；`--border-strong: rgba(20, 22, 28, 0.16)`；`--select-ring: #4856e8`；`--wire-text: #8754c9`；`--wire-img: #248f72`；`--danger: #d93b3b`；`--focus: #4856e8`。

## 截图与 URL 参数
- 封面截图视口 `960×600`（DPR 1.333 输出 `1280×800`）、`query: "?state=showcase&theme=dark"`：走真实 `60Hz` 粒子模拟引擎确定性步进至 `t = 0.78s` 定格——深炭点阵画布中 4 张背景节点（配精确多立柱 + 悬浮白雕影棚 SVG 与中性浅灰白滑条）和 5 条紫/青贝塞尔曲线清晰舒展；主角 `Draft Prompt` 节点亮着靛蓝选中框悬于 `Color Grade` 与 `Render · Studio v2` 之间的开阔空隙（约 `x: 547, y: 268`、右倾 `+18.4°`，与左右两卡均零重叠），底缘双亮白喷口向下剧烈喷射出两条宽厚蓬松、带卡门涡街卷曲并在底部（`y=430..600` 横跨约 `340px`）融合铺展为宽阔柔和云雾墙的立体纯白体积烟柱，右侧弯曲紫线完整清晰，顶角显示 `Flow · Smoke Thruster`（琥珀灯）与 `5 nodes · Thrusters active`，底部 `Fly node` 为白色激活胶囊。
- 另支持 `?state=idle`、`?state=docked`、`?state=deleting` 及 `?theme=dark|light`。
