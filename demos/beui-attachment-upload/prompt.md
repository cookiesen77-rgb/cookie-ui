# 附件上传区、音频波形与共享元素灯箱（Attachment Upload）

原生单文件 HTML/CSS/JS 实现（零 React / Tailwind / Framer Motion / 外部图片或图标 CDN），改写自 beUI Attachment Upload（MIT License，`Copyright (c) 2026 Saurabh Chauhan`，上游页面 `https://beui.dev/blocks/attachment-upload`，源码 `https://github.com/starc007/ui-components`）。在 `<head>` 顶部保留中英双语 MIT 改写注释。

## 1. 字体与加载

通过 Google Fonts `<link>` 加载固定字重（带 `preconnect` 与 `&display=swap`，禁止 `* Variable`）：
- `Inter`：`wght@400;500`
- CSS 字体栈：`--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 内置隐藏字体预热节点（覆盖 `400`/`500`）并调用 `document.fonts.load` 预热。
- 音频时间读数开 `font-variant-numeric: tabular-nums` 时在同一规则块内注明 `/* tnum-checked: Inter spacing verified */`。

## 2. 颜色令牌（浅 / 深双主题）

三层双主题规则（`:root, html[data-theme="light"]`、`@media (prefers-color-scheme: dark)`、`html[data-theme="dark"]`）；`<head>` 同步内联脚本**仅读取 `?theme=light|dark`** 并监听 `matchMedia('(prefers-color-scheme: dark)')` 的 `change` 事件。所有类统一使用 `.atu-` 前缀，并含 `[hidden] { display: none !important; }`。

**浅色主题**：
- `--bg: #fcfcfc`，`--fg: #171717`，`--card: #f7f7f7`，`--muted: #f2f2f2`，`--muted-85: rgba(242, 242, 242, 0.85)`，`--muted-70: rgba(242, 242, 242, 0.72)`，`--muted-60: rgba(242, 242, 242, 0.65)`
- `--muted-fg: #6b6b6b`，`--muted-fg-50: rgba(107, 107, 107, 0.5)`，`--muted-fg-35: rgba(107, 107, 107, 0.32)`
- `--border: rgba(23, 23, 23, 0.08)`，`--border-strong: rgba(23, 23, 23, 0.16)`，`--primary: #171717`，`--primary-fg: #fafafa`，`--focus-solid: #171717`
- 语义色：`--success: #059669`，`--success-fill: rgba(52, 211, 153, 0.25)`，`--danger: #e11d48`，`--danger-soft: rgba(244, 63, 94, 0.1)`

**深色主题**：
- `--bg: #151515`，`--fg: #f2f2f2`，`--card: #1c1c1c`，`--muted: #222222`，`--muted-85: rgba(34, 34, 34, 0.88)`，`--muted-70: rgba(34, 34, 34, 0.75)`，`--muted-60: rgba(34, 34, 34, 0.65)`
- `--muted-fg: #949494`，`--muted-fg-50: rgba(148, 148, 148, 0.55)`，`--muted-fg-35: rgba(148, 148, 148, 0.35)`
- `--border: rgba(255, 255, 255, 0.08)`，`--border-strong: rgba(255, 255, 255, 0.16)`，`--primary: #f5f5f5`，`--primary-fg: #151515`，`--focus-solid: #f2f2f2`
- 语义色：`--success: #34d399`，`--success-fill: rgba(16, 185, 129, 0.22)`，`--danger: #fb7185`，`--danger-soft: rgba(244, 63, 94, 0.14)`

## 3. 原创内联 SVG 艺术图与初始 3 条附件（零外链图片）

- **原创艺术图 `BOTANICAL_SVG`**（转为 `data:image/svg+xml;charset=utf-8,...`，用于缩略图、悬停预览与灯箱）：`viewBox="0 0 360 240"`，暖米纸底 `#f4ece0`、内框 `#dccbb5`、左上圆日 `#e59a3a`（`cx=76 cy=64 r=28` 及 `r=36` 外晕）、居中赤陶拱门 `#c85832`（`M116 204 V108 A64 64 0 0 1 244 108 V204 Z`）与内拱 `#fbf6ee`、底台 `#2f493b`（`x=44 y=198 w=272 h=20`）、居深橄榄绿茎叶与珊瑚红圆花 `#e5694e`（`cx=180 cy=94 r=13` 及右侧小花 `cx=278 cy=156 r=18`）。
- **体积与时长格式化**：`formatBytes` 按 1024 进制，值 `>= 10` 或字节单位取 0 位小数否则 1 位；`formatDuration` 输出 `m:ss`。
- **初始 3 条附件**：
  1. `brief`：`launch-brief.pdf`（`kind: "file"`，`size: 32_400_000` 显示 `31 MB`，`status: "failed"`，错误文案 `"Upload failed"`）
  2. `artwork`：`botanical-study.png`（`kind: "image"`，`size: 9_800_000` 显示 `9.3 MB`，`status: "idle"`，使用 `BOTANICAL_SVG`）
  3. `voice-note`：`launch-note.m4a`（`kind: "audio"`，`currentTime: 12` 显示 `0:12`，`duration: 48` 显示 `0:48`，`status: "idle"`）

## 4. 精确页面布局与几何

- **居中舞台 `.atu-stage`**：`min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 28px 20px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- **外框 `.atu-shell`**：`width: 100%; max-width: 624px; min-width: 0;`
- **同心圆角拖放区 `.atu-dropzone`**：
  - `position: relative; isolation: isolate; display: flex; min-height: 208px; width: 100%; flex-direction: column; align-items: center; justify-content: center; border-radius: 24px; background: var(--muted-60); padding: 8px; border: 0; cursor: pointer; text-align: center;`
  - 内层虚线框 `.atu-drop-inner`：`position: absolute; inset: 8px; z-index: -1; border-radius: 16px; border: 1px dashed var(--muted-fg-35); background: var(--bg);`（拖入 `data-dragging="true"` 时外框 `scale(1.006)`，内边框转 `--fg`）。
  - 居中图标圆 `.atu-drop-icon`：`width: 44px; height: 44px; border-radius: 9999px; background: var(--muted); color: var(--fg); display: grid; place-items: center; margin-bottom: 12px;` 内含 `18×18 Upload` SVG（拖入时上移 `-4px scale(1.08)` 并反色 `--primary` / `--primary-fg`）。
  - 标题 `"Drag and drop or browse files"`（`14px/20px font-weight: 500 letter-spacing: -0.01em`）+ 副标题 `"Maximum 500 MB file size"`（`margin-top: 4px; 12px/20px color: var(--muted-fg)`）。上限 `maxFiles = 12`。
- **附件列表 `.atu-section`**：`margin-top: 32px;`
  - 标题 `<h3 class="atu-heading">`：`Attachments:`（`14px/20px font-weight: 500; margin: 0;`）。
  - 列表 `<ul class="atu-list">`：`margin: 12px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px;`
  - **附件行 `.atu-row`**（同心双层容器）：
    - 外层 `li`：`display: flex; min-height: 56px; align-items: center; gap: 4px; border-radius: 16px; background: var(--muted-70); padding: 4px;`
    - 内卡 `.atu-row-card`：`position: relative; isolation: isolate; flex: 1; min-width: 0; align-self: stretch; display: flex; align-items: center; gap: 12px; overflow: hidden; border-radius: 12px; background: var(--bg); padding: 4px 8px;`
    - **失败行**：内卡底层铺 `var(--danger-soft)`；左侧 `28×28` 图标槽（`16×16 Paperclip` SVG）；标题下显 `11px color: var(--danger)` `"Upload failed"`；右侧 `31 MB` + 红色 `36×36` 重试按钮（`RotateCcw` SVG）。
    - **图片行**：左侧 `36×36` 圆角 `10px` 缩略图按钮（`box-shadow: 0 0 0 1px var(--border)`，`object-fit: cover`）+ 标题 `botanical-study.png` + `9.3 MB` + `36×36` 移除按钮（`X` SVG）。细指针悬停 `160ms` 在上方弹出 `136px` 宽预览卡（`128×80` 艺术图 + `"Click to preview"`）；点击通过 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 共享元素 FLIP 展开至全屏磨砂灯箱（`role="dialog" aria-modal="true"`, `rgba(0,0,0,0.45)` + `backdrop-filter: blur(20px)`，右上 `-12px` 圆形 `X` 关闭钮，支持 `Escape` / 遮罩关闭与焦点归还）。
    - **音频行**：左侧 `28×28` `Mic` SVG + `0:12`（`width: 36px; 12px; tabular-nums; /* tnum-checked: Inter spacing verified */`）+ 28 根 `3px` 宽 `gap: 3px` 居中波形柱（固定高度 `[18,31,24,39,30,43,27,18,9,29,38,24,34,18,26,37,21,14,7,11,22,35,18,26,41,29,17,33]`，`index/28 <= progress` 填 `--primary`，其余填 `--muted-fg-35`）+ 右侧 `0:48`（`width: 36px; text-align: right;` 同上 `tnum-checked`）+ `36×36` 圆形播放主钮（`background: var(--primary); color: var(--primary-fg);`，播放三角光学右移 `+1px`）+ `36×36` 移除按钮。

## 5. 交互生命周期与物理动效

- **文件添加与重试**：拖放或选文件、点击失败行重试均进入 `uploading`（底层翡翠绿 `var(--success-fill)` 进度条 `900ms EASE_OUT` 由左向右 `scaleX(0→1)`，动作位留空）→ `complete`（翡翠绿 `Check` 保持 `1000ms`）→ `idle`（恢复 `X` 移除钮）。
- **移除与 FLIP 补位**：点击 `X` 先切 `removing`（旋转 `LoaderCircle` 持续 `420ms`），移除后其余行由 `SPRING_LAYOUT` 弹簧 FLIP 平滑上移补位。
- **音频模拟播放**：点播放切暂停图标、每秒推进 `currentTime` 并在播放中轻幅律动波形，到 `0:48` 自动停；暂停、`?static=1` 或减少动态下严格 `0` 空转 `rAF` 且无活跃定时器。

## 6. URL 参数与封面取景

- 支持 `?theme=light|dark`、`?static=1`、`?preview=artwork`（直开全屏灯箱）、`?playing=voice-note`。
- **封面验证参数**：视口 `1024×640`（`@1.25x` 输出 `1280×800`），URL `?static=1`，浅色模式。
