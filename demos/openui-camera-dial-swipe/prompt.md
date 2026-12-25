# 触感 3D 机械相机拨盘（Tactile 3D Camera Dial）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标与 emoji），参考 `21ar/open-ui` 条目 `Tactile 3D Camera Dial`（`https://github.com/21ar/open-ui/blob/main/guides/shots/1287/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），严禁出现原 App 品牌名或手机边框，整机以中性虚构工业设计相机操控台 **`OPTIK M4`** 呈现。

## 1. 字体、命名与三层主题

- Google Fonts `<link>`（含 `preconnect` 与 `&display=swap`）加载固定字重：
  - `Inter`：`wght@400;500;600;700`
  - `JetBrains Mono`：`wght@400;500;600`
- 含 `.cds-sr-only` 七档字重预热节点与启动 `document.fonts.load(...)`；所有启用 `font-variant-numeric: tabular-nums;` 的规则体内必须包含 `/* tnum-checked: verified clean separator spacing */`；全局声明 `[hidden] { display: none !important; }`。
- **全部 CSS 类名与自定义属性必须带 `.cds-` / `--cds-` 前缀**。
- 三层浅/深色主题：`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]`。`<head>` 同步内联脚本仅解析 `?theme=light|dark`（严禁 `?scheme=`）与 `?static=1`，脚本内另监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件以刷新圆柱滚轮金属着色。

**深色主题 (`dark`，封面默认)**：
- 舞台背景 `--cds-bg: #0A0B0E` 配微弱顶部暖光晕 `--cds-bg-glow: rgba(255, 168, 76, 0.045)`
- 阳极氧化机身垂直渐变：`#262932 → #1D2028 → #16181F`，描边 `rgba(255, 255, 255, 0.10)`，顶部高光 `rgba(255, 255, 255, 0.14)`，底部暗边 `rgba(0, 0, 0, 0.55)`
- 文本阶：`--cds-fg: #F1F3F8`、`--cds-fg-secondary: #A6AEBE`、`--cds-fg-muted: #7C8496`
- 拨盘凹槽 `--cds-well-bg: #08090C`、镜头外环 `#2A2E39 → #1B1E26`、快门凹井 `#111319`
- 强调色：`--cds-accent: #F05E32`、`--cds-accent-bright: #FF7545`、`--cds-amber: #FFB24D`、`--cds-focus-ring: #FF8C42`

**浅色主题 (`light`)**：
- 舞台背景 `--cds-bg: #E7E9EE`
- 缎面喷砂铝机身渐变：`#F7F8FA → #ECEEF2 → #E1E4EB`，描边 `rgba(15, 23, 42, 0.13)`，顶部高光 `rgba(255, 255, 255, 0.92)`
- 文本阶：`--cds-fg: #171A21`、`--cds-fg-secondary: #485060`、`--cds-fg-muted: #667085`
- 镜头外环 `#D5D9E2 → #BFC5D2`、快门凹井 `#D2D6E0`、拨盘凹槽 `#171920`（保持深腔以突出金属滚花立体感）
- 强调色：`--cds-accent: #EA582A`、`--cds-stop-active-bg: rgba(234, 88, 42, 0.12)`、`--cds-stop-active-fg: #C2410C`

## 2. 工业设计整机几何与三段结构

- **居中舞台 `.cds-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; overflow-x: clip;`
- **机身容器 `.cds-console`**：`width: 100%; max-width: 564px; border-radius: 26px; padding: 18px 20px 18px; display: flex; flex-direction: column; gap: 16px;` 四角各一枚 `5×5px` 嵌入式机加工螺孔点（`.cds-screw`）。

### 2.1 顶栏 `.cds-header`
- 左侧：琥珀光点 LED（`7×7px`，`#FFB24D`，快门触发时亮闪放大）、品牌铭文 `OPTIK M4`（`Inter 700, 11px, letter-spacing: 0.18em`）、分割线后镜头参数 `35MM F/1.4 ASPH`（`JetBrains Mono 500, 10px`，窄屏 `≤500px` 隐藏）。
- 右侧：3 档模式分段器 `.cds-mode-group`（`Aperture` / `Shutter` / `ISO`，快捷键 `1` / `2` / `3`）与 `28×28px` 机械音效开关钮 `.cds-sound-btn`（内联扬声器 SVG，`aria-pressed`）。

### 2.2 上部光学光圈腔 + 琥珀遥测屏与快门区 `.cds-upper`
桌面为 `grid-template-columns: 162px 1fr; gap: 18px;`（窄屏 `≤500px` 重排为单列）：

- **左：9 叶机械 SVG 光圈镜头筒 `.cds-lens-bay`**（`162×162px` 圆形凹嵌外圈，内嵌 `148×148px` `<svg viewBox="0 0 160 160">`）：
  - 外筒径向渐变 `#353A46 → #1A1D25 → #0C0E13`，36 根径向精密刻度线（每 3 根加长加亮），12 点方向橙色定位点 `#FF6B35`。
  - 光学玻璃内腔半径 `r=52`（`<clipPath id="cds-iris-clip">`），深蓝黑多膜光学镀膜底色 + 斜 `-32°` 浅青/琥珀 AR 镀膜高光椭圆。
  - **9 片机械互锁光圈叶片**：每片绕中心等分 `40°`，绕半径 `54` 处枢轴 `(134, 80)` 同步旋转 `-phi`（`f/1.4` 时 `phi=8.5°` 全开，`f/2.8` 时 `phi=27.0°`，`f/16` 时 `phi=50.6°` 收缩，快门眨眼瞬时闭合至 `56.4°`），并配第 0 片循环压边裁切层保证 9 叶无接缝对称咬合。
- **右：光学遥测与快门操控区 `.cds-telemetry-deck`**（垂直间距 `12px`）：
  - **固定深炭黑 OLED 光学读数屏 `.cds-readout`**（`/* theme: fixed */`，`#0D0F14 → #090A0E`，圆角 `14px`，内边距 `12px 14px 11px`）：
    - 顶行：左侧琥珀模式标签（`APERTURE` / `SHUTTER` / `ISO`），右侧 `-2 … +2` 9 刻度曝光表条与动态橙色指针（`#FF7838`）。
    - 中行主读数：`JetBrains Mono 600, 34px, color: #FFBE63`（默认 `f/2.8`）配右侧景深/动态/噪点描述（默认 `DOF · SHALLOW`）。
    - 底行遥测条（`JetBrains Mono 500, 11px`）：`f/2.8 · 1/250s · ISO 400 · +0.0 EV`；前三项为可点击切换模式的微按钮，当前受控项亮琥珀 `#FFB24D`，EV 值自动按三参数相对基准 `(f/2.8, 1/250s, ISO 400)` 实时换算。
  - **底行计数器与珊瑚红机械快门 `.cds-action-row`**：
    - 左侧 recessed 信息槽显示 `FRAME` 三位等宽张数计数器（初始 `042`，每次按快门递增）与 `CAPTURE` `DNG · 14-BIT`。
    - 右侧 `54×54px` 凹井内嵌 `44×44px` 珊瑚红内凹机械快门钮（`#FF785A → #E74C33 → #B92F1A`，双同心光泽环），点击或按 `Space`/`Enter` 触发光圈快速闭合回弹眨眼 + 镜腔柔闪 + LED 闪烁 + 计数器加一 + 双段快门声。

### 2.3 底部 3D 圆柱滚花金属拨盘 `.cds-dial-section`
- **深凹拨盘槽 `.cds-dial-well`**（`height: 82px; border-radius: 16px; padding: 5px;`）：
  - 顶部正中固定橙色三角定位针（`#FF6B35`）配 `2×18px` 发光准星竖线。
  - 内部 `role="slider"` 滚轮 `.cds-cylinder` 用 `<svg viewBox="0 0 520 72">` 实时绘制 44 根圆柱滚花金属齿：
    - 每档对应 4 根滚花齿（`RAD_PER_STOP = 0.44 rad`），水平位置按 `x = centerX + R * sin(theta)`、表观宽度按 `cos(theta)` 圆柱透视近宽远窄压缩，光照按顶左偏光 `cos(theta + 0.26)` 叠加高光棱边与暗槽，两端叠加深色渐变暗角与上下圆柱反光层。
    - 每第 4 根（对应档位 `0..7`）刻有中央定位槽，滚至正中准星时亮起 `#FF7838`。
- **底行步进与 8 档刻度条 `.cds-dial-footer`**：
  - 左右 `28×26px` 上/下一档步进按钮（到达边界禁用），中间 8 列等宽档位按钮（可直接点击跳转）：
    - `Aperture`（默认 `stop=2`）：`1.4 / 2.0 / 2.8 / 4.0 / 5.6 / 8.0 / 11 / 16`
    - `Shutter`（默认 `stop=3`）：`1/30 / 1/60 / 1/125 / 1/250 / 1/500 / 1/1K / 1/2K / 1/4K`
    - `ISO`（默认 `stop=2`）：`100 / 200 / 400 / 800 / 1600 / 3200 / 6400 / 12.8K`

## 3. 交互、物理弹簧、音效与零空转门禁

- 支持水平拖拽滚轮（`56px/档`，越界橡皮筋阻尼 `0.28`，记录 95ms 滑动速度窗口松手惯性滑行，取消拖拽还原初值）、滚轮/触控板滚动、点击档位/步进钮、键盘 `ArrowLeft`/`ArrowRight`/`Home`/`End`、`1–3` 切模式、`Space`/`Enter` 触发快门。
- 弹簧定位参数：`k = 380, d = 28`（拨盘）；光圈叶片跟踪 `k = 360, d = 28`。
- Web Audio 机械拨盘咔哒声与双幕帘快门声严格惰性初始化（仅在用户手势中创建 `AudioContext`），可由顶栏音效钮静音。
- 初始静止、`?static=1`、动画收敛后与 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 4. URL 参数与封面验证

- `?theme=light|dark`、`?static=1`、`?mode=aperture|shutter|iso`（默认 `aperture`）、`?stop=0..7`（默认 `2` = `f/2.8`）。
- **封面验证参数**：视口 `800×500`（`@1.6x` 输出 `1280×800`），查询串 `?theme=dark&mode=aperture&stop=2&static=1`。
