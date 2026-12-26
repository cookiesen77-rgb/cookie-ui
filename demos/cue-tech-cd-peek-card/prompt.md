# Prompt

> 技法参考 Cue 组件 CD Peek Card（https://www.cuedesign.space/?c=cue392），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：一张大圆角方形音乐卡片，顶部探出半张持续旋转的彩色艺术光盘（用 7 层角度递减的半透明叠层模拟真实角向动态模糊，暂停时拖影收拢、画面立刻变锐利）。点击光盘或卡片空白处，光盘平滑滑落并放大铺满整张圆角方卡、边缘浮出两层径向毛玻璃晕边，中心主轴孔反向缩放以保持物理尺寸不变；下半区提供 4 竖条均衡器播放/暂停钮、歌手歌名与迷你进度条，点击 `Lyrics` 可原位切换上下渐隐的三行实时滚动歌词。

## 字体与颜色

Google Fonts `<link>` 加载 Inter 400 / 500（带 `preconnect`、`display=swap`，唯一外部依赖），字体栈 `Inter, ui-sans-serif, system-ui, sans-serif`，`body` 设 `-webkit-font-smoothing: antialiased`。

- **浅色主题（默认）**：舞台 `#f4f4f1`；卡片 `#ffffff`；主文字（歌名、当前时间、当前歌词行、激活 `Hide`）`#0f0f10`；次要文字（歌手、斜杠与总时长、未激活 `Lyrics`）`#8d8d92`；弱化歌词 `#b9b9bd`；均衡器与进度前景 `#6b6b70`；进度轨道 `#e6e6e3`；主轴外磨砂环 `rgba(255, 255, 255, 0.26)`、中环 `#ebebea`、中心孔 `#ffffff`。
- **深色主题（`@media (prefers-color-scheme: dark)`）**：舞台 `#0e0e0f`；卡片 `#18181b`；主文字 `#f4f4f6`；次要文字 `#8e8e95`；弱化歌词 `#54545c`；均衡器与进度前景 `#a1a1aa`；进度轨道 `#2c2c32`；主轴外磨砂环 `rgba(255, 255, 255, 0.16)`、中环 `#2a2a30`、中心孔 `#18181b`。

## 结构与数值（桌面 1440 与手机 390，零横向滚动）

- 舞台：`min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px 20px; background: var(--page);`
- 卡片（`role="group" tabindex="0" aria-label="Quiet Drift by Maren Vestergaard"`）：
  - `position: relative; width: min(380px, 100%); height: 380px; border-radius: 91.2px; background: var(--card); overflow: hidden; cursor: pointer; user-select: none;`（桌面 1440 下精确 `380×380`，手机 390 下 `350×380`）。
- **顶部探出光盘层 `.cd-pos`**：
  - `position: absolute; left: 50%; top: 50%; width: 90%; aspect-ratio: 1; z-index: 1;`（桌面 `342×342px`）
  - 探出态（默认）：`transform: translate(-50%, -101.67%) scale(1); transition: transform 0.8s cubic-bezier(0.22, 0.9, 0.24, 1);`
  - 全盘展开态（`.is-expanded`）：`transform: translate(-50%, -50%) scale(1.62);`
  - **旋转碟面 `.cd-spin`**：`position: relative; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: #1a1a1c; animation: cd-turn 9s linear infinite;`（暂停态 `animation-play-state: paused`）。
    - **7 层角向动态模糊**：底层实绘原图（`opacity: 1`），上方叠 6 层完全相同的原创碟面艺术图 `<img>`，分别旋转 `-0.7deg`、`-1.4deg`、`-2.1deg`、`-2.8deg`、`-3.5deg`、`-4.2deg`，透明度依次 `0.5`、`0.38`、`0.28`、`0.2`、`0.13`、`0.08`，`transition: opacity 0.5s, transform 0.5s cubic-bezier(0.22, 0.9, 0.24, 1)`。暂停时 6 层拖影全部平滑收拢到 `opacity: 0; transform: rotate(0deg)`。
    - **原创碟面插画**：1:1 方形超现实水粉唱片封面画，俯视放射状漩涡构图——三条朱红与金釉瓷质锦鲤在深群青星空漩涡里游弋，外圈环绕翠绿蕨叶、浅粉玉兰花瓣、象牙色卷云与金色太阳光环，色彩饱和对比鲜明，旋转拖影时呈现油画般的径向色带晕染。
  - **中心主轴孔 `.cd-hub`**（置 `.cd-pos` 内 `z-index: 2`，不随碟面旋转）：
    - `position: absolute; left: 50%; top: 50%; width: 34%; height: 34%; border-radius: 50%; background: var(--hub-outer); backdrop-filter: blur(2px); display: grid; place-items: center; transform: translate(-50%, -50%) scale(1); transition: transform 0.8s cubic-bezier(0.22, 0.9, 0.24, 1);`
    - 内叠 60% 直径中环（`var(--hub-mid)`）及再内层 54% 直径中心实心孔（`var(--card)`）。
    - 全盘展开态反向缩放：`transform: translate(-50%, -50%) scale(0.62);`（抵消光盘 1.62× 放大，保持物理孔径恒定）。
- **全盘展开态边缘双层渐进毛玻璃**（`position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: 0; transition: opacity 0.7s 0.1s`；`.is-expanded` 下 `opacity: 1`）：
  - 层 1：`backdrop-filter: blur(5px); mask-image: radial-gradient(closest-side, transparent 68%, black 100%);`
  - 层 2：`backdrop-filter: blur(16px); mask-image: radial-gradient(closest-side, transparent 82%, rgba(0,0,0,0.6) 100%, black 120%);`
- **下半区信息块 `.info-wrap`**（`position: absolute; left: 0; right: 0; top: 193.6px; text-align: center; z-index: 0; transition: opacity 0.45s, transform 0.8s cubic-bezier(0.22, 0.9, 0.24, 1);`）：
  - 全盘展开态下 `opacity: 0; transform: translateY(24px); pointer-events: none;`。
  - **均衡器播放/暂停钮**（`height: 30px; padding: 6px 10px; margin-bottom: 14px; display: inline-flex; align-items: center; gap: 3.5px`）：4 根 `2px` 宽圆角 `1px` 竖条（`#6b6b70`），播放时以 `0.9s ease-in-out alternate infinite` 在 `3px↔11px` 起伏（错峰延迟 `0s, -0.3s, -0.55s, -0.15s`），暂停时停在 `4px, 7px, 9px, 5px`。
  - **曲目 / 歌词切换区**（`position: relative; height: 74px`）：
    - 曲目层（`transition: opacity 0.35s, transform 0.5s cubic-bezier(0.22, 0.9, 0.24, 1)`，歌词开启时 `opacity: 0; transform: translateY(-6px)`）：
      - 歌手 `Maren Vestergaard`（`17px / 20.4px`、`400`、字距 `-0.255px`、`#8d8d92`）；
      - 歌名 `Quiet Drift`（`21px / 25.2px`、`500`、字距 `-0.525px`、`#0f0f10`、`margin-top: 8px`）；
      - 迷你进度条（`width: 44px; height: 3px; margin: 12px auto 0; border-radius: 2px; background: #e6e6e3`，内条 `#6b6b70`、`transition: width 0.9s linear`）。
    - 歌词层（`position: absolute; left: 38px; right: 38px; top: 2px; height: 82px; overflow: hidden; mask-image: linear-gradient(transparent 0, black 30%, black 70%, transparent 100%)`；默认 `opacity: 0; transform: translateY(6px)`，开启时 `opacity: 1; transform: none`）：
      - 8 句原创英文歌词（行高 `27px`、`16px`、字距 `-0.24px`），滚动轨 `transition: transform 0.7s cubic-bezier(0.22, 0.9, 0.24, 1)` 让当前句居中高亮为 `500` 主色，前后句为 `#b9b9bd`。
  - **时间与歌词切换行**（`margin-top: 10px; font-size: 17px; line-height: 20.4px; letter-spacing: -0.17px; font-variant-numeric: tabular-nums;`）：默认 `1:25`（主色）`/ 2:26`（次要色，`85s / 146s` 每秒推进）；右侧 `margin-left: 12px` 放 `14px / 16.8px` 字距 `-0.14px` 的 `Lyrics` 按钮（开启切 `Hide` 并变主色，`transition: color 0.2s`）。

## 交互、降级与 URL 参数

- 点击均衡器钮切播放/暂停，点 `Lyrics`/`Hide` 切歌词视图，点光盘或卡片其他区域切换探出态 ↔ 全盘展开态。键盘聚焦卡片时 `Enter` 展开/收起、`Space` 播放/暂停、`L` 切歌词、`Esc` 收起全盘；均具清晰 `:focus-visible` 描边。
- `prefers-reduced-motion: reduce`：停止光盘旋转、关闭 6 层拖影与均衡器循环动画。
- URL 参数：`?state=peek|expanded|lyrics|paused`（默认 `peek`）、`?t=85`（锁定秒数）、`?static=1`（冻结旋转角度与均衡器帧）。`preview.png` 用 `640×400` 视口（2× 缩放出 `1280×800`）配 `?state=peek&t=85&static=1`。

English summary: a `380×380` squircle (`border-radius: 91.2px`) music player card with a `342px` spinning CD peeking from the top (`translate(-50%, -101.67%)`, `9s linear infinite`). Six lagged angular ghost copies (`-0.7deg` to `-4.2deg`, opacities `0.5` down to `0.08`) simulate realistic rotational motion blur and collapse cleanly (`0.5s`) when paused. Clicking the disc smoothly slides and scales it (`scale(1.62)`, `0.8s cubic-bezier(0.22, 0.9, 0.24, 1)`) to fill the card under two radial progressive frost masks (`blur(5px)` and `blur(16px)`), while the frosted spindle hub counter-scales (`scale(0.62)`) to stay physically constant. Below the disc sit a 4-bar animated equalizer play/pause button, artist/title + `44×3px` progress bar that cross-fades into vertically masked 3-line synced lyrics, and a `1:25 / 2:26` tabular-nums readout with `Lyrics`/`Hide` toggle. Supports keyboard shortcuts, light/dark themes, `prefers-reduced-motion`, and `?state=peek|expanded|lyrics|paused&t=85&static=1`.
