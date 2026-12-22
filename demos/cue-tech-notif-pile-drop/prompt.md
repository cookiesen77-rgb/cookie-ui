# Prompt

> 技法参考 Cue 组件 Notification Pile Drop（https://www.cuedesign.space/?c=cue382），本文按公开预览实测数值重写，代码、人物文案与 4 枚内联 SVG 角色插画头像全自写（零外链图）。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖）：带三层景深虚化叠牌、正向弹性下落展开与反向错峰收拢的 **Notification Pile Drop** 通知叠卡堆。默认浅色主题（`#f5f5f5` 舞台、`#ffffff` 卡片、`#e8e8e6` 极细边框），完整支持深色主题（`#111113` 舞台、`#1c1c1f` 卡片、`#2c2c31` 边框）：
1. **舞台与容器**：舞台 `.npd-stage`（`min-height: 100vh; padding: 96px 16px; display: flex; justify-content: center; align-items: flex-start; background: var(--npd-stage)`），内部居中列 `.npd-wrap`（`width: 100%; max-width: 480px; display: flex; flex-direction: column; align-items: center`）。
2. **叠卡堆容器 `.npd-pile`**：`position: relative; width: 100%; transition: height 0.56s cubic-bezier(0.32, 0.72, 0, 1);`
   - 收起态高度 **`112px`**（单卡 `92px` + 底部露边 `20px`）；
   - 展开态高度 **`377px`**（`4 × 92px + 3 × 3px`）。
3. **4 张通知卡片（`.npd-card`，`<button type="button">`）**：
   - `position: absolute; top: 0; left: 0; right: 0; height: 92px; border-radius: 24px; background: var(--npd-card); border: 1px solid var(--npd-border); padding: 0 20px 0 14px; display: flex; align-items: center; text-align: left; transform-origin: 50% 100%;`
   - 内部行 `.npd-inner`（`width: 100%; display: flex; align-items: center; gap: 16px; transition: opacity 0.3s ease, transform 0.2s ease`）：收起态仅首卡 `opacity: 1`，其余 3 张后卡内部 `opacity: 0`（保证露边洁净无重影）；展开态全部 `opacity: 1`。
   - **左侧 `56×56px` 圆角方形原创内联 SVG 角色插画头像**（`border-radius: 14px; border: 1px solid var(--npd-border); overflow: hidden; flex: 0 0 56px`，扁平几何插画风格，零外链图）：
     - 卡 0（Maya）：暖橄榄绿底 `#a8c639`，戴橙色鸭舌帽与圆框眼镜的微笑角色，白领橙纹上衣；
     - 卡 1（Liam）：深砖红底 `#942b2b`，蓬松卷发角色配米白圆领上衣；
     - 卡 2（Sora）：浅灰白底 `#f2f2ee`，戴蓝色头戴耳机与黄星徽章的绿衣角色；
     - 卡 3（Owen）：天蓝底 `#6ab0e8`，穿明黄 T 恤挥手微笑的角色。
   - **中间文案列 `.npd-meta`**（`flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px`）：
     - 标题 `<strong>`：`16px 500`, `line-height: 20px`, `color: var(--npd-fg)`
     - 副文 `<span>`：`15px 400`, `line-height: 19px`, `color: var(--npd-muted)`
   - **右侧时间 `.npd-time`**：`15px 400`, `line-height: 19px`, `color: var(--npd-muted)`, `flex-shrink: 0`。
   - 4 条通知内容：
     - 0：`Maya shared a deck` / `Q4 launch notes.pdf` / `3m`
     - 1：`Liam left feedback` / `Try the warmer slate?` / `18m`
     - 2：`Sora booked a sync` / `Motion review, Thu 3 pm` / `1h`
     - 3：`Owen starred a draft` / `Fluid drawer study v2` / `4h`
4. **精确景深叠放、虚化与非对称动效**：
   - **收起态**（反向错峰收拢：`transform 0.56s cubic-bezier(0.32, 0.72, 0, 1) <delay>, opacity 0.336s ease <delay>, filter 0.56s ease <delay>`）：
     - 卡 0（`z-index: 4`）：`translateY(0px) scale(1)`、`opacity: 1`、`filter: none`、延迟 `0.081s`
     - 卡 1（`z-index: 3`）：`translateY(10px) scale(0.95)`、`opacity: 1`、`filter: blur(0.7px)`、延迟 `0.054s`
     - 卡 2（`z-index: 2`）：`translateY(20px) scale(0.90)`、`opacity: 1`、`filter: blur(1.4px)`、延迟 `0.027s`
     - 卡 3（`z-index: 1`）：`translateY(20px) scale(0.85)`、`opacity: 0`、`filter: blur(2.1px)`、延迟 `0s`
   - **展开态**（正向弹性过冲下落：`transform 0.56s cubic-bezier(0.3, 1.35, 0.5, 1) <delay>, opacity 0.336s ease <delay>, filter 0.56s ease <delay>`）：
     - 卡 `i`（`0..3`）：`translateY(i * 95px) scale(1)`、`opacity: 1`、`filter: blur(0px)`、延迟 `i * 0.045s`（`0s / 0.045s / 0.09s / 0.135s`）。
5. **底部切换胶囊按钮 `.npd-toggle`**：
   - `margin-top: 18px; height: 44px; padding: 0 18px 0 22px; gap: 8px; border-radius: 999px; background: var(--npd-card); border: 1px solid var(--npd-border); color: var(--npd-btn-fg); font-size: 15px; font-weight: 500; line-height: 15px; display: inline-flex; align-items: center; justify-content: center; transition: transform 0.2s ease, background-color 0.2s ease;`
   - 内含双标签纵滑交叉淡入（`Show all` ↔ `Show less`，同格重叠，`translateY(±6px)`、`opacity 0.25s, transform 0.3s`）与右侧 `14×14px` 向下尖角 SVG（展开旋转 `180deg`，`0.56s cubic-bezier(0.32, 0.72, 0, 1)`）。点击顶卡也可直接展开；按 `Escape` 收起。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- `--npd-font: 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;`
- 全部类名用 `.npd-` 前缀、变量用 `--npd-*` 前缀（禁 `--ink*`、`--toast*`）。
- **浅色主题（默认及 `html[data-theme="light"]`）**：
  - `--npd-stage: #f5f5f5`、`--npd-card: #ffffff`、`--npd-border: #e8e8e6`、`--npd-avatar-bg: #ededeb`、`--npd-fg: #18181a`、`--npd-muted: #77797e`、`--npd-btn-fg: #3a3b3f`、`--npd-btn-hover: #fafaf9`。
- **深色主题（`html[data-theme="dark"]` 及系统深色偏好且非 `data-theme="light"`）**：
  - `--npd-stage: #111113`、`--npd-card: #1c1c1f`、`--npd-border: #2c2c31`、`--npd-avatar-bg: #26262b`、`--npd-fg: #f3f3f5`、`--npd-muted: #9899a1`、`--npd-btn-fg: #d8d9df`、`--npd-btn-hover: #242429`。

## 交互、URL 参数与无障碍

- URL 参数：仅读 `?theme=light|dark`（禁读 `?scheme=`）+ `matchMedia('(prefers-color-scheme: dark)')` 监听；支持 `?open=1`（默认展开 4 卡）与 `?static=1`（关闭过渡即时定格）。
- 封面截图：`640×400`（`@2x` 输出 `1280×800`）搭配 `?theme=light&static=1`（展示 3 层递进景深虚化叠牌、`Maya shared a deck` 与 `Show all v` 胶囊；因 `padding-top: 96px`，叠牌位于 `y = 96..208px`，按钮位于 `y = 226..270px`）。
- 无障碍与性能：纯 CSS 过渡、零 `requestAnimationFrame` 空转；收起态后卡设 `tabindex="-1"` 与 `aria-hidden="true"`；支持 `:focus-visible`、`Escape` 收起与 `@media (prefers-reduced-motion: reduce)` 降级。

English summary: a single-file HTML Notification Pile Drop (`Inter` 400/500 via Google Fonts, `.npd-*` / `--npd-*`, light `#f5f5f5`/`#ffffff`/`#e8e8e6` and dark `#111113`/`#1c1c1f`/`#2c2c31` themes). Centered inside a `padding: 96px 16px` stage (`max-width: 480px`), 4 stacked `92px`-tall `24px`-radius notification cards (`transform-origin: 50% 100%`) collapse into a `112px`-tall receding pile (`i=0: y=0 scale(1)`, `i=1: y=10 scale(0.95) blur(0.7px)`, `i=2: y=20 scale(0.90) blur(1.4px)`, `i=3: y=20 scale(0.85) opacity(0) blur(2.1px)`, inner content hidden on back cards) and expand to `377px` (`y = i * 95px`, `scale(1)`, `blur(0)`) with an elastic forward-staggered drop (`0.56s cubic-bezier(0.3,1.35,0.5,1)`, `45ms` stagger) and a crisp reverse-staggered collapse (`0.56s cubic-bezier(0.32,0.72,0,1)`, `27ms` reverse stagger). Each card pairs a `56×56` (`radius: 14px`) original inline SVG character avatar (zero external images) with `16px 500` title, `15px 400` subtitle, and right timestamp (`Maya shared a deck / Q4 launch notes.pdf / 3m`, `Liam left feedback`, `Sora booked a sync`, `Owen starred a draft`). A `44px`-tall pill button `18px` below (`Show all` ↔ `Show less`) crossfades labels vertically and rotates its `14px` chevron `180deg`. Captured at `640×400` (`@2x` → `1280×800`) with `?theme=light&static=1`.
