# Prompt · 实时声波语音录制胶囊（Live Waveform Audio Recorder）

> 技法出处：Cue Kit（`live-waveform-audio-recorder`，MIT）。复用重点：深色 iOS 风格底部胶囊向上展开深凹屏幕、50ms 滚动 20 柱实时声波与半秒/整秒刻度尺、停录重采样 54 柱静态回放、蓝色双向圆头指针拖拽定位及离线无麦克风回退合成引擎。

做一个零依赖的单文件 HTML（无需外部字体或 JS 库，离线双击可打开），实现一个贴近底部的深色 iOS 风格语音录制胶囊，完整走通「静止 → 录制 ↔ 暂停 → 停止/回放 ↔ 播放中 + 拖拽进度条 → 删除归位」全链路：

## 1. 布局、配色与精确尺寸
- 系统字体栈：`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif`。
- 页面默认浅色 `#ffffff`（暗色主题 `#0f0f11`），底部居中放置录音胶囊（`padding-bottom: 80px`，视口高 ≤ 450px 时垂直居中）。
- **胶囊外壳 `.recorder-widget`**：宽 `300px`（窄屏 `max-width: calc(100vw - 24px)`），底色 `#1C1C1E`，圆角 `5px`，静止 `padding: 12px`、展开 `padding: 12px 12px 20px 12px`，双层阴影 `0 30px 60px rgba(0,0,0,0.4), 0 10px 20px rgba(0,0,0,0.2)`，主曲线 `0.4s cubic-bezier(0.25, 1, 0.5, 1)`。
- **深凹屏幕 `.recorder-screen`**：渐变底 `linear-gradient(180deg, #0A0A0C 0%, #1C1C1E 100%)`，圆角 `20px`，四层深凹内阴影（`inset 0 24px 32px -10px #000, inset 0 6px 12px rgba(0,0,0,0.9), inset 0 1px 2px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08)`）；静止时 `height: 0; opacity: 0`，展开（`.expanded`）后平滑过渡至 `height: 160px; margin-bottom: 20px; padding-top: 30px; opacity: 1`。
- **声波区 `.waveform-container`**：全宽、高 `50px`，`touch-action: none` 防触摸滚屏；
  - 录制态 `.waveform-bars` 宽 `50%` 右对齐中线，放置 `20` 根 `2px` 宽、间距 `3px` 的圆角声波柱（高 `2px ~ 60px`，前 10 根初始加 `.dim` `rgba(255,255,255,0.25)`，高变化 `0.05s ease`）；柱上方带 `2×4px` 灰色刻度线 `#555555`（每 10 格即半秒显示）与 `10px` 等宽时间标（每 20 格即整秒显示）；右侧从 50% 到右端铺一条 `1px` 虚线中轴。
  - 蓝色进度指针 `.scrubber`：宽 `2px`、高 `74px`、色值 `#0A84FF`，上下两端各带 `5×5px` 同色圆点；录制时停在中线 `50%`，回放态随进度从 `0%` 滑至 `100%`。
- **计时与状态行**：`32px / 700 / #FFFFFF / tabular-nums` 居中大计时（初始 `00:00`），下方 `12px / #8E8E93` 状态文字（`Ready to record` / `Recording...` / `Paused` / `New Audio from you` / `Playing audio...`）配 `16×16px` 圆形占位头像图标。
- **底部三钮 `.recorder-controls`**：居中横排 `gap: 32px`：
  - 左侧停止钮与右侧删除钮：`40×40px` 圆形 `#2C2C2E`，停止钮内为 `16×16px` 圆角 `6px` 白方块，删除钮为 `16×16px` 白色线框垃圾桶 SVG；禁用态 `opacity: 0.5; cursor: not-allowed`。
  - 正中主钮：`48×48px` 圆形 `#4A4A4F`，用双层 `box-shadow: 0 0 0 3px #1C1C1E, 0 0 0 5px #4A4A4F` 做出经典 iOS 外环；内部红色 `#FF3B30` 图标随状态切换（静止初始图标 → 录制/播放中双竖暂停 → 暂停中实心红圆点 → 停止态三角播放）；录制中主钮底部亮起 `4×4px` 脉冲小红点（`1s infinite alternate`）。

## 2. 状态机、离线声波引擎与拖拽定位
- 状态流转：`IDLE` 点主钮 → 展开并进入 `RECORDING` → 再点主钮在 `PAUSED` 与 `RECORDING` 间切换 → 点停止进入 `STOPPED`（隐藏右侧虚线，将完整录制数组均匀重采样为 `54` 根回放柱铺满 100% 宽度，指针归 `0%`，启用删除钮）→ 点主钮在 `PLAYING` 与 `STOPPED` 间切换（指针右移，左侧柱亮白、右侧柱保持 25% 暗白，播完自动归零）→ `STOPPED` 下点删除清空并收回至 `IDLE`。
- **权限友好与离线可用**：若浏览器麦克风权限已明确授权（`permissions.query` 为 `granted`），接入真实 `AudioContext + AnalyserNode(fftSize=256) + MediaRecorder`；否则不弹系统权限窗，无缝启用内置人声包络合成波形与虚拟播放时钟，保证离线与任何环境下点击即录、即停、即播、即拖且控制台零报错。
- **拖拽定位**：在 `STOPPED` 或 `PLAYING` 下按住并拖动波形区（全局监听 `pointermove / pointerup` 防止拖出容器中断），实时更新蓝色指针位置、柱子亮暗分界与计时器。
- 支持 URL 参数：`?state=recording` 直接展开展示录制中实时波形，`?state=playback` 直接展示 54 柱回放与指针在 40% 位置。
- `@media (prefers-reduced-motion: reduce)` 关闭展开过渡、柱高过渡与小红点闪烁；所有按钮支持 Tab 聚焦与清晰 `:focus-visible` 蓝环。
