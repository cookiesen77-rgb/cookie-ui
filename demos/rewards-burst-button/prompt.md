# Prompt · 奖励撒花按钮（Rewards burst button）

> 技法参考 react-rewards（https://thedevelobear.github.io/react-rewards/ ，MIT）：借鉴「从按钮中心喷出带线性阻力与重力的粒子并在清空后移除画布」的物理模型；立体珊瑚按钮、双面箔片彩纸、模切徽章贴纸与 3D 渐变气球全部自绘，代码自写。

极简干净的舞台中下方放着一颗带顶部高光与柔和投影的立体珊瑚胶囊按钮「Reward me」，下方配一条紧凑三段切换条（Confetti / Charms / Balloons）。点按钮从其中心向上喷出一束粒子：四款造型、双面明暗翻面的金属箔片彩纸，或带白色模切边与阴影的自绘徽章贴纸，或立体径向高光气球；粒子在寿命末段淡出，最后一颗消散后停掉 rAF 并移除画布。

## 公共约定
- 单文件 HTML，零外部依赖，只从 Google Fonts 加载 `Geist:wght@500;600` 与 `Geist+Mono:wght@400`（带 `preconnect`、`display=swap`）。`-webkit-font-smoothing: antialiased`。
- 主题：跟随系统，另支持 `?theme=light|dark`（`<head>` 同步脚本写 `html[data-theme]`）。
  - 浅色：页面 `#f6f6f7`，切换槽 `rgba(0,0,0,.055)`，选中块 `#ffffff`，文字 `#111114`，次要 `#5c5c66`，焦点环 `#2563eb`。
  - 深色：页面 `#0f0f12`，切换槽 `rgba(255,255,255,.07)`，选中块 `#24242a`，文字 `#f4f4f6`，次要 `#a1a1aa`，焦点环 `#60a5fa`。
  - 按钮双主题共用暖珊瑚纵向渐变 `#ff735c → #f24b35`，白字、顶部 `1.5px` 白高光内边与底部同色扩散光晕。
- 缓出曲线 `cubic-bezier(.23, 1, .32, 1)`。

## 布局
- `body` 网格居中、`padding: 20px 16px`。舞台 `.stage`（无多余边框和调试标签）宽 `min(560px, 100%)`、高 `min(360px, calc(100dvh - 40px))`，纵向 flex 靠下留出上方喷射空间（`justify-content: flex-end; padding-bottom: 18px; gap: 28px;`）。
- **主按钮 `.reward`**：高 `76px`、左右内边距 `38px`（`≤480px` 为 `64px` / `28px`）、全圆角、Geist `600 22px/28px`，左配 `24×24` 线性图标（随模式切换礼花筒、星形徽章、气球）。`:active` 与键盘触发（`detail === 0`）缩到 `scale(.97)` 120ms；`:focus-visible` 2px 焦点环外偏 4px。
- **底部三段切换条 `.seg`**：原生 `radio` + `label`（`Confetti` / `Charms` / `Balloons`），高 `30px`、左右内边距 `14px`、Geist `500 13px/30px`，方向键可切换。

## 粒子物理与精细自绘素材（Canvas 2D，严禁原生系统 Emoji）
- 画布 `position: fixed; inset: 0; pointer-events: none; z-index: 2147483647`，按 `Math.min(devicePixelRatio || 1, 2)` 设尺寸；首次触发插入 `body`，全部消散后停 rAF 并移除。
- 解析解线性阻力速度积分：`v ← a/drag + (v − a/drag)·e^(−drag·dt)`，寿命最后 20% 线性淡出，`dt` 封顶 `1/30s`。
- 三种粒子配置与画法：
  1. **Confetti（彩纸）**：`count: 96, size: 15, spread: 86°, velocity: 1220, drag: 3, gravity: 880, lifetime: 3000ms`。6 组高饱和正/背双色配对（朱红、明黄、钴蓝、翠绿、玫粉、电紫），4 种剪影（圆角箔条、切面菱形、燕尾小旗、弧形彩条）；过顶点后按 `settled = clamp(vy / fall, 0, 1)²` 过渡到左右飘摆与 `cos(1.4·phase)` 翻面，正面叠 `rgba(255,255,255,.32)` 箔片高光，背面切换暗色背影。
  2. **Charms（模切徽章，兼容 `value="emoji"`）**：`count: 22, size: 38, spread: 54°, velocity: 1450, drag: 3, gravity: 880, lifetime: 3000ms`。预绘 4 款离屏高分辨率模切贴纸精灵（白边 + 柔投影 + 多层渐变向量画法：切面金星、红宝石菱晶、钴蓝星徽、翠绿对勾奖章），出生 150ms `easeOutCubic` 弹出并带自转下落。
  3. **Balloons（立体气球）**：`count: 16, size: 36, spread: 90°, velocity: 320, drag: 2, gravity: -300, lifetime: 5000ms`。5 组三色标径向渐变球身 + 底部绳结 + 曲面椭圆高光与底反光 + 柔和双段贝塞尔缎带绳，随浮力左右摇摆上升。

## 减少动态与截图参数
- `prefers-reduced-motion: reduce`：不发粒子、按钮不缩放，在舞台上方淡入一行 `Reward sent · <种类>`（Geist Mono 13px，`aria-live="polite"`），1.6 秒后隐藏。
- `?effect=confetti|emoji|charms|balloon` 预选；`?burst=confetti&t=95` 固定种子（`seed = 7`）推进 95ms 定格渲染。封面视口 `640×400`、DPR 2、`?burst=confetti&t=95`。
