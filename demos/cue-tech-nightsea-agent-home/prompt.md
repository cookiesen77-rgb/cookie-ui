# Prompt

> 技法参考 Cue 组件 NightSea Agent Home Screen（https://www.cuedesign.space/?c=cue348），本文按公开预览实测数值重写，代码、人物/仓库文案、2D Bayer 有序抖动夜海/落日海景 Canvas 与双帆小舟 SVG 全自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：夜海智能体工作台首页（`NightSea Agent Home Screen`）。左侧为可折叠 `288px` 任务侧栏，右侧为全幅 2D Bayer 4×4 有序抖动海景舞台（支持右上 `Night` / `Sunset` 场景丝滑切换、3 艘带水面倒影的双帆小舟与点击海面跃水海豚），海平线上方居中排布问候语与多控件 AI 任务输入框（含附件、仓库/环境/权限三个互斥下拉菜单、`Plan / Build` 分段器与发送回执）：

1. **顶部声明、字体与双主题令牌**：
   - 顶部注明参考 Cue · `NightSea Agent Home Screen`（`https://www.cuedesign.space/?c=cue348`）与中英双语 MIT 原创声明。
   - 仅用 Google Fonts 固定字重 `Inter:wght@400;500`（带 `preconnect` 与 `display=swap`），回退栈 `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`，页内放隐藏 `.nsah-sr` 预热 400/500 并调用 `document.fonts.load`。
   - 全部类名与变量使用 `.nsah-*` / `--nsah-*`（严禁 `--ink*`、`--toast*`、`?scheme=`）；非等宽 `tabular-nums` 同规则体必须注 `/* tnum-checked: Inter tabular numerals verified without widened separators */`。
   - 三层双主题 + `matchMedia('(prefers-color-scheme: dark)') change` 实时重绘 Canvas，`<head>` 同步脚本只读 `?theme=light|dark`：
     - **深色主题（`[data-theme="dark"]` 与 `prefers-color-scheme: dark`，也是封面主题）**：侧栏 `#121212`、侧栏右线 `#1f1f1f`、搜索边框 `#262626`、激活项 `#222222`、输入卡 `#121214` 配 `1px solid rgba(255,255,255,0.09)`、胶囊 `rgba(255,255,255,0.06)`、选中分段 `rgba(255,255,255,0.14)`、下拉菜单 `#1b1b1b` 边 `#2a2a2a`、场景胶囊 `rgba(18,18,18,0.82)` 边 `#2a2a2a`、主字 `#f2f2f2`、副字 `rgba(255,255,255,0.72)`、底部回执胶囊 `.nsah-notice` `#f2f2f2` 字 `#121214`。
     - **浅色主题（`:root` 与 `[data-theme="light"]`）**：日光港湾浅色壳，侧栏 `#f6f7fa`、边 `rgba(18,22,38,0.09)`、激活项 `#e9ecf3`、主字 `#141724`、输入卡 `rgba(255,255,255,0.90)` 配 `backdrop-filter: blur(12px)` 与 `1px solid rgba(18,22,38,0.12)`，浅色海景同步切换为晨雾钴蓝/浅珊瑚抖动色调。

2. **双栏布局与精确几何（`1440×900`、`1280×800`、`800×600`、`390×844` 零溢出）**：
   - 应用壳 `.nsah-app`：`display: grid; grid-template-columns: 288px 1fr; height: 100vh; width: 100%; overflow: hidden; transition: grid-template-columns 0.35s cubic-bezier(0.4,0,0.2,1);`
   - 折叠侧栏时切 `grid-template-columns: 0px 1fr;`，海景左上 `14px, 14px` 显示 `32×32 r:8px` 展开按钮；`<= 860px`（含 `390×844`）默认收起侧栏，点击左上按钮以滑出抽屉开启，`Escape` 关闭并归还焦点。
   - **左栏 `aside.nsah-side`**（宽 `288px`，内边距 `14px 14px 12px`）：
     - 顶头高 `52px`，右上 `32×32 r:8px` 折叠按钮（`aria-label="Close sidebar"`）；
     - 搜索栏（高 `38px`, `r:9px`, `p:0 10px`, `gap:9px`）：放大镜 SVG + `<input placeholder="Search tasks">` + `Ctrl K`（`12px`；按 `Ctrl/Cmd+K` 聚焦搜索框）；
     - 4 枚导航按钮（每项高 `40px`, `r:9px`, `p:0 10px`, `gap:11px`, `Inter 15px w400`）：**`New task`**（默认激活）、**`Schedules`**、**`Memory`**、**`Repositories`**；
     - 任务列表区：空态显示 **`Your tasks will appear here.`**（`13px`, `padding: 18px 10px`）；发送任务后出现 `Running` + 计数及任务行（含进度 `1/3`）；
     - 底部用户卡（`border-top: 1px solid ...; padding: 12px 6px 2px; gap: 10px;`）：圆形头像 **`NM`**（`32×32`, `#2b2f55` 底 `#c9cfff` 字）+ **`Noah Mercer`**（`14px w500`）+ **`Studio plan`**（`12px w400`）。
   - **右侧海景舞台 `.nsah-sea`**：
     - 全幅 HiDPI 2D Canvas（按 `min(dpr, 2)` 绘制有序 Bayer 4×4 抖动矩阵，零 `Math.random()`，确定性种子）：
       - **`Night` 场景（暗色默认）**：深午夜靛蓝夜空（`#070916 → #13193b`）+ 点阵星群 + 右侧浓郁 Bayer 抖动云雾银河光晕 + 右侧高悬明亮银白微蓝满月（圆心约舞台宽 `90.5%`、高 `36.5%`，半径 `~54px`）+ 地平线位于 `y = 66.5%` + 水平层次波动的深蓝银白抖动海面 + 正对满月下方的垂直银白月影波光柱！
       - **`Sunset` 场景**：深绛紫至暖橙赤暮空 + 地平线中偏右（`x ≈ 64%`, `y = 66.5%`）半沉复古横条切割落日 + 暖铜金抖动海面反射光柱！
     - **3 艘极简双帆小舟（原创内联 SVG + 翻转淡化水面投影）**：位于地平线下方近中远三个透视位置（约 `x=25%, y=79%` 尺寸 `23×27px`、`x=37%, y=74%` 尺寸 `19×22px`、`x=51%, y=70%` 尺寸 `15×17px`）。
     - **右上场景切换器 `.nsah-scene`**（`top: 16px; right: 16px; height: 34px; padding: 3px; border-radius: 9px; gap: 2px;`）：`Night` / `Sunset` 两个按钮（`r:6px; padding: 5px 11px; 13px`），切换时 `850ms` 平滑插值天体与海面后立即停 `rAF`。
     - **中央交互区 `.nsah-center`**（居于海平线上方，桌面 `padding: 0 16px 162px`）：
       - 问候 `h1`：**`Afternoon, Noah.`**（`Inter 40px/48px w400 ls:-1.4px`；窄屏 `28px/33.6px`）；
       - 副问 `p`：**`What should the agents build next?`**（`margin-top: 10px; Inter 19px/25.65px w400 ls:-0.19px`；窄屏 `16px/21.6px`）；
       - 提示词输入卡 `form.nsah-box`（`margin-top: 28px; width: min(660px, 100%); border-radius: 20px; padding: 14px 12px 10px;`）：
         - `<textarea>`（`height: 56px; padding: 2px 6px 10px; Inter 15.5px/22px w400`，占位 `Ask for a patch, a feature, or a tour of meridian-web`）；
         - 底部工具栏 `.nsah-bar`（`display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-height: 32px;`）：
           - 附件圆钮（`32×32 r:50%` 曲别针 SVG）；
           - 仓库下拉胶囊（`meridian-web main` / `meridian-api dev` / `field-docs main`）；
           - 环境下拉胶囊（`Cloud` / `Local`）；
           - 弹性占位 `.nsah-sp`；
           - 模式分段器：`Plan` / `Build`（默认 `Build`，`h:30px r:999px p:3px`）；
           - 权限下拉：`Auto` / `Ask first` / `Read only`；
           - 发送圆钮（`32×32 r:50%` 上箭头 SVG，提交后侧栏新增任务并底部弹出 `.nsah-notice` 回执）。
         - 三个下拉浮层互斥、再点收起、支持 `Escape` 关闭并归还焦点。

3. **零空转 `rAF`、URL 参数与封面**：
   - 静止态、`?static=1`、场景切换收敛后与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`；点击海面可触发短时海豚跃水与波纹并在 `1.2s` 后停止 `rAF`。
   - 支持 `?theme=dark|light`、`?scene=night|sunset`、`?sidebar=open|closed`、`?menu=repo|env|perm`、`?sent=1`、`?static=1`。
   - **封面截图**：`1280×800 @1x`，`?scene=night&theme=dark&static=1`。

English summary: A zero-dependency single-file HTML NightSea Agent Home Screen (`Inter` 400/500 via Google Fonts, `.nsah-*` / `--nsah-*`, light/dark themes via `?theme=dark|light`, `?scene=night|sunset`, `?sidebar=open|closed`, `?menu=repo|env|perm`, `?static=1`). Pairs a collapsible `288px` task sidebar (`Search tasks` with `Ctrl K`, `New task / Schedules / Memory / Repositories`, empty state, and `Noah Mercer / Studio plan` footer) with a full-bleed deterministic 4×4 Bayer-dithered 2D Canvas seascape (`Night` moonlit indigo sky + glowing right-hand moon + horizon shimmer column vs. `Sunset` sliced retro sun + copper water reflections), 3 SVG sailboats with reflections, top-right `Night / Sunset` scene switcher, and a centered greeting (`Afternoon, Noah.`) + `660px` multi-control AI prompt composer (`meridian-web main`, `Cloud`, `Plan / Build`, `Auto`, send button). Stops `rAF` upon idle/settle (`0` idle `rAF`). Captured at `1280×800 @1x` with `?scene=night&theme=dark&static=1`.
