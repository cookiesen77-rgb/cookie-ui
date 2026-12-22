# Prompt · 液态光学玻璃球（Blorbs）

> 技法参考 Bencho Finds「Blorbs」（原设计 Aditya Induraj，https://bencho.dev/finds/indurajaditya-blorbs）：只借鉴「晶莹光学玻璃球内包裹多层贴壁液态融球（Metaball）与 3D 景深悬浮彩球、折射菲涅尔色散边缘与宽幅天光漫反射，以及通过滚轮与拖拽雕塑液态相位」的视觉美学与物理阻尼手感；配色方案命名与交互控件原创，代码自写，MIT。

做一个居中悬停在极简画廊舞台上的晶莹液态光学玻璃球（Blorbs）：球内同时包含两层色彩液态层次——贴着玻璃内壁随凸透镜折射弯曲融流的 Metaball 液态池，以及在球内三维空间沿双倾角轨道旋游、随深度自动虚实散景的 6 枚立体悬浮彩球；外层覆盖宽幅透白玻璃天光漫反射、月牙点光与 360° 菲涅尔色散玻璃环。滚动滚轮或触控板滑动即以物理弹簧丝滑雕塑液态相位，按住拖拽可自由旋球，下方悬浮极简胶囊支持切换 `Citrus` / `Lagoon` / `Solar` 三组光学色盘与启停缓流。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），CSS 变量统一采用 `--bg`、`--surface`、`--fg`、`--fg-rgb`、`--muted`、`--accent` 等语义命名；底栏读数与按钮对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v` 驱动滚轮相位（`k = 120, c = 20`）、拖拽旋球倾角（`k = 90, c = 16`）与色盘 420ms RGB 缓动切换；球体容器设 `tabindex="0" role="slider"`，支持方向键以 `0.05` 步长推进相位、`Space` 播放/暂停、`1`–`3` 切色盘、`R` 复位；所有交互元素配 `2px solid var(--focus)` 的 `:focus-visible` 外环与 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下暂停默认自动缓流；全视口零横向溢出。
- 跨浏览器稳定：纯 Canvas 2D（初始 `<canvas width="0" height="0">`，按 DPR≤2 动态定尺，不依赖 WebGL 与不稳定的 `ctx.filter`）。

## 结构、尺寸与原创内容
- **舞台 `.stage`**：`min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; padding: 20px 16px; background: var(--bg); overflow: hidden;`
- **中央玻璃球 `.orb-wrap`**：`width: min(352px, calc(100vw - 44px)); aspect-ratio: 1 / 1; border-radius: 50%; cursor: grab; touch-action: none;`；内部 `<canvas>` 铺满，球体有效直径占画布 `86%`（半径 `R = 0.43 * size`），留 `7%` 外沿承托柔和焦散底影与暗色模式内敛外晕。
- **底部极简控制胶囊 `.hud-pill`**（`height: 34px; padding: 0 8px 0 11px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--pill-shadow); backdrop-filter: blur(10px); display: inline-flex; align-items: center; gap: 9px;`）：
  - 3 枚光学色盘按钮（`22×22` 点击热区内嵌 `14×14` 渐变色点，选中态配 `1.5px var(--surface)` + `3px var(--swatch-ring)` 双环）：
    - `Citrus`（默认）：`#84ef0e → #18c968 → #ffe330`（5 色标：`#84ef0e` 鲜青柠、`#18c968` 翡翠绿、`#129c72` 深松石绿、`#ffe330` 日照黄、`#f7b818` 暖琥珀）
    - `Lagoon`：`#38bdf8 → #2563eb → #5eead4`
    - `Solar`：`#fde047 → #f97316 → #e11d48`
  - `1px × 14px` 细竖分隔线
  - 相位按钮 `#phaseScrub`：`Phase 18%`（`12px/16px` 500 `--muted` `tabular-nums`，支持点击推进或左右拖动微调）
  - 播放/暂停图标钮 `#playBtn`（`24×24` 圆形透明钮，内含 `12×12` 实心播放三角或双竖暂停 SVG，`color: var(--fg)`）。

## 纯 Canvas 2D 多层光学渲染管线
1. **通透球体底与柔和焦散底影**：圆形裁剪区外下方铺极淡焦散柔影；球内浅色主题以偏右上纯白 `#ffffff` 透光底过渡至近缘微青白 `rgba(244, 250, 232, 0.94)`，深色主题为深透暗核 `#15191c`。
2. **第 1 层 · 离屏 `148×148` 球面折射 Metaball 融流**：5 枚贴壁液态融球沿 `phase` 与 `(tiltX, tiltY)` 驱动的平滑球面轨道运行；对球内归一化坐标施凸透镜径向拉伸 `1 + 0.18 * r²`，以平滑能量场 `E = Σ(r_i² / (d_i² + soft))` 与加权色度混合着色并抗锯齿绘入球内，在球壁边缘自然拉展融合。
3. **第 2 层 · 6 枚 3D 景深悬浮彩球（按 `z` 从远到近绘制）**：包含环抱式亮金核心球 + 翡翠绿环晕球 + 青柠/松石前后散景球；按焦平面距离 `dof = |z - 0.15|` 连续调节径向渐变外缘羽化宽度（近焦点 `6%` 锐利立体，远近散景 `35%–52%` 柔和散焦）并施加近缘法向微压扁 `1 - 0.14 * r²`，每球自带左上受光与底部体色渐变。
4. **第 3 层 · 光学玻璃外壳**：叠加随 `phase` 与指针视差轻移的宽幅透白球面天光反光瓣（右侧偏上大面积清澈留白与通透玻璃感）、次级柔白月牙高光，以及半径 `0.91R → 1.00R` 的 360° 无缝菲涅尔色散玻璃环（沿圆周平滑过渡青柠/金黄/翡翠三色，叠加 `1px` 细轮廓让球体在浅 `#f3f3f4` 与深 `#111113` 舞台均晶莹锐利）。

## 双主题精确配色
- **浅色主题**：`--bg: #f3f3f4`；`--surface: rgba(255, 255, 255, 0.88)`；`--border: rgba(20, 22, 28, 0.08)`；`--divider: rgba(20, 22, 28, 0.11)`；`--fg: #16171c`；`--fg-rgb: 22, 23, 28`；`--muted: #5b5f6a`；`--swatch-ring: #16171c`；`--pill-shadow: 0 2px 10px rgba(18, 20, 26, 0.06)`；`--focus: #2231dd`。
- **深色主题（`prefers-color-scheme: dark`）**：`--bg: #111113`；`--surface: rgba(28, 30, 36, 0.88)`；`--border: rgba(255, 255, 255, 0.10)`；`--divider: rgba(255, 255, 255, 0.12)`；`--fg: #f3f4f6`；`--fg-rgb: 243, 244, 246`；`--muted: #9ca0ab`；`--swatch-ring: #f3f4f6`；`--pill-shadow: 0 4px 18px rgba(0, 0, 0, 0.44)`；`--focus: #8f98ff`。

## 截图与 URL 参数
- 封面截图使用视口 `800×500`（DPR 1.6 输出 `1280×800`）、`query: "?phase=0.18"`：暂停自动漂移并精确渲染 `Citrus` 色盘 `Phase 18%` 的经典构图——球体居中（直径约 `303px`），左下方涌动鲜青柠 `#84ef0e` 与暖琥珀 `#f7b818` 贴壁融流、顶部偏右浮现明黄液团、右下方延展柔和翠绿流体；球内中右侧清晰呈现亮金核心球嵌套于翡翠绿环晕之中，左上方悬一颗饱满翠绿球、中央偏左悬一颗青柠中球、中下方带柔和散景绿球；右侧大面积扫过透白天光玻璃反光与青柠-金黄-翡翠菲涅尔色散边缘；球下 `18px` 处居中悬浮极简白胶囊，显示 `Citrus` 圆点带选中双环、`Phase 18%` 与播放三角图标。
- 另支持 `?phase=0.52`（球心聚簇高调透白态）与 `?palette=lagoon` / `?palette=solar` 组合定格。
