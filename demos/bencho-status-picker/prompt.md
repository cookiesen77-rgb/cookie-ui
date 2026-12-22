# Prompt · 状态切换浮层（Status picker）

> 技法参考 Bencho Finds「Status picker」（原设计 Moiz Arshi，https://bencho.dev/finds/moiz-status-picker）：只借鉴「底部居中带模糊的原点展开浮层、无接缝向下尖角、弹簧追踪高亮胶囊、三态专属 SVG 图标微动效、触发钮宽度弹簧与模糊换字」的结构与时序；文案、图标与双主题配色自拟，代码自写，MIT。

做一个居中摆放的胶囊状状态切换按钮：点击后在正上方展开一条带向下圆润尖角的胶囊浮层，内含三项状态（`Ready`、`Working`、`Idle`），纯白高亮胶囊随悬停或键盘焦点以弹簧丝滑滑移并匹配文字宽度；每项图标悬停或选中时播放专属微动效；选中后触发钮宽度以弹簧伸缩、旧/新图标与文字模糊交叉切换并收起浮层。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），正文与次文字对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v`，所有动效随时可打断重定向；`@media (prefers-reduced-motion: reduce)` 下移除位移、模糊与图标摇摆，直接切至终态。

## 结构、尺寸与文案
- 舞台：`min-height: 100svh; display: grid; place-items: center; padding: 24px 16px;`。
- 整体锚点 `.picker`：`position: relative; display: inline-flex; flex-direction: column; align-items: center; transform: translateY(28px);`（使展开态的「上方浮层 + 下方触发钮」整体精确落在视口视觉中心）。
- **三项原创状态**（默认选中索引 `1` = `Working`），每项配 `18×18` 自绘 SVG 图标（`viewBox="0 0 20 20"`, `fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"`）：
  - `0` · `Ready`：圆环 `circle cx="10" cy="10" r="7.5"` + 内部对勾 `M6.8 10.2 L9 12.4 L13.4 7.8`（`pathLength="14"`）。
  - `1` · `Working`：头戴耳机，圆弧头梁 `M3.5 12 V10 A6.5 6.5 0 0 1 16.5 10 V12` + 左右耳罩 `rect`（`x="3.5"` 与 `x="13.9"`，`y="10.5" width="2.6" height="5.5" rx="1.3"`）。
  - `2` · `Idle`：弯月 `M9.7 5.0 A5.8 5.8 0 1 0 14.9 13.8 A4.9 4.9 0 0 1 9.7 5.0 Z` + 右上两枚 `z` 折线（`stroke-width="1.45"`：`M12.0 8.2 H13.9 L12.0 10.2 H13.9` 与 `M14.8 4.3 H17.4 L14.8 6.9 H17.4`）。
- **触发钮 `.trigger`**：
  - `height: 44px; padding: 0 16px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font: 500 15px/20px Inter; letter-spacing: -0.01em; white-space: nowrap;`
  - 内部左为 `.trigger-content`（`height: 20px`，宽由弹簧实时驱动，内含 `[18px 图标 + 7px 间距 + 状态名]`，换字时旧层 `position: absolute` 叠加淡出），右为 `14×14` 尖括号 SVG（`M3.5 5.25 L7 8.75 L10.5 5.25`，`stroke-width="1.75"`，`opacity: 0.78`，随展开进度旋转 `0° → 180°`）。
- **上方浮层 `.popover-anchor`**：
  - 绝对定位在触发钮正上方：`bottom: calc(100% + 12px); left: 50%; transform: translateX(-50%);`；运动层 `transform-origin: 50% calc(100% + 6px)`。
  - 外壳 `.popover`：`height: 52px; padding: 4px; border-radius: 999px; display: inline-flex; align-items: center; gap: 2px; position: relative;`。
  - 底部居中无接缝向下尖角 `.caret`：`width: 14px; height: 8px; position: absolute; left: 50%; top: calc(100% - 1px); transform: translateX(-50%);`，圆润小三角 SVG（`viewBox="0 0 14 8"`，`M0 0 H14 V1 L12.2 1 L8.0 6.7 Q7 7.9 6.0 6.7 L1.8 1 L0 1 Z`），填充色与浮层轨道一致；对包裹浮层与尖角的外壳统一加 `filter: drop-shadow(...)` 使接缝零重影。
  - **滑动高亮胶囊 `.slider`**：`position: absolute; top: 4px; left: 0; height: 44px; border-radius: 999px; pointer-events: none; z-index: 0;`。
  - **选项钮 `.option`**（3 颗）：`height: 44px; padding: 0 18px; border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font: 500 15px/20px Inter; letter-spacing: -0.01em; position: relative; z-index: 1;`。

## 双主题精确配色
- **浅色主题**：
  - 舞台 `#f3f3f4`；焦点环 `#2231dd`。
  - 触发钮：静止 `#e6e6e9`，悬停/展开 `#dadade`，内描边 `inset 0 0 0 1px rgba(23, 24, 26, 0.06)`，文字图标 `#17181a`。
  - 浮层轨道与尖角：`#e8e8eb`，外壳滤镜 `drop-shadow(0 0 0.5px rgba(23, 24, 26, 0.08)) drop-shadow(0 6px 16px rgba(0, 0, 0, 0.06))`。
  - 滑动高亮胶囊：`#ffffff`，`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(23, 24, 26, 0.04)`。
  - 选项文字与图标：未激活 `#555861`（> 5.7:1），激活/悬停 `#141518`。
- **深色主题**（`prefers-color-scheme: dark`）：
  - 舞台 `#111113`；焦点环 `#8f98ff`。
  - 触发钮：静止 `#222328`，悬停/展开 `#2c2e35`，内描边 `inset 0 0 0 1px rgba(255, 255, 255, 0.08)`，文字图标 `#f4f5f7`。
  - 浮层轨道与尖角：`#202127`，外壳滤镜 `drop-shadow(0 0 0.65px rgba(255, 255, 255, 0.18)) drop-shadow(0 10px 22px rgba(0, 0, 0, 0.48))`。
  - 滑动高亮胶囊：`#33353e`，`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)`。
  - 选项文字与图标：未激活 `#9b9fa9`（> 5.8:1），激活/悬停 `#ffffff`。

## 交互与动效时序
- **浮层开合弹簧 `p`（`0 ↔ 1`）**：打开 `k = 420, c = 34`，关闭 `k = 520, c = 42`。映射：`opacity = clamp(p, 0, 1)`、`translateY((1 - p) * 10px)`、`scale(0.92 + p * 0.08)`、`filter: blur(max(0, (1 - p) * 6)px)`、尖括号 `rotate(p * 180deg)`。
- **滑动胶囊弹簧**（`x` 与 `w`）：`k = 440, c = 34`，悬停或键盘聚焦任一选项时滑向该项 `offsetLeft / offsetWidth`，鼠标离开浮层后弹回已选项；首次展开直接就位不飞入；字体 `document.fonts.ready` 后重测一次防止字体切换导致宽偏。
- **触发钮宽度弹簧与模糊换字**：宽度 `k = 380, c = 34`；旧层 `180ms` 从清晰模糊淡出（`blur(4px) scale(0.94)`），新层 `240ms` 从 `blur(4px) scale(0.94)` 清晰淡入并播图标动效。
- **三态专属图标动效**（悬停某项或切换选中时播放）：
  - `Ready`：对勾 `stroke-dashoffset: 14 → 0`（`340ms`）+ 外圆 `scale(0.92 → 1.04 → 1)`。
  - `Working`：耳机整体 `translateY(0 → -2px → 0.5px → 0) rotate(0 → -6deg → 5deg → 0)`（`420ms`）。
  - `Idle`：弯月 `rotate(0 → -14deg → 4deg → 0)`（`440ms`），两枚 `z` 错峰 `0ms` / `110ms` 从下方 `3px`、`scale(0.55)` 浮起淡入。
- **按压与无障碍**：`pointerdown` 时触发钮与选项轻缩 `scale(0.96)`；再点触发钮严格「开 → 关」不闪回；点空白或按 `Escape` 收起并还焦触发钮；`role="listbox"` + `role="option"` + `aria-selected`，展开态支持 `ArrowLeft` / `ArrowRight` / `Home` / `End` / `Enter` / `Space`，`:focus-visible` 显示 `2px solid var(--focus)` 外环，状态变更写入 `aria-live="polite"`。

## 截图与 URL 参数
- 封面截图使用视口 `640×400`、`query: "?open"`：直接定格展开终态（默认选中 `Working`，白色高亮胶囊居中包住 `Working`，下方触发钮显示 `Working` 与向上尖括号）。
- 支持 `?status=0|1|2` 设定初始选中项，`?hover=0|1|2` 配合 `?open` 将高亮胶囊定格在指定项，`?closed` 定格收起态。
