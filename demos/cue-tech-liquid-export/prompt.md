# Liquid Split Export Button（液态黏连分裂进度按钮）

从零实现一个单文件 HTML（零外部构建与第三方 JS/CSS 依赖，仅通过 Google Fonts 加载 `Inter` 500），还原一款基于 SVG 液态滤镜（Metaball Gooey Filter）与非对称分裂/回吸曲线的导出进度按钮：点击后单枚胶囊缓慢拉丝分裂出暂停圆钮，暂停后再分裂出继续与停止双圆钮，恢复或完成时弹性吸合回单枚完整胶囊（技法参考 Cue 组件 Liquid Split Export Button，所有代码、文案与 SVG 图标均自写）。

## 1. 字体、色彩与双主题

### 字体
- `<head>` 通过 Google Fonts `<link>`（含 `preconnect` 与 `display=swap`）加载 `Inter:wght@500`。
- 回退栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`。

### 浅色主题（默认，`html[data-theme="light"]`）
- 页面背景 `--page-bg`：`#f3f3f2`
- 液态胶囊/圆钮底色 `--blob-bg`：`#111113`
- 按钮前景文字与图标 `--btn-fg`：`#ffffff`
- 蓝色进度填充条 `--fill-bg`：`#3b6cf6`
- 键盘焦点环：`2px solid #3b6cf6; outline-offset: 3px;`

### 深色主题（`@media (prefers-color-scheme: dark)` 与 `html[data-theme="dark"]`）
- 页面背景 `--page-bg`：`#111113`
- 液态胶囊/圆钮底色 `--blob-bg`：`#242429`
- 按钮前景 `--btn-fg`：`#ffffff`
- 蓝色进度填充条 `--fill-bg`：`#4c7cf8`
- 键盘焦点环：`2px solid #6b95ff; outline-offset: 3px;`

## 2. 双层架构与 SVG 液态滤镜

页面居中放置一个由 CSS 变量驱动尺寸的主容器：桌面与 `640×400` 视口为 `434px × 84px`（`≤480px` 窄屏为 `320px × 62px`），内部严格分离为两层以保证液态融合边缘顺滑同时文字与图标保持绝对锐利：

1. **隐藏的 SVG 滤镜定义**（`width="0" height="0" aria-hidden="true"`）：
   ```xml
   <filter id="liquid-goo">
     <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="blur" />
     <feColorMatrix in="blur" mode="matrix"
       values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="goo" />
     <feComposite in="SourceGraphic" in2="goo" operator="atop" />
   </filter>
   ```
2. **下层液态造型层**：`position: absolute; inset: calc(var(--lw-bleed) * -1); pointer-events: none; filter: url(#liquid-goo);`（桌面外扩 `28px`、窄屏 `22px`）。内含 3 个纯色 `border-radius: 999px; height: var(--lw-h); top: var(--lw-bleed); background: var(--blob-bg);` 的色块。
3. **上层无滤镜交互按钮层**：`position: absolute; inset: 0;`。内含 3 个真实 `<button>`（`top: 0; height: var(--lw-h);`），严格对齐 3 块液态造型的 `left` 与 `width`。

## 3. 五态精确几何坐标与文案

桌面总宽严格守恒 `434px`（间距 `22px`，圆钮 `84×84px`：Running 为 `328 + 22 + 84 = 434`，Paused 为 `222 + 22 + 84 + 22 + 84 = 434`）；`≤480px` 窄屏守恒 `320px`（间距 `16px`，圆钮 `62×62px`：Running `242 + 16 + 62 = 320`，Paused `164 + 16 + 62 + 16 + 62 = 320`）。文字字号桌面 `22px`、图标 `24×24px`（窄屏 `16px` / `18×18px`）。

| 状态 | 主胶囊 (`left`, `width`) | 暂停/继续圆钮 (`left`, `width`, `opacity`) | 停止圆钮 (`left`, `width`, `opacity`) | 主胶囊内容与进度条 |
|---|---|---|---|---|
| **Idle** | `0`, `280px` | `226px`, `54px`, `0`（隐藏不可聚焦） | `226px`, `54px`, `0`（隐藏不可聚焦） | 下载图标 + `Render`，进度条 `opacity: 0` |
| **Running** | `0`, `212px` | `226px`, `54px`, `1`（`aria-label="Pause"`，显示双竖线暂停图标） | `226px`, `54px`, `0`（隐藏于暂停钮正下方） | `Rendering` + `34%`（`tabular-nums`），蓝条 `width: pct%` |
| **Paused** | `0`, `144px` | `158px`, `54px`, `1`（`aria-label="Resume"`，图标缩放切换为右三角播放） | `226px`, `54px`, `1`（`aria-label="Stop"`，显示居中圆角方块） | `Paused` + `34%`（`tabular-nums`），蓝条 `width: pct%` 冻结 |
| **Done** | `0`, `280px` | `226px`, `54px`, `0` | `226px`, `54px`, `0` | 对勾图标 + `Rendered`，蓝条淡出（`opacity: 0`） |
| **Stopped** | `0`, `280px` | `226px`, `54px`, `0` | `226px`, `54px`, `0` | `Stopped`，蓝条淡出（`opacity: 0`） |

验证守恒：`212 + 14 + 54 = 280`；`144 + 14 + 54 + 14 + 54 = 280`。

## 4. 非对称动效曲线、进度模拟与细节

- **非对称分裂 vs 回吸曲线（核心手感）**：
  - **分裂（Parting：`idle → running` 与 `running → paused`）**：容器挂 `.is-parting`，色块与按钮同步使用 `left 1.3s cubic-bezier(0.55, 0, 0.2, 1), width 1.3s cubic-bezier(0.55, 0, 0.2, 1), opacity 0.3s ease`——起步蓄力缓慢拉出纤细液颈，随后干脆断裂分离。
  - **回吸（Joining：`paused → running`、`running → done`、`paused → stopped`）**：移去 `.is-parting`，使用 `left 0.62s cubic-bezier(0.34, 1.45, 0.5, 1), width 0.62s cubic-bezier(0.34, 1.45, 0.5, 1), opacity 0.3s ease`——带弹性过冲利落融合。
- **主按钮内部排版**：
  - 主按钮设置 `overflow: hidden; border-radius: 999px; display: flex; align-items: center; justify-content: center;`。
  - 蓝色进度条：`position: absolute; left: 0; top: 0; bottom: 0; background: var(--fill-bg); border-radius: 999px; transition: opacity 0.35s ease;`。
  - 前景文字行：`position: relative; display: flex; align-items: center; gap: 0.55em; font-size: 15px; font-weight: 500; letter-spacing: -0.075px; white-space: nowrap;`；百分比 `span` 设 `font-variant-numeric: tabular-nums; min-width: 3.1em; text-align: right; opacity: 0.92;`。
- **圆钮图标交叉变形**：暂停图标（`16×16` 双竖条）与继续图标（`16×16` 光学右移圆角播放三角）叠在同一网格单元（`grid-area: 1 / 1`），通过 `transform 0.4s cubic-bezier(0.34, 1.45, 0.5, 1), opacity 0.25s ease` 在 `scale(1)` 与 `scale(0)` 间无缝切换；停止图标为 `16×16` 居中 `8×8` 圆角实心方块；主按钮下载图标与完成对勾均为 `17×17` 手绘线性 SVG。
- **按压反馈**：所有按钮 `:active { transform: scale(0.96); }`。
- **模拟进度节奏**：点击 `Render` 后延迟约 `850ms` 待液颈拉开，再于 `5.2s` 内按缓出减速曲线（`1 - Math.pow(1 - t, 1.65)`）从 `0%` 推进至 `100%`；到达 `100%` 进入 `Done` 并在 `2.4s` 后自动复归 `Idle`；点击停止进入 `Stopped` 并在 `1.8s` 后复归 `Idle`（点击主胶囊可随时重新启动）。

## 5. 无障碍、降级与 URL 参数

- 隐藏态圆钮设置 `aria-hidden="true"`、`tabindex="-1"`、`pointer-events: none`，保证键盘 `Tab` 仅聚焦可见按钮；附带 `aria-live="polite"` 状态播报区。
- `prefers-reduced-motion: reduce` 下关闭全部 CSS 过渡（`transition: none !important`）。
- 支持 URL 参数：
  - `?state=idle|running|paused|done|stopped`（默认 `idle`）
  - `?progress=0..100`（`running`/`paused` 下默认 `34`）
  - `?theme=light|dark`
  - `?static=1`（首帧无过渡直达目标状态并暂停进度推进与自动复位计时器）
- 默认截图验证视口：`640×400`（2× DPR 输出 `1280×800`），查询参数 `?state=paused&progress=36&static=1`。
