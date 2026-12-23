# 精密刻度尺拖拽选择器（Tactile Ruler Drag Picker）

原生单文件 HTML/CSS/JS 实现（除 Google Fonts 外零外部依赖、零外链图片/图标、零人物/动物吉祥物、零 emoji），参考 `21ar/open-ui` 条目 `Ruler Drag Interaction`（`https://github.com/21ar/open-ui/blob/main/guides/shots/0838/DESIGN.md`）的可见交互形态独立原创编写。在 `<head>` 紧跟 `<meta name="viewport">` 后保留中英双语 MIT 原创声明注释（注明仅观察公开视频与可见行为独立原创实现，零源码复用，MIT），全文严禁出现原 App 品牌与角色名。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（含 `preconnect` 至 `https://fonts.googleapis.com` 与 `https://fonts.gstatic.com` `crossorigin`，带 `&display=swap`）：
- `Inter`：`wght@400;500;600;700`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 含 `.sr-only` 四档字重预热节点与启动 `document.fonts.load(...)`；所有非等宽字体开启 `font-variant-numeric: tabular-nums;` 的规则体内均注 `/* tnum-checked: verified clean separator spacing in Inter */`。

## 2. 颜色令牌（浅 / 深双主题）

按 `:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`、`html[data-theme="dark"]` 三层定义。`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 与 `?static=1`。类名前缀 `.rdp-`。

**浅色 (`light`)**：
- `--bg: #F5F6F8`、`--surface: #FFFFFF`、`--surface-muted: #F0F2F5`、`--border: rgba(15, 23, 42, 0.09)`
- `--fg: #111827`、`--fg-muted: #5B6474`、`--label-halo: #FFFFFF`
- `--amber: #F5B800`、`--amber-edge: #D99B00`、`--amber-text: #7A4B00`、`--amber-track: #FFFFFF`、`--amber-border: #D9DDE3`
- `--ok: #46B800`、`--ok-edge: #389400`、`--ok-fill-bg: #D5F9A8`、`--ok-border: #86E047`、`--ok-text: #276B00`、`--ok-pulse: rgba(70, 184, 0, 0.42)`
- `--err: #E5484D`、`--err-soft: rgba(229, 72, 77, 0.12)`、`--err-text: #B4232C`
- `--prog-bg: #E5E7EB`、`--btn-disabled-bg: #E6E8EC`、`--btn-disabled-fg: #9AA3B2`
- `--focus-ring: rgba(245, 184, 0, 0.45)`、`--shadow: 0 2px 6px rgba(15, 23, 42, 0.05), 0 14px 32px -10px rgba(15, 23, 42, 0.09)`

**深色 (`dark`)**：
- `--bg: #101216`、`--surface: #181B22`、`--surface-muted: #222631`、`--border: rgba(248, 250, 252, 0.10)`
- `--fg: #F3F5F9`、`--fg-muted: #9AA3B5`、`--label-halo: #181B22`
- `--amber: #F5BD18`、`--amber-edge: #C28A00`、`--amber-text: #2A1A00`、`--amber-track: #1F242E`、`--amber-border: #333A48`
- `--ok: #52C41A`、`--ok-edge: #389E0D`、`--ok-fill-bg: #1F3618`、`--ok-border: #49AA19`、`--ok-text: #B7EB8F`、`--ok-pulse: rgba(82, 196, 26, 0.45)`
- `--err: #F87171`、`--err-soft: rgba(248, 113, 113, 0.16)`、`--err-text: #FCA5A5`
- `--prog-bg: #2A2F3B`、`--btn-disabled-bg: #272C37`、`--btn-disabled-fg: #667085`
- `--focus-ring: rgba(245, 189, 24, 0.48)`、`--shadow: 0 2px 8px rgba(0, 0, 0, 0.35), 0 18px 36px -12px rgba(0, 0, 0, 0.55)`

## 3. 页面布局与精确几何

- **居中舞台 `.rdp-stage`**：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--bg); overflow-x: clip;`
- **主卡片 `.rdp-card`**：`width: 100%; max-width: 420px; padding: 20px 22px 18px; border-radius: 24px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 15px; user-select: none;`
  1. **顶部进度行 `.rdp-top`**（`display: flex; align-items: center; gap: 12px;`）：
     - 绿色进度轨 `.rdp-prog-track`（`flex: 1; height: 12px; border-radius: 9999px; background: var(--prog-bg);`），内部实色绿色条 `.rdp-prog-bar`（默认 `33.33%` 宽，顶带 `3px` 半透明白高光）及端点脉冲环 `.rdp-prog-ring`。
     - 右侧连击计数胶囊 `.rdp-streak-pill`（`height: 24px; padding: 0 9px; border-radius: 9999px; font-size: 11.5px; font-weight: 700;`，内含 12px 菱形 SVG + `1 / 3`，成功态变绿底显示 `Streak +1`）。
  2. **指令行 `.rdp-prompt-row`**（`display: flex; align-items: center; gap: 12px;`）：
     - 左侧原创几何量尺徽章 `.rdp-badge`（`42×42`, `border-radius: 14px; background: var(--surface-muted); border: 1.5px solid var(--border);`，内含 22px 量尺线框 SVG；成功态切翠绿底微弹 `scale(1.06)` + 外光晕）。
     - 右侧圆角指令气泡 `.rdp-bubble`（`flex: 1; border: 1.5px solid var(--border); border-radius: 14px; padding: 9px 13px; display: flex; align-items: center; justify-content: space-between; gap: 8px;`）：左文案 `Set 35 in on the ruler`（`14px`, `35 in` 加粗 `700`），右实时读数芯片 `.rdp-readout-chip`（`25 in`，`12px`, `700`, `padding: 3px 8px; border-radius: 8px; background: var(--surface-muted);`，成功态变 `--ok` 实绿白字）。
  3. **核心刻度尺交互区 `.rdp-ruler-zone`**（`position: relative; padding-bottom: 30px; role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="60" aria-valuenow="25"`）：
     - **刻度尺槽 `.rdp-ruler`**（`height: 64px; border-radius: 14px; border: 2px solid var(--amber-border); background: var(--amber-track); overflow: hidden; cursor: ew-resize; touch-action: none;`）：
       - 底层动态琥珀黄填充条 `.rdp-fill`（`background: var(--amber)`，按 `PAD_X = 22px` 线性映射 `0..60` 宽度至当前值 X 位置）；成功态（`data-state="success"`）整槽切 `--ok-fill-bg`、边框切 `--ok-border`、填充切 `--ok`，并从选中点扩散圆形翠绿脉冲涟漪 `.rdp-pulse`。
       - **13 道底边刻度与 7 组数字标签**：`0` 到 `60` 每 `5` 单位一道刻度（`width: 2px; bottom: 0;`，主刻度 `16px` 高，半刻度 `10px` 高，覆盖区域加深，当前值刻度加高至 `19px`）；主刻度上方 `top: 13px` 排布 `0 in`、`10`、`20`、`30`、`40`、`50`、`60`（`12.5px`, `700`, `paint-order: stroke fill; -webkit-text-stroke: 2.6px var(--label-halo);` 保证黄/绿底上同样清晰锐利）。
     - **五边形向上尖顶指示滑块 `.rdp-thumb`**（`position: absolute; bottom: 2px; width: 28px; height: 28px; transform: translateX(-50%);`）：内联 SVG 房屋状五边形（主体 `--amber` + 3D 厚底边 `--amber-edge` + 中央两条细竖握纹；成功态切 `--ok` / `--ok-edge`）。
  4. **反馈提示与 3D 触感按钮 `.rdp-bottom`**：
     - 居中提示文字 `.rdp-feedback`（`min-height: 18px; font-size: 12px; font-weight: 600; color: var(--fg-muted);`，默认 `Drag the pentagon marker to match 35 in`）。
     - 通栏触感按钮 `.rdp-cta`（`width: 100%; height: 44px; border-radius: 13px; background: var(--ok); color: #FFFFFF; box-shadow: 0 3px 0 var(--ok-edge); font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;`，按压下沉 `translateY(2px)`；`value === 0` 禁用态；默认文案 `CHECK`，命中后切换 `NEXT CHALLENGE`）。

## 4. 交互与物理规范

- 拖拽期间滑块实时跟手（距 `5` 的倍数 `< 1.15` 时微弱磁吸），松手经弹簧 `k=380, d=30`（2 子步积分）吸附至最近 `5` 单位刻度并立刻停表。
- 点击 `CHECK`：命中目标值（默认 `35`）即切 `data-state="success"`、尺槽/滑块变绿、触发 `.rdp-pulse` 涟漪与顶部进度脉冲环、进度条前进；偏离则轻抖刻度尺并显示差值提示（如 `25 in · Move +10 in higher`）；点击 `NEXT CHALLENGE` 轮换至 `15 in` / `50 in` / `35 in`。
- 键盘支持 `ArrowLeft`/`ArrowRight`（`±5`，按住 `Shift` 为 `±1`）、`Home`/`End`、`Enter` 提交。初始态、`?static=1` 及 `prefers-reduced-motion: reduce` 严格 `0` 空转 `rAF`。

## 5. URL 参数与封面验证

- `?value=<0..60>`（默认 `25`）、`?target=<5..60>`（默认 `35`）、`?state=idle|success`、`?theme=light|dark`、`?static=1`。
- **封面验证参数**：视口 `640×400`（`@2x` 输出 `1280×800`），URL `?value=25&target=35&static=1`，浅色模式。
