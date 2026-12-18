# Prompt · 符号乱码波浪解码

> 技法来源：Cue「Cryptic Decoder Reveal」（https://www.cuedesign.space/?c=cue095）。借鉴的是「字符级符号乱码波浪解码 + 固定宽度尾巴窗口逐字落定 + 悬停单个词独立重演 + 顶部实时调参浮卡」。代码全部自写，文案已改写。

做一个单文件 HTML（零依赖、不加载外部字体和图片），用等宽字体展示一条字符波浪解码文本，顶部带参数控制卡，底部带重播胶囊按钮。

## 页面与配色

- 跟随系统深浅主题：
  - 浅色：背景 `#f2f2f2`，控制卡 `#ffffff`，边框 `#eaeaea`，输入框底 `#f9f9f9`，正文 `#171717`，次级标签 `#737373`，阴影 `0 4px 24px rgb(0 0 0 / .06)`。
  - 深色：背景 `#111113`，控制卡 `#1b1b1e`，边框 `#2c2c31`，输入框底 `#141417`，正文 `#f2f2f4`，次级标签 `#9e9ea7`。
- 默认解码高亮色 `--accent: #4b8fe8`。
- 字体通过 Google Fonts 加载 `Geist Mono:wght@400;500` 与 `Inter:wght@400;500`（`display=swap`）：顶部控制卡用 `"Inter", "PingFang SC", sans-serif`，中央解码舞台、自定义输入框与底部重播按钮用 `"Geist Mono", monospace`。主容器 `.shell` 居中最大宽 `660px`、最小高 `100dvh`、内边距 `40px 24px`、相对定位并居中 `.stage`；桌面端顶部控制卡绝对定位 `top: 40px`、底部重播按钮绝对定位 `bottom: 40px`，保证解码文字严格落在视口垂直正中（`y = 436px`）；`≤ 520px` 或 `≤ 460px` 矮视口改为 `position: static` + `justify-content: space-between`。

## 三块结构与精确尺寸

1. **顶部参数控制卡 `.controls`**：宽 `min(481px, 100%)`，内边距 `24px`，圆角 `12px`，`1px` 实边，纵向 `flex` `gap: 16px`，字号 `13px`，次级标签色。内含 3 行两端对齐（`gap: 24px`）：
   - 「Cipher Accent:」+ `32×32px` 颜色选择器（`border: 0`，圆角 `4px`，默认 `#4b8fe8`，实时更新 `--accent`）。
   - 「Autoplay on Load/Reset:」+ `15×15px` 复选框（所在行 `min-height: 19px`，默认勾选，`accent-color: var(--accent)`）。
   - 「Source Text:」+ 单行文本输入框（`flex: 1; max-width: 326px; height: 32px; padding: 8px 12px; border-radius: 6px; font-size: 12px`），默认值 `SIGNAL HANDSHAKE VERIFIED. STREAMING TELEMETRY...`。
2. **中央解码舞台 `.target`**：使用 `display: flex; flex-wrap: wrap; justify-content: center; column-gap: 12px; row-gap: 4px`，`font-size: 20px; font-weight: 400; line-height: 28px; letter-spacing: -0.4px; text-transform: none`。按空白拆成词容器 `.word`（`display: inline-flex; cursor: pointer; tabindex="0"`），词内每个字符包成 `.char`（`display: inline-block; min-width: 0.6em; text-align: center; transition: color .1s ease`），处于乱码态的字符标 `data-scrambling` 并着色为 `var(--accent)`。
3. **底部重播按钮 `.replay`**：内边距 `12px 24px`（`line-height: 15px`，总高 `41px`），圆角 `30px`，字号 `13px`，字重 `400`，字距 `0.65px`，`text-transform: uppercase`，文案 `REPLAY DECODER`。底色 `color-mix(in srgb, var(--accent) 10%, transparent)`、描边 `1px solid color-mix(in srgb, var(--accent) 30%, transparent)`、文字 `var(--accent)`；按压 `scale(.97)`。

## 解码动效与交互细节

- 符号字符集：`!@#$%^&*()-_=+[]{}<>/?\|~`。
- **整句波浪解码**（`requestAnimationFrame` 驱动）：
  - 前沿显示游标按 `17ms / 字`（约 58.8 字/秒）向右推进；
  - 尾部乱码窗口宽 `13` 个字符（每字乱码约 `220ms`），每 `42ms` 刷新一次随机符号并高亮为 `var(--accent)`；
  - 离开窗口的字符立即锁定为目标字符并过渡回正文色；尚未到达前沿的字符保持不可见（`opacity: 0`）。
- **单点击 / 悬停单词独立重演**：在 `@media (hover: hover) and (pointer: fine)` 下鼠标移入任意 `.word`、或点击 / 键盘回车空格触发该词时，仅对该词内字符独立播放一次紧凑解码（步长 `22ms`、窗口 `6` 字），互不干扰其他词。
- 编辑自定义文本时实时重建字符节点；若勾选自动播放则立刻重跑。所有控件具备清晰的 `:focus-visible` 焦点环。

## 响应式、参数与减动降级

- `≤ 520px`：主容器内边距 `20px 16px 28px`，控制卡内边距 `18px`，目标文字 `17px / 26px`，无横向溢出。
- URL 参数 `?state=mid` 冻结在约 `56%` 进度（左半已落定、中间 13 字高亮符号乱码、右侧未显）供截图对比；`?state=end` 直接显示终态。
- `prefers-reduced-motion: reduce`：跳过所有符号闪烁与波浪推进，直接呈现最终文本并仅保留 `150ms` 透明度淡入。
