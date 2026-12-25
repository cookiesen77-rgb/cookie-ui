# 3D 滚筒模型选择器（Model Picker Wheel）

极简竖向 3D 圆柱滚筒模型选择器（技法参考 Bencho Finds · *Model picker wheel*，原设计 Flo，8 个中性虚构模型名、18px 多色几何微图标与全部代码 100% 原创自写，零外链图与零第三方库）：安静的浅灰舞台（浅色 `#f7f7f7` / 深色 `#111112`）上不放任何外框、顶栏、底栏或提示条，仅在画布正中悬浮一条 `210×240px` 的竖向 3D 圆柱滚筒，中央落位行背后衬一枚无边框、无发光的柔和圆角高亮带（`160×44px`，圆角 `12px`，浅色 `#ececef` / 深色 `rgba(255,255,255,0.08)`）；支持竖向拖拽惯性甩动、两端橡皮筋回弹、鼠标滚轮与触控板、点击任意可见行以及全键盘导航，通过固定步长阻尼弹簧（`dt = 1/240`）利落卡入居中档位，并在用户交互越过整数档位时触发延迟初始化的细微 Web Audio 棘轮微响。

请产出**单个自包含 HTML 文件**（零外部依赖，仅允许 Google Fonts `<link>`，零外链图片），完整还原以下极简构图、双主题配色、8 项模型数据、3D 柱面投影公式、物理弹簧参数与 URL 参数。

---

## 1. 字体、命名与合规门禁

- 在 `<head>` 使用 `<link rel="preconnect">` 与 Google Fonts 固定字重 `<link>`（严禁可变轴）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`
- 放置 `1×1px` 不可见预热节点 `.mwh-prewarm` 覆盖 `Inter 400/500/600`，并在脚本启动时调用 `document.fonts.load`。
- 所有 CSS 类名前缀 `.mwh-*`，所有 CSS 自定义属性前缀 `--mwh-*`。
- `<head>` 含中英双语 MIT 技法复刻署名注释，注明出处 `Bencho Finds · Model picker wheel（原设计 Flo）`（`https://bencho.dev/finds/flohoeller-model-wheel`）。
- 全局包含 `[hidden] { display: none !important; }`。
- 静止态、弹簧收敛后与 `?static=1` 下严格 **`0` 空转 `rAF`**。

---

## 2. 三层深浅双主题（仅读 `?theme=light|dark` + `matchMedia change`）

`<head>` 同步脚本只读取 `?theme=light|dark` 并写入 `document.documentElement.dataset.theme`；CSS 按三层书写（`:root` 浅色默认、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`:root[data-theme="dark"]`、`:root[data-theme="light"]`），JS 监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件实时刷新文字插值色。

- **浅色主题（默认封面）**：
  - 舞台背景 `--mwh-bg: #f7f7f7`
  - 中央高亮带 `--mwh-slot: #ececef`（无边框、无阴影、无光晕）
  - 居中文字 `--mwh-fg: #141416`，离中文字 `--mwh-fg-muted: #76767e`，焦点环 `--mwh-focus: #2563eb`
- **深色主题**：
  - 舞台背景 `--mwh-bg: #111112`
  - 中央高亮带 `--mwh-slot: rgba(255, 255, 255, 0.08)`（无边框、无阴影、无光晕）
  - 居中文字 `--mwh-fg: #f4f4f6`，离中文字 `--mwh-fg-muted: #82828b`，焦点环 `--mwh-focus: #60a5fa`

---

## 3. 极简构图与 8 项模型数据（基准 `640×400`）

- **舞台 `.mwh-stage`**：`width: 100%; min-height: 100svh; display: grid; place-items: center; padding: 20px;`。舞台上**无任何多余装饰、边框卡片、标题栏、按钮、页脚或快捷键栏**。
- **滚筒容器 `.mwh-drum`**：`width: min(210px, calc(100vw - 32px)); height: 244px;`；`role="listbox"`、`tabindex="0"`、`:focus-visible` 呈现清晰外环。
- **中央高亮带 `.mwh-highlight`**：绝对居中于滚筒后层（`z-index: 1`），`width: 138px; height: 44px; border-radius: 12px;`。
- **视口层 `.mwh-viewport`**：绝对铺满滚筒（`z-index: 2`），`perspective: 620px; perspective-origin: 50% 50%;`，带上下线性渐隐 `mask-image` 使边缘行自然融进舞台背景色。
- **每行 `.mwh-item`**：高 `44px`，横向居中排布 `18×18px` 双色几何 SVG 微图标 + `9px` 间距 + `16.5px` `Inter 500` 模型名。

### 8 项中性虚构模型（默认居中 `index = 3` 即 `Loom`，上下各露 3 行完全对称）

| Index | 名称 | 色系 | 18px 双色几何微图标 |
|---:|---|---|---|
| 0 | `Opal` | Terracotta (`#D96B43` / `#EA9472`) | 外圆内嵌菱面与圆心 |
| 1 | `Koto` | Amber (`#D97706` / `#F59E0B`) | 四弦古琴斜弧几何徽标 |
| 2 | `Bram` | Violet (`#6D4AFF` / `#9D85FF`) | 交叠三角环与中心点 |
| 3 | `Loom` | Cobalt (`#2563EB` / `#60A5FA`) | 2×2 经纬编织方结（默认） |
| 4 | `Sable` | Coral (`#E05252` / `#F28482`) | 折纸菱形切面徽标 |
| 5 | `Cinder` | Slate（浅 `#3F444E` / 深 `#C6CCD6`） | 三叶交叠圆环结 |
| 6 | `Rye` | Emerald (`#059669` / `#34D399`) | 双穗植物茎叶徽标 |
| 7 | `Fern` | Indigo (`#4338CA` / `#818CF8`) | 圆角叶形对角筋棱 |

---

## 4. 3D 柱面投影、物理弹簧与无障碍

- **3D 柱面投影**：`RADIUS = 112`，`STEP_DEG = 24°`；令 `delta = i - pos`、`theta = delta * STEP_RAD`：
  - `y = sin(theta) * 112`，`z = (cos(theta) - 1) * 112`，`rotX = -delta * 24°`，`scale = 0.90 + 0.10 * cos(theta)`
  - 透明度 `opacity = pow(cos(theta), 0.55) * (0.42 + 0.58 * exp(-delta^2 * 0.11))`，离中 `|delta| > 1.65` 时追加极轻柔景深模糊（上限 `0.45px`），超过 `|delta| > 3.65` 或 `cos(theta) <= 0.04` 隐藏；文字色按 `exp(-delta^2 * 3.2)` 在居中主色与离中灰之间平滑插值。
- **拖拽、惯性、滚轮与弹簧**：
  - 拖拽灵敏度 `PX_PER_STEP = 46`，越界 `[0, 7]` 施加渐近橡皮筋阻尼（`MAX_OVERSHOOT = 0.56`）；位移 `< 5px` 且时长 `< 300ms` 视为点击直接滚至目标行。
  - 释放后末段 `95ms` 速度驱动指数滑行（`COAST_DRAG = 5.2`），低速无缝切入固定步长弹簧（`dt = 1/240`，`k = 360`，`d = 30`）；收敛后停止 `rAF` 保证 `0` 空转。
  - 鼠标滚轮分格滚动与触控板连续滑动均支持并在停顿后弹簧归位；键盘支持 `↑`/`↓`/`←`/`→`/`PageUp`/`PageDown`/`Home`/`End` 与 `aria-live="polite"` 播报。
  - 首次用户交互后延迟创建 `AudioContext`，越过整数档位播放 `12ms` 极轻带通滤波棘轮声（无任何界面按钮 chrome）；`prefers-reduced-motion: reduce` 或 `?static=1` 下取消动画循环与音效。

---

## 5. URL 参数与封面

- `?index=0..7`：初始模型索引（默认 `3`，`Loom`）。
- `?theme=light|dark`：浅色或深色主题（默认随系统，封面浅色）。
- `?static=1`：静态定格模式（禁用输入与音频，`0` 空转 `rAF`）。
- **主封面**：`?index=3&static=1`，视口 **`640×400`**（按 DPR `2` 输出 `1280×800`）。
