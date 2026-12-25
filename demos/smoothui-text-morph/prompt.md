# 字形差分形变（Text Morph）

借鉴 SmoothUI「Text Morph」（https://smoothui.dev/docs/components/text-morph ，MIT）的技法：**一个字符串变成另一个时，按字素做键差分——两边都有的字形保留身份、用 FLIP + 弹簧滑到新位置；只在旧串里的原地脱离文档流、缩小上浮淡出；只在新串里的从下方弹入。** 代码自己写，单文件 `index.html`，除 Google Fonts 外零依赖、零构建。

## 1. 画面与结构

- 页面背景浅色 `#fafafa`，深色 `#0d0d0d`；正中一张部署状态卡，卡下方 28px 是一排演示控件。
- 状态卡 `.card`：`display:flex; align-items:center; gap:12px; padding:12px 16px; border:1px solid; border-radius:16px`。
  - 左侧 8×8 圆点：进行中为品牌粉 `#fd65b0`，最后一个状态（Deployed）变成功绿（浅 `#2cbb67` / 深 `#46c473`），瞬间切换。
  - 右侧两行网格：上行标签 `Production`，`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` 400 12px/16px，颜色 muted。
  - 下行形变大字：Inter 600，视口 ≥ 640px 时 30px/36px，否则 24px/32px；`letter-spacing:-0.025em`；`font-variation-settings:"opsz" 32; font-optical-sizing:none`。
  - 大字容器是单格 grid：同一格叠两层——隐形的最长词 `Deploying`（`visibility:hidden`）撑住宽度，上面是形变层，所以卡片在形变时宽度不跳。
- 形变层：一个 `aria-live="polite"` 的视觉隐藏 span 放完整字符串；字形行 `.row` 设 `aria-hidden="true"`，`position:relative; display:inline-flex; flex-wrap:wrap`，每个字形一个 `display:inline-block; white-space:pre` 的 span。`.row` 必须是定位父级，退场字形绝对定位时相对它。
- 色板：

| 角色 | 浅色 | 深色 |
|---|---|---|
| 背景 | `#fafafa` | `#0d0d0d` |
| 卡片 | `#ffffff` | `#181818` |
| 前景 | `#0d0d0d` | `#f2f2f2` |
| 次要文字 | `#383838` | `#cecece` |
| 描边 | `#e1e1e1` | `rgb(245 245 245 / .1)` |

- 演示控件（不属于组件本体）：`Queued / Building / Deploying / Deployed` 四个胶囊按钮（`aria-pressed` 标当前，按下态前景色底、反色字）+ 一个描边的 `Replay`；Inter 500 12px，高 30px，左右内边距 12px，间距 6px，窄屏自动折行。

## 2. 展示缩放

组件本体只有约 180×80。用 `<head>` 内联脚本算 `--k = clamp(1, min(innerWidth×0.62/180, innerHeight×0.5/80), 2.4)`，给卡片外包一层 `zoom: var(--k)`，让卡片约占视口宽 62%；resize 时重算；`?scale=1` 强制 1:1 便于量尺寸。演示控件不缩放。

## 3. 差分算法

1. 用 `Intl.Segmenter(granularity:'grapheme')` 切字素；每个字形的键是 `值-第几次出现`（`Building` 里两个 i 是 `i-0`、`i-1`）。
2. 记下旧字形此刻的**视觉**状态（含进行中的动画）：取 `getBoundingClientRect()` 的中心减去 `.row` 的左上角，再除以 `--k`；缩放从 computed transform 的 `a` 读，透明度从 computed opacity 读。不要用 `offsetLeft`（取整，FLIP 会抖半像素）。
3. 退场（新串里没有的键）：取消它的动画，加 `position:absolute`，`left/top` 钉在刚才的视觉位置（中心减半宽高），播放 150ms `cubic-bezier(.23,1,.32,1)`：opacity → 0、`translateY(-6px) scale(.95)`，结束后移除。所有退场同时开始，不错峰。
4. 按新顺序重排 `.row`：共享键复用原节点（身份不变），新增键新建节点；正在退场的节点放在最后。
5. 先取消共享节点上进行中的动画，再量新位置。
6. 共享字形：从「旧视觉位置 − 新位置」的位移（及旧的缩放、透明度）弹回原位；新增字形：从 `opacity:0; translateY(6px) scale(.95)` 弹到原样。两类都按**新串里的序号**错峰 `min(i×16ms, 260ms)`，`fill:'backwards'`（等待期间停在起点）。
7. 弹簧：时长 250ms、bounce 0.1 的时长型弹簧，即阻尼比 0.9、ω≈33.9 rad/s（包络在 250ms 衰减到 0.001），解析式采样 41 点成 CSS `linear()`，动画时长 300ms，交给 WAAPI。过冲约 0.3%。
8. 打断：形变进行中再换字符串，第 2 步读到的就是中途位置，从那里接着走，不跳回起点。

## 4. 交互与状态

- 进入视口（IntersectionObserver，可见比例 ≥ 0.65）后自动播放：从 `Queued` 起每 780ms 推进一个状态，停在 `Deployed`。
- 点状态胶囊：停止自动播放并形变到该词；`Replay`：回到 `Queued` 立即瞬切，再重新自动播放。
- 首次渲染不播入场动画。
- URL 参数：`?theme=light|dark` 强制主题（深色同时支持 `prefers-color-scheme`）；`?state=<词>` 静止在该状态；`?static` 不自动播放；`?from=A&to=B&t=毫秒` 字体就绪后从 A 形变到 B，并把 `.row` 子树里所有动画暂停在第 t 毫秒（截图用）。

## 5. 无障碍与降级

- 读屏只读视觉隐藏的完整字符串（`aria-live="polite"`），字形 span 全部 `aria-hidden`。
- 控件 `:focus-visible` 2px 前景色描边、2px 偏移；按下 `scale(.97)`。
- `prefers-reduced-motion: reduce`：不做任何动画，直接替换字形，自动播放关闭。
- 1440 与 390 宽下无横向滚动，控制台 0 报错。

## 6. 字体

Google Fonts `<link>`（带两条 `preconnect`、`display=swap`）加载 `Inter:opsz,wght@14..32,500;14..32,600`。原件用自托管的 Allo（基于 Inter 的 OFL 字体），这里用 Inter 代替，同字号下 `Deploying` 宽约 130px（原件 124px）。
