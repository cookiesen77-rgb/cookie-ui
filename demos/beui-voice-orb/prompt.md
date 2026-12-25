# 颗粒液态语音球（Voice Orb）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图标 CDN），改写自 beUI Voice Orb（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/agents/voice-orb`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 视觉克制与画廊舞台

- **暖纸画廊舞台，零多余装饰**：浅色 `#f8f7f4`、深色 `#111112`，中央仅摆放一颗颗粒感有机液态颜料球与下方一条单行极简磨砂分段胶囊；**禁止**深蓝黑霓虹外框、**禁止**遥测读数条（如 `LVL 0.84`）与底部 `<kbd>` 快捷键说明栏。
- **字体**：通过 Google Fonts `<link>` 加载 `Inter:wght@400;500`（带 `preconnect` 与 `&display=swap`），全部类名以 `.vor-` 为前缀、全部自定义属性以 `--vor-` 为前缀。
- **三层双主题**：`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)` 下 `:root:not([data-theme="light"])`、`html[data-theme="dark"]`；`<head>` 同步内联脚本支持 `?theme=light|dark`、`?state=idle|listening|speaking`、`?palette=0..2` 与 `?static=1`。

## 2. 有机液态颜料球（WebGL2 + Canvas 2D 降级）

- 舞台容器 `.vor-orb-btn` 尺寸 `min(268px, 68vw, 62vh)` 正方形居中，下方附一层柔和椭圆接触阴影 `.vor-floor`。
- 球体使用 WebGL2（自动降级至 WebGL1 或同算法 Canvas 2D）绘制，带预乘 Alpha 边缘零毛刺合成：
  - 3D 球面法线域扭曲（advected fluid lobes）、柔软内折光带、次表面柔和边缘晕光，以及固定屏幕空间细矿物颗粒质感（fine film grain）。
  - 轮廓随活跃度轻微呼吸起伏，并叠加 `SPRING_GLIDE` 压扁回弹形变：`translate3d(0, -a*2px, 0) scale(1 + a*0.04, 1 - a*0.018)`。
- **三组低饱和矿物颜料盘**（默认第一组，切换时平滑 RGB 插值）：
  1. **Terracotta / Cream / Sage**（默认）：`#e8754d`、`#ffe0ac`、`#346b52`
  2. **Cobalt / Sand / Slate**：`#3c629c`、`#e9dcc8`、`#24344d`
  3. **Ochre / Cream / Plum**：`#c98a3b`、`#f5e4c4`、`#54374a`
- **三种确定性合成语音态**（不请求真实麦克风）：`Idle`（静止 0 空转 `rAF`）、`Listening`（舒缓流动起伏）、`Speaking`（活跃波动与轻弹形变）；指针悬停或拖拽球面可轻微扰动流体涡旋。

## 3. 极简底部控制胶囊

- 球体下方 `clamp(16px, 4.5vh, 28px)` 处放一条半透磨砂圆胶囊 `.vor-dock`（`padding: 4px 10px 4px 4px`，`border-radius: 9999px`，`backdrop-filter: blur(14px)`）：
  - 左侧 `Idle | Listening | Speaking` 三态分段按钮（`Inter 500 12.5px`，带弹簧滑动白色/半透激活胶囊 `.vor-pill`）。
  - 1px 细竖分割线。
  - 右侧 3 枚 `16px` 安静矿物色圆点色板，选中态仅加细环描边。

## 4. 交互、无障碍与截图参数

- 点击球体或按 `Space` 循环切换 `Idle → Listening → Speaking`，按 `1–3` 直达对应状态；全部交互控件有清晰 `:focus-visible` 焦点环。
- 尊重 `prefers-reduced-motion: reduce`：渲染静态稳定帧，0 空转 `rAF`。
- `?static=1` 与 `Idle` 收敛态必须停止 `rAF`（0 空转）；默认封面截图使用 `640×400` 视口 DPR 2（`1280×800`）+ `?state=speaking&static=1`。
