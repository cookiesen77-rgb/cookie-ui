# Prompt · 斜向等轴测叠卡流（Diagonal Isometric Mantra Cards）

> 技法参考 Bencho Finds「Mantra cards」（原设计 rauno，https://bencho.dev/finds/rauno-mantra-cards）：只借鉴「瑞士建筑浅灰画布上以 `rotateX(40deg) rotateZ(28deg)` 等轴测斜向铺展的无缝循环叠卡长带、每卡左下露边形成首字纵列排版节奏、焦点卡沿法线向斜下方平滑抽出展露全文、以及快速滚动时按速度展宽的高斯波包驱动邻卡阶梯状波浪张开」的排布与滚动物理技法；全部 18 条信条文案、品牌标识与代码完全原创自写，MIT。

做一个极简瑞士建筑风格的斜向等轴测叠卡流（`KT ● Principles`）：浅灰 `#e8e8e8` 全视口画布中央贯穿一条从左上斜向右下（约 `22°` 倾角）的纯白圆角卡片长带，由 45 个虚拟循环池槽位无缝重复铺满 **18 条原创设计信条**。卡片以 `34px` 步距紧密右压左叠放，仅在每张卡的左缘露出窄条与左下角首字（1–2 个字母），令整条白带下缘形成极具节奏感的高低错落排版锯齿；第 0 张封面卡（`Principles`）在白带中腹点缀一枚朱红椭圆点（`13×13px` 圆点经等轴测自然压扁）。通过滚轮、斜轨拖拽、点击任意露边卡片、方向键或右上角自动巡航浏览时，二阶弹簧驱动无缝循环滚动并在停顿后吸附至最近整数卡位；焦点卡沿自身局部 `+Y` 方向向斜下方抽出 `112px` 并浮现柔和环境投影以完整展示信条全文，快速滑动时邻近卡片随速度展宽的高斯波包呈 V 形阶梯波浪同步张开再平滑收回。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600`（带 `preconnect` 与 `display=swap`）；回退栈：`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`。
- CSS 变量仅用 `--bg`、`--card-bg`、`--card-border`、`--card-seam`、`--fg`、`--fg-rgb`、`--muted`、`--accent-dot`、`--ribbon-shadow`、`--active-shadow`、`--focus`，支持 `@media (prefers-color-scheme: dark)` 与 `?theme=light|dark`。
- 完整键盘操作（主画布 `tabindex="0"` 支持 `←`/`↑` 上一张、`→`/`↓` 下一张、`Home` 归零、`Space` 切换自动巡航；顶栏两枚按钮均带 `2px solid var(--focus)` 的 `:focus-visible` 焦点环，配 `aria-live="polite"` 读屏播报）；`@media (prefers-reduced-motion: reduce)` 下关闭弹簧惯性与波浪包络即时落位；`1440×900` 与 `390×844` 深浅双主题严格零横向溢出。

## 结构、等轴测几何与 18 条原创信条
- **全视口舞台（`.stage`）**：`position: relative; width: 100%; height: 100svh; overflow: hidden; background: var(--bg); color: var(--fg); user-select: none; touch-action: none; cursor: grab;`
- **极简顶栏（`.topbar`）**：`position: fixed; inset: 0 0 auto 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; padding: 18px 24px; pointer-events: none;`
  - 左侧按钮（`pointer-events: auto`，点击回滚至封面卡 `0`）：加粗 `KT`（`--fg` 600）+ `8×8px` 朱红圆点（`--accent-dot`）+ `Principles`（`--muted` 500，`12.5px/16px`）。
  - 右侧自动巡航按钮（`pointer-events: auto`，切换每 `2.4s` 前进一卡）：`notes worth returning to`（`12px/16px` `--muted` 400）+ `14×14px` 圆形播放/暂停线框 SVG。
- **斜向等轴测平面（`.iso-plane`）**：
  - `position: absolute; left: 50%; top: 44%; width: 0; height: 0; transform: translate(-50%, -50%) rotateX(40deg) rotateZ(28deg); transform-style: flat;`（`< 640px` 窄屏追加 `scale(0.76)`）。
  - 底层一条宽 `3300px × 296px` 的 `.ribbon-shadow` 投射整条白带的柔和底影（`box-shadow: var(--ribbon-shadow)`）。
- **45 槽虚拟循环卡池（`.deck-card`）**：
  - 尺寸与样式：`position: absolute; left: -124px; top: -148px; width: 248px; height: 296px; border-radius: 14px; background: var(--card-bg); border-left: 1px solid var(--card-border); box-shadow: -0.5px 0 0 var(--card-seam);`（轻柔极细叠边，确保整条白带呈丝滑一体纯白而非粗黑竖格）。
  - 步距 `CARD_STEP = 34px`，以中心索引左右各 22 槽循环映射至 18 条信条；`z-index` 按槽位从左到右递增（右卡压左卡）。
  - **卡片排版（`.card-copy`）**：`position: absolute; inset: 0; padding: 22px 24px 20px 16px; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; font: 500 18.5px/1.22 Inter; letter-spacing: -0.025em; color: var(--fg); white-space: pre-line;`
  - **封面卡朱红点（`.cover-dot`）**：仅 `id === 0` 显示，`position: absolute; top: 112px; left: 16px; width: 13px; height: 13px; border-radius: 50%; background: var(--accent-dot);`（恰好落在白带中腹留白处，经 `rotateX(40deg)` 呈精巧椭圆）。
  - **18 条原创信条（按 `0..17` 顺序，保留显式 `\n` 折行）**：
    0. `Principles`
    1. `Craft over ceremony`
    2. `Subtract until it holds`
    3. `The obvious answer\nis clear only\nin hindsight`
    4. `Constraint sharpens\nthe edge`
    5. `Leave every surface\ncleaner than found`
    6. `Focus means\nsaying no`
    7. `Make the quiet\nwork visible`
    8. `Favor nuance\nover uniformity`
    9. `Do the calm thing\nif it works best`
    10. `Speed is a feature\nof clarity`
    11. `Design the pause,\nnot just the click`
    12. `Good defaults\nremove five choices`
    13. `Build for the tenth\nuse, not the first`
    14. `Rhythm beats\ndecoration`
    15. `Edit twice before\nadding once`
    16. `Details compound\nquietly`
    17. `Start with the\nhardest constraint`
- **无缝滚动与速度波浪抽出物理**：
  - 固定步长 `dt = 1/240` 二阶弹簧（`k = 175, c = 24`）驱动连续卡位 `scrollPos` 追踪 `targetPos`；滚轮停顿 `140ms` 后自动吸附最近整数位，拖拽沿 `22°` 斜轨投影跟手并带惯性投掷。
  - 每帧对每个槽位计算距离 `d = slotIndex - scrollPos` 与速度展宽标准差 `sigma = 0.36 + Math.min(Math.abs(vel) * 0.12, 0.95)`：
    - 抽出位移 `pull = 112 * Math.exp(-(d * d) / (2 * sigma * sigma))`（静止落定态 `vel = 0` 时仅焦点卡单独干净抽出 `112px`，其余卡几乎零位移；高速滚动时邻近 3–5 张卡片呈阶梯波浪张开）。
    - 每卡设 `transform: translate3d((slotIndex - scrollPos) * 34px, pull px, 0)`，内部阴影层 `.card-pull-shadow` 透明度随 `pull / 112` 平滑淡入 `var(--active-shadow)`。

## 双主题精确配色
- **浅色主题（默认 / `?theme=light`）**：`--bg: #e8e8e8`；`--card-bg: #ffffff`；`--card-border: rgba(17, 18, 21, 0.026)`；`--card-seam: rgba(17, 18, 21, 0.016)`；`--fg: #141416`；`--muted: #6c6c72`；`--accent-dot: #f43d0d`；`--ribbon-shadow: 0 24px 42px -16px rgba(0, 0, 0, 0.16)`；`--active-shadow: 0 22px 40px -8px rgba(0, 0, 0, 0.19), 0 6px 14px -4px rgba(0, 0, 0, 0.09)`；`--focus: #f43d0d`。
- **深色主题（`prefers-color-scheme: dark` / `?theme=dark`）**：`--bg: #121316`；`--card-bg: #1e2026`；`--card-border: rgba(255, 255, 255, 0.045)`；`--card-seam: rgba(0, 0, 0, 0.22)`；`--fg: #f2f3f6`；`--muted: #8e929e`；`--accent-dot: #ff562c`；`--ribbon-shadow: 0 26px 46px -14px rgba(0, 0, 0, 0.65)`；`--active-shadow: 0 24px 44px -8px rgba(0, 0, 0, 0.72), 0 6px 16px -4px rgba(0, 0, 0, 0.45)`；`--focus: #ff562c`。

## 截图与 URL 参数
- 封面截图视口 `960×600`（DPR 1.3333 输出 `1280×800`）、`query: "?card=3"`（浅色主题）：`#e8e8e8` 建筑浅灰画布顶栏左显 `KT ● Principles`、右显 `notes worth returning to ▷`；一条丝滑纯白斜向等轴测叠卡长带自左上贯穿至右下，底缘呈现高低错落的露边首字列，白带中腹隐现循环封面卡的朱红椭圆点；第 3 张卡片沿法线向斜下方干净抽出 `112px` 并伴柔和阴影，完整展露三行黑字 `The obvious answer / is clear only / in hindsight`。
- 另支持 `?card=0`（抽出封面卡 `Principles`）、`?wave=1&card=5`（定格高速滑行时的多卡阶梯波浪张开态）及 `?theme=light|dark`。
