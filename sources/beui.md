# beUI

开源的 React / Next.js / React Native 动效组件库（Framer Motion + Tailwind CSS）。本仓库精选其中 18 个高价值交互组件，改写为零依赖的原生单文件 HTML/CSS/JS demo，收在 `demos/beui-<slug>/`。

## 链接与许可

- 站点：https://beui.dev/
- 源码：https://github.com/starc007/ui-components
- 读取：2026-12-22，上游 `main` 分支公开组件源码（MIT）。
- 许可证：MIT，版权行 `Copyright (c) 2026 Saurabh Chauhan`。每个 demo 的 `index.html` 顶部注释保留版权声明和出处链接，许可全文见本文件末尾。

## 与上游的差异

- **技术栈**：上游使用 React + Tailwind CSS + Framer Motion；这里全部改写为原生 HTML / CSS / JS 单文件，零框架、零构建、零第三方 CDN。弹簧刚度、阻尼、质量、曲线与几何尺寸按上游源码精确提取并用 `requestAnimationFrame` / Web Animations API 原生实现。
- **素材与文案**：零外链图片与外部图标包，全部徽章、纹章与几何图标用内联 SVG 自绘；航班、城市、战队与示范文案全部替换为中性虚构数据。
- **字体**：原站使用自托管变量字体（`Inter Variable`、`Plus Jakarta Sans Variable`、`JetBrains Mono Variable`）；demo 改用 Google Fonts 固定家族与字重（`Inter`、`JetBrains Mono`），符合门禁「声明字体必须真实加载」要求。
- **规范补齐**：补齐浅/深双主题（`prefers-color-scheme` + `?theme=light|dark`）、键盘操作与 `:focus-visible`、`prefers-reduced-motion: reduce` 降级以及确定性 URL 截图参数；每个 demo 均通过无上下文独立盲测（`oneshot.result: "pass"`）。

## 收录清单

<!-- inventory -->
| 上游 slug | demo 目录 | one-shot | 实测与改写摘要 |
|---|---|---|---|
| `split-flap` | [`beui-split-flap`](../demos/beui-split-flap/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：3 列 4 行 84 枚机械翻页格、Web Animations API 双阶段 3D 翻落与末页 14° 回弹、中途切表无缝转向及三模态 Web Audio 合成棘轮声；城市与班次全部中性改写（WESTPORT / EASTBAY / NORTHWAY / SUNRIDGE / MIDVALE / LAKEVIEW）；Google Fonts `Inter 400/500` + `JetBrains Mono 600` 真加载；`640×400 @2x`（`?board=0&static=1`）r1 盲测 `diff.mjs` 0.0000%，4/4 视口零溢出 0 报错。 |
| `dot-histogram` | [`beui-dot-histogram`](../demos/beui-dot-histogram/) | pass | 原生 Canvas 2D 单文件重写（MIT，© 2026 Saurabh Chauhan）：Mulberry32(7) 确定性 7,035 点数据集、50 柱（步长 0.2%）装箱与 12 档透明 Path2D 批量绘制、指针拖拽框选与角标握柄微调、释放后临界阻尼弹簧与旋涡流场倾倒至 27 年份时间轴（暗色模式 additive 光晕）、滑移悬停卡与键盘范围滑块；标题中性改写为 `Daily signal drift, day by day`；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500` 真加载；`800×500 @1.6x`（`?select=0,14&released=1&static=1`）r1 盲测 `diff.mjs` 1.2363%，4/4 视口零溢出 0 报错。 |
| `bloom-menu` | [`beui-bloom-menu`](../demos/beui-bloom-menu/) | pass | 原生 rAF 物理弹簧单文件重写（MIT，© 2026 Saurabh Chauhan）：144×44px 胶囊触发钮通过 `SPRING_FOLDER (k=300, d=32, m=0.9)` 中心向外展开为 420px 3×2 极细发丝分割线网格面板，内部内容零拉伸居中叠加 `inset(45% 34%)` 虹膜裁切与 `SPRING_SWAP (k=460, d=30, m=0.55)` 径向中心向外交错模糊入场、二维方向键漫游与焦点归还；全部动作文案中性改写（New / New item / Note / Canvas / Sheet / Space / Alert / Bookmark）并内联几何 SVG；Google Fonts `Inter 400/500` 真加载；`640×400 @2x`（`?open=1&static=1`）r1 盲测 `diff.mjs` 0.0000%，4/4 视口零溢出 0 报错。 |
| `flight-seat-map` | [`beui-flight-seat-map`](../demos/beui-flight-seat-map/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：42° 倾斜 3D 透视客舱（12 排 72 座，Premium / Extra legroom / Standard 三区与第 4 排紧急出口绿条）、`ResizeObserver` 投影高度自适应、56×46 内联 SVG 立起椅背与后仰 `-102deg` 点亮娱乐屏、确定性发色/肤色已占座头像、多乘客切换与漫游键盘网格（`role="grid"`）及实时费用汇总卡；乘客姓名中性改写（Elena Vance / Nolan Reed）；Google Fonts `Inter 400/500/600/700` 真加载；`1280×800 @1x`（`?settled&active=p1`）r2 盲测 `diff.mjs` 2.5745%（r1 补强后过线），4/4 视口零溢出 0 报错。 |
| `wheel-picker` | [`beui-wheel-picker`](../demos/beui-wheel-picker/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：三列联动 3D 圆柱日期滚轮（`visibleCount=7`、`itemHeight=42`、229px 圆柱双层同透视零视差高亮槽）、真实动量投掷 `easeOutBack (BACK=1.35)` 与越界 `×0.3` 橡皮筋回弹、非被动触摸/滚轮监听、闰年与大小月天数自动钳位、Web Audio 三模态（980/1820/3160 Hz）合成机械棘轮声与 Switch 开关及 `prefers-reduced-motion` `scroll-snap` 降级；文案中性化（`Date June 14, 2004`，已注 `tnum-checked`）；Google Fonts `Inter 400/500` 真加载；`640×400 @2x` r1 盲测 `diff.mjs` 0.3128%，4/4 视口零溢出 0 报错。 |
| `knockout-wheel` | [`beui-knockout-wheel`](../demos/beui-knockout-wheel/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：5 层 63 节点径向单败淘汰轮盘（`viewBox="0 0 760 760"`、极坐标圆弧与径向干线连结、冠军金杯与暖金径向光晕、默认 6 节点冠军路径聚光）、悬停/点击固定/四向环形键盘漫游单节点隔离与视口防裁切浮层、`.sr-only` 结构化赛果列表及移动端 `overflow-x: auto` 零文档溢出；零外链图片，32 支中性虚构战队（Solaria / Talon 等）纹章全部内联 `<symbol>` 几何 SVG 自绘；Google Fonts `Inter 400/500` 真加载；`1280×800 @1x`（`?settled`）r1 盲测 `diff.mjs` 0.3560%，4/4 视口零溢出 0 报错。 |
| `order-book` | [`beui-order-book`](../demos/beui-order-book/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：中性交易对 `ARC / USD` 双侧 7 档实时深度阶梯、`SPRING_PANEL (k=420, d=40, m=0.5)` 驱动累计深度柱与可见买卖比例条、80ms/200ms 可打断数量变更闪光、悬停与键盘焦点区间累计成交均价/总额汇总及 `Pause`/`Step` 节拍控制；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500` 真加载；`1280×800 @1x`（`?static=1&inspect=bid,2`）r1 盲测 `diff.mjs` 0.0178%，4/4 视口零溢出 0 报错。 |
| `liquid-action-menu` | [`beui-liquid-action-menu`](../demos/beui-liquid-action-menu/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：圆形主触发钮经动态 SVG 元球滤镜（`stdDeviation` 5↔7.5 随速度增稠）与 `RISE_EASE` 张力曲线逐颗拉丝分离 4 枚胶囊，结合越位弹跳、体积守恒果冻余振、内容失焦渐显与 `JELLY_PRESS (k=650, d=13, m=0.6)` 按压果冻弹簧，收起原路倒放且已选动作最后回缩（实测 `?t=0.22`/`?t=0.42` 液态拉丝中间帧）；全部动作文案中性改写（Import asset / New draft / Copy link / Quick capture）并内联几何 SVG；Google Fonts `Inter 400/500` 真加载；`640×400 @2x`（`?open=1&static=1`）r1 盲测 `diff.mjs` 0.0234%，4/4 视口零溢出 0 报错。 |
| `plinko` | [`beui-plinko`](../demos/beui-plinko/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：8/12/16 行 `SPRING_LAYOUT` 滑块切换 SVG 三角钉板、最多 12 颗并发弹珠按重力加速（`EASE_IN`）与抛跳减速（`RISE`）分段曲线连续弹跳下落、命中钉 1.8× 弹闪、几何分值落槽脉冲高亮及 3 模态（980/1820/3160 Hz）Web Audio 机械音效合成（边缘稀有槽音高更亮），并支持减少动态即时落槽结算；文案中性改写（Points / drops / Drop ball / Peg flash / Sound）；Google Fonts `Inter 400/500` 真加载；`1280×800 @1x`（`?demo=1&static=1`）r1 盲测 `diff.mjs` 0.0095%，4/4 视口零溢出 0 报错。 |
| `card-dealer` | [`beui-card-dealer`](../demos/beui-card-dealer/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：seed=7 确定性 52 张常驻 DOM 扑克牌，rAF 4ms 子步长 `FLIGHT`/`HOP` 物理弹簧驱动牌堆、扇形手牌与随机固定倾角弃牌堆三区间向上二次贝塞尔弧线飞牌与飞行中 3D `rotateY` 翻面、交错发牌时窗、手牌悬停/焦点抬升与邻居推挤、叠牌阴影去重及 Deal / Deal 3 / Sort / Shuffle / Collect 完整控制；Google Fonts `Inter 400/500/600` 真加载；`640×400 @2x`（`?dealt=5&played=2&hover=2&static=1`）r1 盲测 `diff.mjs` 0.0000%，4/4 视口零溢出 0 报错。 |
| `price-target-fan` | [`beui-price-target-fan`](../demos/beui-price-target-fan/) | pass | 原生 SVG 单文件重写（MIT，© 2026 Saurabh Chauhan）：13 月示范历史价格折线至 `Now` 脉冲实时点与 High / Mean / Low 三条二次贝塞尔目标价虚线扇形、顶部按位垂直滚动 `NumberTicker` 与真负号涨跌幅、激活曲线描实与兄弟降透、`SPRING_PANEL` 端点缩放、`SPRING_GLIDE` 历史游标与防裁切浮卡及历史滑块/目标按钮完整键盘无障碍；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500/600` 真加载；`640×400 @2x`（`?target=High&static=1`）r2 盲测 `diff.mjs` 0.0146%（r1 补齐 `inline-flex` 基线与 header 高度后过线），4/4 视口零溢出 0 报错。 |
| `morphing-modal` | [`beui-morphing-modal`](../demos/beui-morphing-modal/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：单层毛玻璃弹窗通过可打断 `SPRING_PANEL (k=420, d=40, m=0.5)` 物理弹簧在 Options / Access Key / 12 词 Recovery Phrase 三个不同高度视图间连续形变，配合 `popLayout` 离流上移失焦淡换、背景 `inert` 与焦点陷阱、遮罩防拖拽误关及双主题；文案中性化为安全保险库（vault）且全部图标内联几何 SVG 自绘；Google Fonts `Inter 400/500/600` + `Plus Jakarta Sans 500/600` 真加载；`640×400 @2x`（`?view=access-key&placement=center&static=1`）r1 盲测 `diff.mjs` 0.0013%，4/4 视口零溢出 0 报错。 |
| `sankey-chart` | [`beui-sankey-chart`](../demos/beui-sankey-chart/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：4 列 10 节点 9 渐变流带损益表桑基图、完整移植 `cleanSankey` 环路剔除与 `layoutSankey` 6 轮加权松弛无交叉堆叠、列级左→右 `700ms` 描边入场、Q2/Q3 分段弹簧滑块（`k=245, d=36, m=1.2`）与 `SPRING_LAYOUT (k=360, d=32, m=0.6)` 季度几何形变、节点/流向邻接聚光与贴边翻转浮卡、二维方向键漫游及 `.snk-sr-only` 数据表；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500` 真加载；`1280×800 @1x`（`?static=1&quarter=q3&active=gross`）r1 盲测 `diff.mjs` 0.7754%，4/4 视口零溢出 0 报错。 |
| `liquidity-heatmap` | [`beui-liquidity-heatmap`](../demos/beui-liquidity-heatmap/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：中性交易对 `ARC / USD`（单位 `ARC`，上限 `2.4K`）18×24 历史挂单深度热力矩阵、6 阶冷暖色表呈现双高斯挂单密集带与双层（暗晕+白线）矢量市场价格轨迹、`Resimulate` 触发 `280ms` 可打断路径逐顶点插值与色块平滑过渡、350ms 数字滚动贴边翻转浮卡及 18×24 矩阵方向键漫游；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500` 真加载；`1280×800 @1x`（`?static=1&phase=0&cell=4,12`）r1 盲测 `diff.mjs` 6.6219%（全网格/轨迹/浮卡一致，仅整体垂直 ~2px 偏移），4/4 视口零溢出 0 报错。 |
| `arc-picker` | [`beui-arc-picker`](../demos/beui-arc-picker/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：22 项中性时段径向圆弧单选滚轮、支持 `Top/Bottom/Left/Right` 四向弧线切换与边缘渐隐遮罩、`SPRING_LAYOUT (k=360, d=32, m=0.6)` 驱动选位回弹与自适应方括号宽度、`SPRING_GLIDE (k=700, d=50, m=0.5)` 在拖拽与滚轮期间驱动括号外张 6px 与 `scaleY(0.92)` 呼吸反馈、0.18s 指数平滑速度动量滑行与完整单选组键盘漫游；Google Fonts `Inter 300/400/500` 真加载；`1024×640 @1.25x`（`?static=1&side=right&value=golden-hour`）r1 盲测 `diff.mjs` 0.0000%，4/4 视口零溢出 0 报错。 |
| `qr-code` | [`beui-qr-code`](../demos/beui-qr-code/) | pass | 原生 Canvas 2D 单文件重写（MIT，© 2026 Saurabh Chauhan）：内嵌真实 ISO/IEC 18004 V2-M 25×25 矩阵编码中性链接 `https://northstar.example`，单一可逆时钟（`TURN_MS=90`、`EXIT_RATE=1.6`）驱动 Swarm 弧线拉伸、Ripple 径向波前、Scan 激光扫落与半分辨率 Smoke 烟雾凝结四态入退场，配弹簧胶囊切换条（`k=245, d=36, m=1.2`）与双层 `clip-path` 反色标签及随时打断折返开关；Google Fonts `Inter 400/500` 真加载；`640×400 @2x`（`?variant=ripple&clock=520&static=1`）r1 盲测 `diff.mjs` 0.0000%，4/4 视口零溢出 0 报错。 |
| `returns-calendar` | [`beui-returns-calendar`](../demos/beui-returns-calendar/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：LCG `seed=2021` 确定性 5 年 × 12 月与年复利汇总热力矩阵、单色相幅值着色与对角波 `SPRING_PRESS (500, 30, 0.6)` 入场、年格悬停整行左→右脉冲回放、双轨跨月/跨年复利区间锁定与非选区降透、`@container (min-width: 424px)` 窄屏数字自适应、二维方向键漫游及逐位滚动 `NumberTicker` 防裁切悬浮胶囊；Google Fonts `Inter 400/500` + `JetBrains Mono 400/500` 真加载；`640×400 @2x`（`?span=2-3,2-9&static=1`）r1 盲测 `diff.mjs` 1.9718%，4/4 视口零溢出 0 报错。 |
| `cylinder-carousel` | [`beui-cylinder-carousel`](../demos/beui-cylinder-carousel/) | pass | 原生单文件重写（MIT，© 2026 Saurabh Chauhan）：8 枚零 WebGL 纯 CSS+SVG 程序化纹理球体按 `1/(cosθ+k)` 柱面透视与抛物弧线无限循环投影，支持内凹谷形（Concave）与外凸拱形（Convex）弹簧形变切换及双层 `clip-path` 分段滑块、`GLIDE_SPRING (40, 20, 3)` 速度继承甩动惯性回弹、`clip-path: inset(0 round 24px)` 圆角裁切 GPU 合成层、点击居中与指针/滚轮/键盘漫游；Google Fonts `Inter 400/500` 真加载；`800×500 @1.6x`（`?variant=concave&index=0&static=1`）r1 盲测 `diff.mjs` 3.0182%，4/4 视口零溢出 0 报错。 |
<!-- /inventory -->

## 声明 / Notice

本仓库 `demos/beui-*` 下的 demo 改写自 beUI（`starc007/ui-components`），原作 © 2026 Saurabh Chauhan，以 MIT 许可证发布。改写内容（原生 HTML 实现、占位数据、自绘 SVG 纹章与提示词）随本仓库以 MIT 许可证发布；原作的版权声明与许可声明如下，复制或分发这些 demo 时请一并保留。本仓库与 beUI 没有隶属或背书关系。

The demos under `demos/beui-*` are adapted from beUI (`starc007/ui-components`), © 2026 Saurabh Chauhan, released under the MIT License. The adaptations (vanilla HTML rewrites, placeholder data, custom SVG emblems and prompts) are released under this repository's MIT License. Keep the original copyright and permission notice below when copying or redistributing them. This repository is not affiliated with or endorsed by beUI.

```text
MIT License

Copyright (c) 2026 Saurabh Chauhan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
