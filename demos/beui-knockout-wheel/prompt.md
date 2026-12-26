# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：beUI `Knockout Wheel`（MIT License，Copyright (c) 2026 Saurabh Chauhan）的 5 层 63 节点径向单败淘汰轮盘：极坐标对阵连线、冠军路径聚光与金杯光晕、单节点悬停/点击隔离、四向环形漫游键盘导航与移动端居中横滚。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外零外部 CDN、零外部图片 URL、零构建），实现一个 **5 层 63 节点径向淘汰赛对阵轮盘（Knockout Wheel）**。文件顶部保留 MIT 改写注释（署名 Copyright (c) 2026 Saurabh Chauhan）。

## 字体加载与门禁
- 通过 Google Fonts 显式加载标准 `Inter`（带 `preconnect` 与 `display=swap`）：
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`
- 字体栈统一 `'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif`（禁止声明带 `Variable` 后缀的字体名）。
- **成系列原创纹章素材**：严禁加载第三方旗帜/图片 URL；全部 32 支虚构战队使用成系列的超现实主义手绘掐丝珐琅圆形徽章图集（4 张 `4×2` 网格图集 WebP，共 32 枚带细黄铜边与饱和宝石釉底色的超现实微型图腾），在 SVG 节点圆内用 `<clipPath>` 与 `<image>` 精准定位裁切。

## 色彩与主题 Token（浅 / 深双主题）
跟随 `@media (prefers-color-scheme: dark)`，同时支持 URL 参数 `?theme=light` / `?theme=dark` 写入 `html[data-theme]` 强制切换：
- **浅色**：`--bg: oklch(99% 0 0)`、`--fg: oklch(15% 0 0)`、`--card: oklch(97% 0 0)`、`--muted-fg: oklch(50% 0 0)`、`--border: oklch(15% 0 0 / 0.09)`、`--border-strong: oklch(15% 0 0 / 0.16)`、`--warning: oklch(78% 0.18 75)`。
- **深色**：`--bg: #151515`、`--fg: oklch(96% 0 0)`、`--card: #1c1c1c`、`--muted-fg: oklch(62% 0 0)`、`--border: rgb(255 255 255 / 0.08)`、`--border-strong: rgb(255 255 255 / 0.14)`、`--warning: oklch(78% 0.18 75)`。

## 页面布局与窄屏适配
- 页面：`min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px 16px; background: var(--bg); color: var(--fg);`。
- 外层横滚容器 `.wheel-scroll`：`width: 100%; max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain;`（保证 `390px` 手机视口下文档 `scrollWidth === clientWidth` 零溢出，初始可自动把轮盘居中滚入视野）。
- 轮盘舞台 `.wheel-stage`：`position: relative; margin: 0 auto; width: 100%; min-width: 512px; max-width: 680px;`。

## 极坐标径向树几何（精确数值）
- SVG `viewBox="0 0 760 760"`，`SIZE = 760`、`CENTER = 380`。
- 几何常量：`OUTER_R = 318`、`HUB_R = 34`、`NODE_MIN = 14.2`、`NODE_STEP = 2.2`、`SIBLING_GAP = 0.9`、`HUB_ANGLE = 90`（度）。
- 共 5 轮（`layers = 5`），节点从中心 `depth = 0` 向外生长至 `depth = 5`（总计 `1 + 2 + 4 + 8 + 16 + 32 = 63` 节点）：
  - 环半径：`ringR(depth) = (depth / 5) * 318`（即 `0 / 63.6 / 127.2 / 190.8 / 254.4 / 318`）。
  - 节点圆半径：`depth === 0` 为 `34`，`depth >= 1` 为 `14.2 + (depth - 1) * 2.2`（即 `14.2 / 16.4 / 18.6 / 20.8 / 23.0`）。
  - 极坐标换算：`x = 380 + r * cos(deg * PI / 180)`，`y = 380 + r * sin(deg * PI / 180)`。
- 递归布点与连线（从决赛根节点 `depth = 0, angle = 90, wedge = 360` 开始）：
  - 兄弟夹角偏移：`offset = (wedge / 4) * (parent.depth === 0 ? 1 : 0.9)`，两子角度 `[angle - offset, angle + offset]`（使 `depth = 1` 两场半决赛水平落于 `0°` 与 `180°`，12 点与 6 点方向自然留出对阵中缝）。
  - `parent.depth === 0`：两条直连中心线 `M polar(r1, childAngle) L 380 380`。
  - `parent.depth >= 1`：取中间半径 `midR = (ringR(parent.depth) + ringR(depth)) / 2`，绘制圆弧连接两兄弟 `M polar(radius, a0) L polar(midR, a0) A midR midR 0 0 1 polar(midR, a1) L polar(radius, a1)`，再绘径向干线 `M polar(midR, angle) L polar(ringR(parent.depth), angle)`。连线样式：`fill: none; stroke: var(--border-strong); stroke-width: 1;`。
- **中心冠军光晕与奖杯**：
  - 底层暖金径向渐变圆：圆心 `(380, 380)`、半径 `197.16`（`318 * 0.62`），`0%` `var(--warning)` `opacity 0.14` → `45%` `0.04` → `100%` `0`。
  - 冠军奖杯位于中心圆正上方 `6px` 处（`translate(368, 316)`，`24×24` 实心路径 `fill: var(--warning)`：`M5 1h12v3h3a2 2 0 0 1 2 2c0 3.3-2.2 5.6-5.2 6A6 6 0 0 1 12 15a6 6 0 0 1-4.8-2.9C4.2 11.6 2 9.3 2 6a2 2 0 0 1 2-2h1V1Zm0 5H4c0 1.9 1.1 3.2 2.6 3.7A12 12 0 0 1 5 6Zm14 0h-1a12 12 0 0 1-1.6 3.7C17.9 9.2 19 7.9 19 6ZM9 16.5h6V19h2.5v2h-11v-2H9v-2.5Z`）。

## 32 支中性战队与完整 5 轮赛果（零真实国家/俱乐部名）
32 支虚构战队对应 32 枚手绘超现实掐丝珐琅圆形徽章（全部以圆形 `<clipPath>` 裁切，节点先铺不透明 `fill: var(--card)` 底圆遮挡底层连线，再绘珐琅徽章，最外层绘圆环描边）：
1. **Solaria**（冠军）：绯红珐琅底 + 振翅金色太阳之眼
2. **Kestrel**：象牙釉底 + 新月上栖息的朱红折纸隼
3. **Valen**：钴蓝珐琅底 + 驶过绯红罗盘玫瑰的白瓷帆船
4. **Meridian**：翠绿珐琅底 + 环抱红苹果的鎏金浑天仪
5. **Cinder**：象牙白釉底 + 系成蝴蝶结的燃红火柴
6. **Norden**：冰蓝珐琅底 + 折纸冰山后升起的金色太阳
7. **Corvus**：宝蓝珐琅底 + 衔着红宝石钥匙的黑乌鸦
8. **Aurelia**：森林绿釉底 + 嵌着土星环小行星的金切面钻石
9. **Vesper**：深海蓝釉底 + 停在珊瑚新月上的银白长尾蛾
10. **Caldera**：深绯红釉底 + 燃起金色火苗的翠绿海星
11. **Halcyon**：黑曜石釉底 + 停在猩红沙漏上的金色翠鸟
12. **Boreal**：松针绿釉底 + 绽放红珊瑚枝的雪白鹿角
13. **Talon**（亚军）：晴空蓝釉底 + 托着白云朵的鎏金鹰爪
14. **Oakhaven**：猎绿珐琅底 + 掀盖露出红灯塔的青铜橡果
15. **Zephyr**：炭黑珐琅底 + 吹出绯红丝带的复古黄铜圆号
16. **Sable**：酒红珐琅底 + 戴海军水手帽的白瓷猫头鹰
17. **Drifter**：皇室蓝釉底 + 条纹贝壳形白瓷热气球
18. **Mariner**：赤陶红釉底 + 缠绕珍珠链的钴蓝船锚
19. **Orchid**：藏红金釉底 + 停在绯红茶杯上的靛蓝凤蝶
20. **Summit**：孔雀绿釉底 + 喷吐金色星芒的雪顶火山
21. **Cobalt**：珍珠白釉底 + 悬在绯红浪涛上的翠绿晶体
22. **Ember**：猩红珐琅底 + 封存发光琥珀枫叶的白瓷提灯
23. **Fjord**：玫瑰红釉底 + 银松旁跃起的冰蓝鲸尾
24. **Grove**：鼠尾草绿底 + 裂开迸出红宝石星粒的金石榴
25. **Harbor**：暖象牙釉底 + 随浪浮沉的红白条纹陶浮标
26. **Indigo**：芥末金釉底 + 推着红宝石珠的翡翠圣甲虫
27. **Juniper**：梅子红釉底 + 环抱黄铜罗盘的白瓷人脸弯月
28. **Linden**：朱红珐琅底 + 十字排列的四把白瓷长匙
29. **Meadow**：陶粉釉底 + 围着翠绿四叶草的金马蹄铁
30. **Osprey**：深栗红釉底 + 俯冲向银鱼的白羽鱼鹰
31. **Quartz**：宝石蓝釉底 + 放射金光的明黄石英晶柱
32. **Rivulet**：珊瑚红釉底 + 蜿蜒白瓷丝带河与小金拱桥

完整 5 轮单败淘汰对阵与比分（每轮第 `k` 场由上一轮 `2k` 与 `2k+1` 胜者晋级）：
- **Round of 32（16 场）**：
  1. `w-r32-1` Solaria 3–0 Drifter（胜 home）
  2. `w-r32-2` Kestrel 2–1 Mariner（胜 home）
  3. `w-r32-3` Valen 2–0 Orchid（胜 home）
  4. `w-r32-4` Summit 2–3 Meridian（胜 away）
  5. `w-r32-5` Cinder 4–0 Cobalt（胜 home）
  6. `w-r32-6` Ember 0–2 Norden（胜 away）
  7. `w-r32-7` Corvus 1–0 Fjord（胜 home）
  8. `w-r32-8` Aurelia 3–1 Grove（胜 home）
  9. `w-r32-9` Vesper 2–1 Harbor（胜 home）
  10. `w-r32-10` Indigo 0–1 Caldera（胜 away）
  11. `w-r32-11` Halcyon 2–0 Juniper（胜 home）
  12. `w-r32-12` Linden 1–3 Boreal（胜 away）
  13. `w-r32-13` Talon 2–0 Meadow（胜 home）
  14. `w-r32-14` Osprey 0–1 Oakhaven（胜 away）
  15. `w-r32-15` Zephyr 4–2 Quartz（胜 home）
  16. `w-r32-16` Rivulet 1–2 Sable（胜 away）
- **Round of 16（8 场）**：
  - `w-r16-1` Solaria 2–0 Kestrel（home）；`w-r16-2` Valen 1–3 Meridian（away）；`w-r16-3` Cinder 2–1 Norden（home）；`w-r16-4` Corvus 0–1 Aurelia（away）；`w-r16-5` Vesper 3–1 Caldera（home）；`w-r16-6` Halcyon 1–2 Boreal（away）；`w-r16-7` Talon 2–0 Oakhaven（home）；`w-r16-8` Zephyr 1–1（4–2 pens）Sable（home）。
- **Quarter-finals（4 场）**：
  - `w-qf-1` Solaria 1–0 Meridian（home）；`w-qf-2` Cinder 2–3 Aurelia（away）；`w-qf-3` Vesper 2–1 Boreal（home）；`w-qf-4` Talon 3–1 Zephyr（home）。
- **Semi-finals（2 场）**：
  - `w-sf-1` Solaria 2–1 Aurelia（home）；`w-sf-2` Vesper 0–0（3–4 pens）Talon（away）。
- **Final（1 场）**：
  - `w-f-1` Solaria 2–1 Talon（home，Solaria 夺冠）。

## 聚光隔离、交互浮层与键盘漫游
- **热区覆盖层**：在 SVG 上方用百分比定位放置 63 枚圆形透明 `<button>`（`left: (x - r)/760 * 100%`、`top: (y - r)/760 * 100%`、`width/height: (2*r)/760 * 100%`、`border-radius: 50%`），`:focus-visible` 显示 `0 0 0 2px var(--bg), 0 0 0 4px var(--fg)` 高对比双环焦点。
- **聚光与暗化**：
  - 静止态（无悬停、无固定、无聚焦）：点亮**冠军夺冠路径**共 6 个节点（`w-f-1` → `w-sf-1` → `w-qf-1` → `w-r16-1` → `w-r32-1` → `w-r32-1-home`），点亮节点纹章 `opacity: 1` 且外环 `stroke: var(--fg); stroke-width: 2`；其余 57 节点纹章过渡暗化至 `opacity: 0.38`（`180ms ease`）、外环 `1px var(--border-strong)`。
  - 悬停、点击固定或键盘聚焦任意节点时：仅隔离点亮该单节点，其余 62 节点暗化至 `0.38`，并在节点正上方弹出胶囊浮层（靠近顶部边缘自动向下翻转、左右视口钳制防裁切）：`border-radius: 13px; border: 1px solid var(--border-strong); background: var(--bg); color: var(--fg); padding: 4px 12px; font-size: 12px; font-weight: 500; box-shadow: 0 8px 24px -8px rgb(0 0 0 / 0.16);`。
  - 浮层文案：赛果节点为 `{Round} · {Home} v {Away} · {scoreH}–{scoreA}`（点球追加 `({penH}–{penA} pens)`），最外圈球队节点为队名（如 `Solaria`）。点空白处或按 `Escape` 解除固定回到冠军路径。
- **四向环形漫游键盘**：单 Tab 停靠点（默认 `w-f-1`）；`ArrowUp` 向中心父节点移动，`ArrowDown` 向外圈首个子节点移动，`ArrowLeft` / `ArrowRight` 按极角顺序在同层环内循环切换。
- **逐层入场、无障碍与 URL 参数**：
  - 默认挂载按 `depth * 60ms` 由内向外错峰缩放淡入（`scale(0.6) opacity(0) → scale(1) opacity(1)` `360ms cubic-bezier(0.16, 1, 0.3, 1)`，连线 `300ms` 淡入）；`?settled` 或 `@media (prefers-reduced-motion: reduce)` 下跳过入场动画并取消过渡。
  - 页面内附 `.sr-only` 结构化赛果列表（按决赛到 32 强倒序每轮一个 `<ul aria-label>`）。
  - 支持 URL 参数：`?theme=light|dark`、`?settled`、`?pin=<nodeId>`（如 `?settled&pin=w-sf-2`）。
