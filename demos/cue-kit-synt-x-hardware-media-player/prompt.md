# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `synt-x-hardware-media-player` 的拟物便携硬件播放器（五层立体壳影、内联 SVG 哑光噪点、凹陷 16:10 屏、双层径向点阵扬声孔、实体按压键与全局 3D 光标倾斜）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一台居中展示的 `320px` 宽拟物硬件视听播放器（Hardware Media Player）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@500;700;900&display=swap`。

## 视觉与硬件质感 Token
- 舞台背景：纯白 `#ffffff`，居中展示设备（3D 倾斜在悬停时通过 `transform` 驱动）。
- 机身 `.syntx-device`：宽 `320px`、`padding: 12px`、`border-radius: 40px`、`gap: 14px`，底色 `linear-gradient(145deg, #2a2a2a, #1a1a1a)`，五层阴影模拟聚碳酸酯外壳（`0 40px 80px rgba(0,0,0,0.35), 0 0 0 4px #121212, 0 0 0 5px rgba(255,255,255,0.06), inset 0 1.5px 2px rgba(255,255,255,0.12), inset 0 -3px 8px rgba(0,0,0,0.8)`），叠加 `opacity: 0.04` 的内联 SVG `feTurbulence` 哑光噪点层，设 `transform-style: preserve-3d`。
- 强调橙 `#ff5500`（发光 `rgba(255,85,0,0.8)`）。

## 设备结构（自上而下）
1. **凹陷 16:10 屏幕（`border-radius: 28px; translateZ(20px)`）**：深内影 `inset 0 6px 14px rgba(0,0,0,0.95)`，内部用离线自绘 `<canvas>` 实时渲染暗调示波器声波与等宽时间码动画（30 秒循环，零外链媒体，不依赖外网视频）：
   - 左上毛玻璃状态胶囊：`PAUSED` / `PLAYING`（`9px / 900 / uppercase`）+ `5px` 指示点（播放时亮发光橙）。
   - 右上 `30×30` 圆形毛玻璃静音钮：切换静音/有声图标，取消静音且播放时可用 Web Audio 合成轻柔低通环境音。
   - 居中弹性提示胶囊：快退/快进/静音时弹出 `⏪ -5s`、`⏩ +5s`、`🔇 Muted`、`🔊 Sound On`，`0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)` 缩放显现，500ms 自动隐藏。
   - 底部 `4px` 进度条：橙色发光填充随播放时间实时推进；屏幕附上下暗角叠加层。
   - **空闲自动隐藏**：播放中鼠标静止 2000ms 或移出设备时，状态胶囊、静音钮、进度条与暗角平滑淡出（`0.5s ease`）；移动或点击立即恢复显示。
2. **阴刻品牌字**：`SYNTH // 01`（`8px / 900 / letter-spacing: 4px / #111 / text-shadow: 0 1px 0 rgba(255,255,255,0.07)`）。
3. **双层点阵扬声孔**：高 `20px`、左右边距 `16px`，用两层 5×5px `radial-gradient` 错位 `0.7px` 绘制带微弱底缘高光的穿孔网格。
4. **三枚实体物理按键（高 `64px`、`gap: 3px`、`translateZ(10px)`）**：`prev`（左下圆角 `28px`）、`play`、`next`（右下圆角 `28px`），底色 `#181818`，四向内阴影模拟物理倒角；按下 `:active` 时加深顶部内影呈下陷感且 SVG 缩至 `0.92`。播放键底部正中有一颗 `4×4` 硬件 LED，暂停为 `#333`，播放亮发光 `#ff5500`，图标在播放三角与双竖暂停条间切换。

## 3D 光标倾斜与交互
- 全局监听 `mousemove`，感应区向外扩展 `50px`：按光标相对设备中心位置计算 `rotateX(±8deg)`、`rotateY(±8deg)` 与 `scale3d(1.02, 1.02, 1)`，同步反向偏移底部软投影；离开后 `0.1s cubic-bezier(0.2, 0.8, 0.2, 1)` 回正。
- 支持点击屏幕或播放键切换播放/暂停、左右键 ±5s、快捷键 `Space` / `←` / `→` / `M`。
- `<= 360px` 宽 `calc(100vw - 32px)`、`r32`；`prefers-reduced-motion: reduce` 关闭 3D 倾斜；初始暂停态进度条为 `0%`，支持 `?play=1` 初始播放态。
