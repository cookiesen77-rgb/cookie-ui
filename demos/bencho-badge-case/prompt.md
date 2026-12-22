# Prompt · 3D 金属铰链徽章盒（Badge Case）

> 技法参考 Bencho Finds「The Badge Case」（原设计 aron，https://bencho.dev/finds/designbyaron-badge-case）：只借鉴「3D 拉丝铝盖与深灰金属盒身、双前置卡扣错峰翻折解锁、102° 铰链翻盖、深炭灰海绵内衬 2×4 异形凹槽、八枚金属镶边多面体宝石徽章空中悬浮落槽与点击 4 芒星抛光闪烁」的立体结构与动效时序；全部标题、贴纸与徽章命名原创，代码自写，MIT。

做一个交互式 3D 金属收藏徽章盒（`Vault 08 · Emblem Case`）：合盖时呈现微俯视拉丝银金属外壳（带四角螺丝孔、双前置卡扣与 5 枚原创白边矢量贴纸）；点击盒盖或卡扣时，左右金属卡扣错峰 `100ms` 向前下翻折解锁，铰链盒盖随即以弹簧弹开至 `102°`，露出深炭灰 EVA 保护海绵与 2×4 共 8 枚专属异形深凹槽。点击空槽时，对应的金属镶边多面体宝石徽章从空中悬浮态伴随偏移投射影弹落入槽，右上角 `00 of 8` 计数器竖向滚替递增；点击已入槽徽章可触发斜向金属流光与白色 4 芒星高光抛光。

## 公共约定
- 单文件 HTML，零外部依赖，仅从 Google Fonts 加载 `Inter:wght@400;500;600;700`（带 `preconnect` 与 `display=swap`）；`-webkit-font-smoothing: antialiased`。
- 浅色舞台 `#f3f3f4`、深色舞台 `#111113`（`@media (prefers-color-scheme: dark)`），CSS 变量统一采用 `--bg`、`--surface`、`--fg`、`--fg-rgb`、`--muted`、`--accent` 等语义命名；顶角 HUD、计数器与底栏按钮对比度均 ≥ 4.5:1。
- 固定步长（`dt = 1/240`）二阶弹簧 `a = k·(to − x) − c·v` 驱动双卡扣翻折（`k = 290, c = 24`）、盒盖开合（`k = 190, c = 22`）、视角倾角/抬升（`k = 165, c = 22`）及徽章落槽（`k = 340, c = 25`）；所有卡扣、盒盖、8 枚槽位与底栏按钮均为原生 `<button type="button">`，配 `2px solid var(--focus)` 的 `:focus-visible` 焦点环、快捷键（`O` 开合、`1`–`8` 放入/抛光、`F` 全部装满、`C` 清空）与 `aria-live="polite"`；`@media (prefers-reduced-motion: reduce)` 下移除弹性过冲；窄屏 `390×844` 等比缩入可视区零横向溢出。

## 结构、尺寸与原创内容
- **舞台与双角 HUD**：
  - `.stage`：`min-height: 100svh; position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 58px 16px 64px; background: var(--bg); overflow: hidden;`
  - 顶栏 `.hud-top`（`position: absolute; top: 20px; left: 24px; right: 24px; display: flex; justify-content: space-between; align-items: flex-start;`）：
    - 左上：主标 `Vault 08 · Emblem Case`（`13.5px/18px` 600 `--fg`）与副标 `Eight milestones, eight facets`（`12.5px/17px` 400 `--muted`，`margin-top: 2px`）。
    - 右上：两位数补零竖向滚轮计数（`00`–`08`，`13.5px` 600 `--fg` `tabular-nums`）+ `of 8`（`13.5px` 400 `--muted`）。
  - 底部胶囊栏 `.controls`（`position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%); padding: 4px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--ctrl-shadow); display: inline-flex; gap: 4px;`）：3 颗 `height: 28px; padding: 0 12px; font: 500 12px/28px Inter;` 胶囊按钮——`Close case` / `Open case`、`Fill all`、`Empty`。
- **3D 金属徽章盒（纯 CSS 3D `preserve-3d` + SVG）**：
  - 缩放框架 `.case-scale-frame`：`width: 500px; height: 360px; transform: scale(var(--case-scale));`，`--case-scale: min(0.90, calc((100vw - 32px) / 524px), calc((100svh - 122px) / 485px))`。
  - `.case-viewport`：`width: 496px; height: 276px; perspective: 1350px; perspective-origin: 50% 42%;`；内部 `.case-assembly`（`496×276px`，`transform-style: preserve-3d`）：
    - 开盖态整体变换：`translateY(96px) rotateX(46deg)`；合盖态：`translateY(38px) rotateX(56deg)`。
    - 右侧伴随随开合角展开的建筑感斜梯形桌面投影。
  - **底座**：宽 `496px`、深 `276px`、高 `42px–54px` 深碳灰阳极氧化四壁，前壁 `28%` / `72%` 处设两处锁槽与宽 `30px` 拉丝金属双卡扣（闭合 `rotateX(0deg)`，解锁翻折至 `rotateX(-106deg)`）；顶面宽 `16px` 拉丝银斜边环绕深炭灰 EVA 海绵托盘。
  - **铰链盒盖**：`496×276px`，沿后缘铰链旋转 `0deg`（闭）↔ `102deg`（开）；外顶面为拉丝银铝板配四角内凹螺丝与 5 枚白边矢量贴纸（`forma` 几何粗字、`Mint` 亮绿胶囊、珊瑚等轴方块笑脸、薰衣草菱形笑脸、黑双斜柱）；内衬面为亮银倒角边框配深炭灰平整护垫海绵。
- **2×4 异形深凹槽与 8 枚多面体宝石徽章**（`grid-template-columns: repeat(4, 1fr); gap: 16px 20px; padding: 20px 24px;`）：
  - 每个槽位含深色异形内凹海绵剪影 SVG（上左深壁 + 底部微亮边）、空中落槽偏移柔影层，以及金属香槟银镶边 + 4–6 块多明度折射切面的宝石 SVG（含 4 芒星高光点）：
    1. `Ember`（盾形六边形 · 珊瑚焰红 `#ff896c / #f46046 / #cf4128`）
    2. `Dusk`（宽菱形 · 暮光紫晶 `#b295ff / #8a63f6 / #643fd1`）
    3. `Tide`（横向尖六边形 · 深海钴蓝 `#7fa8ff / #4b7cf7 / #2e59cf`）
    4. `Grove`（竖向切角八边柱 · 翠林碧绿 `#7ee86f / #48c942 / #289c25`）
    5. `Glacier`（宽盾形 · 冰川晴青 `#6cd8f7 / #30b7e0 / #188bb5`）
    6. `Spire`（瘦长菱针形 · 绯红尖晶 `#ff8090 / #ef4c60 / #c4293f`）
    7. `Solstice`（规则平顶六边形 · 旭日琥珀 `#ffdc7a / #f5bc44 / #d19118`）
    8. `Atoll`（圆顶水滴盾形 · 环礁薄荷 `#6deed4 / #29d4a2 / #12a279`）

## 双主题精确配色
- **浅色主题**：`--bg: #f3f3f4`；`--surface: #ffffff`；`--border: rgba(20, 22, 28, 0.08)`；`--fg: #16171c`；`--fg-rgb: 22, 23, 28`；`--muted: #5c606b`；拉丝金属 `--case-metal-hi: #e4e7ed` / `--case-metal-mid: #c2c7d1` / `--case-metal-lo: #9399a6`；盒身 `--case-body: #3d4049` / `#2c2f37`；海绵 `--foam: #3d3e46`、凹槽 `--foam-well: #2b2c33`、深壁 `--foam-wall: #1f2026`；`--focus: #2231dd`。
- **深色主题（`prefers-color-scheme: dark`）**：`--bg: #111113`；`--surface: #1b1c22`；`--border: rgba(255, 255, 255, 0.10)`；`--fg: #f3f4f6`；`--fg-rgb: 243, 244, 246`；`--muted: #9a9faa`；拉丝金属 `#7c8290 / #5a5f6d / #3d414d`；盒身 `#252830 / #181a20`；海绵 `#20222a`、凹槽 `#14151b`、深壁 `#0c0d11`；`--focus: #8f98ff`。

## 截图与 URL 参数
- 封面截图使用视口 `960×600`（DPR 1.333 输出 `1280×800`）、`query: "?state=showcase"`：走真实 3D 渲染管线定格在展陈高光态——双金属卡扣向前翻折 `-106°`、盒盖全开 `102°`、`translateY(96px) rotateX(46deg)`；前 6 枚徽章（`Ember`–`Spire`）稳稳入槽且第 6 枚绯红 `Spire` 顶角绽放清晰白色 4 芒星高光；第 7 枚旭日琥珀六边形 `Solstice` 悬浮定格于对应深凹六边形槽位正上方（`translateY(-42px) scale(1.18)`，下方槽面投下深色偏移柔影）；第 8 枚 `Atoll` 保持空槽展现异形深灰海绵轮廓；右上显示 `06 of 8`，底部显示 `Close case / Fill all / Empty` 胶囊。
- 另支持 `?state=closed`（合盖锁扣与 5 枚原创贴纸、`00 of 8`）、`?state=open`（8 枚全满、`08 of 8`）与 `?state=empty`（开盖全空槽、`00 of 8`）。
