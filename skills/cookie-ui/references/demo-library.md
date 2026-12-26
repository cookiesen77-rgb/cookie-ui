# Demo 库

Demo 是验证过的单文件 HTML：一个技法、一份能复现它的 prompt、两张截图。做界面时先找 demo，命中就从它起步，比从零写稳定。

## 目录

1. 在哪
2. 怎么用
3. 目录结构与字段
4. 入库标准
5. 入库流程
6. 用到成熟产品里

## 1. 在哪

- 仓库根的 `demos/`。软链安装时，从本 skill 目录出发是 `../../demos/`。
- `demos/INDEX.md`：给 agent 查的表（名称、说明、标签、技法、出处）。
- `demos/index.json`：同一份数据，给脚本用。
- `demos/index.html`：静态画廊，给人浏览。
- 三份都由 `node scripts/build-index.mjs` 从各 demo 的 `demo.json` 生成，不手改。

找不到 `demos/` 时（比如 skill 被复制安装），跳过这一步，不要猜 demo 内容。

## 2. 怎么用

1. 先看 `INDEX.md` 顶部「按界面找」，按要做的界面缩到一组；再用组件名、感觉词、技法去「标签」「技法」两列匹配（技法用 `vocabulary.md` 的术语）。`motion`、`spring` 和来源名几乎每条都有，不用来筛选。
2. 命中后读该目录的 `prompt.md`（它说明了这个 demo 的全部意图和数值）和 `index.html`。
3. 把 demo 的结构和数值搬进项目，颜色、圆角、曲线换成项目层 Token；不整段复制 demo 的样式表。
4. 交付说明里写「起步 demo：`<slug>`」，偏离 demo 的地方写原因。

给已经上线的界面找改进时，先走第 6 节，不从 demo 起步。

没命中：按 SKILL.md 的「新设计」流程出 2～3 个方案；方案选定、做完验证后，值得复用的技法按第 5 节入库。

## 3. 目录结构与字段

```
demos/<slug>/
  index.html    单文件真源：除 Google Fonts 外零依赖、零构建，双击能打开；深浅主题、减少动态降级都要有
  prompt.md     能让一个新 agent 从零做出同样效果的完整描述（意图、结构、字体与间距数值、交互、边界）
  demo.json     元数据，见下表
  preview.png   index.html 的截图，1280×800，展示技法的关键状态
  oneshot.png   新 agent 只读 prompt.md 做出来的截图，同视口、同参数
  assets/       可选：自己用 AI 生成的原创图（规则见第 4 节「素材」），index.html 用相对路径 assets/<名>.webp 引用
```

| 字段 | 说明 |
|---|---|
| `slug` | 等于目录名，kebab-case |
| `title` / `summary` | `{ "zh": "…", "en": "…" }` 中英双语 |
| `tags` | kebab-case 标签：组件（`popover`、`table`）、场景（`dashboard`、`ai-chat`）、动效（`motion`） |
| `techniques` | `vocabulary.md` 里的术语，如「原点缩放 Origin-aware motion」 |
| `source` | 技法复刻写 `{ "name": "…", "url": "https://…" }`；原创写 `null` |
| `oneshot` | `{ "date": "YYYY-MM-DD", "agent": "<模型或工具名>", "result": "pass" / "partial" / "fail", "notes": "差异说明" }`；还没跑时写 `"pending"`，此时可以先不放 `oneshot.png`，补跑后改成对象 |
| `added` | 入库日期 `YYYY-MM-DD` |
| `capture` | 截 `preview.png` 的方式，两个字段都可选：`query` 是 URL 参数（如 `"?settled"`）；`viewport` 是 16:10 视口（默认 `[1280, 800]`，单个组件写 `[640, 400]` 让它撑满画面）。都用默认就不写 |
| `assets` | 有 `assets/` 目录时必填，没有时不写：`{ "origin": "ai-generated", "tool": "<生成工具与模型>" }`，如 `"Google Flow (Nano Banana 3)"` |

`demos/_template/` 是最小示例；以 `_` 开头的目录不进索引。

## 4. 入库标准

只收「技法复刻」和原创，不收搬运；而且只收精品，下面六条全过才入库，做不到就不收：

1. **一个技法**：能用一句话说出技法，且这句话不是组件名（「卡片轮播」不算，「松手按速度停到最近一张」算）。
2. **动起来才成立**：静态截图就能说完的（表单、表格、设置页、仪表盘、聊天侧栏、整块后台界面）不收。
3. **不用假业务数据**：不做金额面板、KPI 图表、后台列表；数字只在技法本身需要时出现。占位的人名、公司名每个 demo 自己起，不复用库里已有的。
4. **主体撑住画面**：`preview.png` 里主体占画面宽或高的 60% 以上。
5. **题材不重复**：库里已有同题材（光球、玻璃、液态、Toast 堆叠、胶囊标签……）的，新做的要明显更好，否则不收。
6. **简介说人话**：`summary` 中文 ≤ 80 字，只写看到什么、能怎么玩；尺寸、曲线、时长写进 `prompt.md`。


- **代码自写**：不复制原站的 HTML、CSS、JS；看懂技法后自己实现。除 Google Fonts `<link>` 外零外部依赖（不引第三方 JS/CSS CDN、外链图片或图标）。
- **素材**：不用原站的图片、字体文件、图标。内容位（书封、卡面、照片位、画廊格）放成系列的 AI 生成原创图，不拿纯色块、渐变、emoji 冒充照片和封面；图标、几何图形这类纯界面内容可以自绘 SVG：
  - 放 `demos/<slug>/assets/`，只收 `.webp`，长边 ≤ 1600px，单张 ≤ 200KB，每个 demo ≤ 12 张；每张都要被 `index.html` 引用，`<img>` 写 `alt`。
  - `demo.json` 写 `assets` 注明是 AI 生成及所用工具；不拿原站的图做参考图或图生图。
  - 同一个 demo 的图是一个系列：同一种画法、同一色调家族；`prompt.md` 写清内容位放什么风格的图，不贴图片路径。
  - 以上由 `scripts/check.mjs` 拦截。
  - 要把图画进 canvas / WebGL 读像素（折射、抖动、取色）时，非 `file:` 下用 `crossOrigin = 'anonymous'` 加载：展示站会把 demo 放进不同源的 sandbox iframe，不带它画布会被污染；`file:` 下没有 CORS，改用页面内的 data URI 小图。
- **文案改写**：不照抄原站文案和品牌名；改写保持与原件同语言、同长度级别，避免折行和字形变化导致排版对比失真。例外：MIT 等开放许可的来源为了逐像素对照可保留原文案，但品牌名、人名、邮箱、域名仍要替换。
- **注明出处**：`source` 写原作品链接；`prompt.md` 里写清借鉴的是哪个技法。
- **一个 demo 一个技法**：能拆就拆，方便检索和复用。
- **字体真加载**：`index.html` 的 CSS 中声明的具名字体（系统字体与泛型关键字除外），必须通过 `<head>` 里的 Google Fonts `<link>`（带 `preconnect`、`display=swap`，列出固定家族与实际用到的字重）或 `@font-face` 真实加载，并由 `scripts/check.mjs` 拦截；原件使用商业字体时选最接近的开源字体并在 `demo.json` 的 `oneshot.notes` 写明替代关系。`prompt.md` 同步写清字体家族、字重、字号、行高、字距与关键间距。
- **字体与间距测量容差**：在桌面 `1440` 宽与手机 `390` 宽下，用 `getComputedStyle` 和 `document.fonts` 逐元素对照原件关键状态：
  - 字号、字重、行高、字距、实际渲染字体：**0 误差**。
  - `padding`、`margin`、`gap`：**≤ 1px**。
  - 其余主要元素尺寸、圆角、边框宽：**≤ 2px**。
  - 动效时长：**≤ 10%**，缓动曲线一致。
  - 颜色（hex）、渐变色标、阴影、描边、透明度与原件对齐；同视口同状态对比原件与 demo，用 `-fuzz 8%` 像素差异图核验，剩余差异仅允许来自文案改写或占位图替代照片。
- **自身合规与完整达标线**：同时满足以下全部条件方可入库，做不到不入库：
  1. 桌面 `1440` 与手机 `390` 与原件关键状态并排对比满足上述尺寸、字体、间距、视觉与动效容差，且均无横向滚动（`scrollWidth <= clientWidth`）。
  2. 所有交互完整可用，键盘可操作且 `:focus-visible` 焦点可见，具备深浅主题与 `prefers-reduced-motion: reduce` 降级。
  3. 浏览器控制台 **0 报错**，已加载字体全部 `loaded`。
  4. `prompt.md` 通过无上下文新 agent 的 one-shot 验证且结构与数值一致。

## 5. 入库流程

1. 复制 `demos/_template/` 为 `demos/<slug>/`，改写 `index.html`、`prompt.md`、`demo.json`。
2. 截 `preview.png`：输出 `1280×800`。页面、多栏布局用 `1280×800` 视口按缩放 `1` 截；单个组件用 `640×400` 视口按缩放 `2` 截，让组件撑满画面。浅色系统主题，等字体 `document.fonts.ready` 和入场动效结束后截屏。仓库可在 `skill-check.json` 写 `"preview": [宽, 高]` 改输出尺寸（如整页模板 `[2560, 1600]`，即 `1280×800` 视口缩放 `2`），`scripts/check.mjs` 按它校验：

   ```bash
   # 组件：--window-size=640,400 --force-device-scale-factor=2
   chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1280,800 --virtual-time-budget=4000 \
     --screenshot="$PWD/demos/<slug>/preview.png" "file://$PWD/demos/<slug>/index.html<capture.query>"
   ```
   需要展示交互后的状态时，让 `index.html` 支持 URL 参数（如 `?open`、`?settled`、`?reveal=1`）直接进入该状态。参数和视口写进 `demo.json` 的 `capture`，以后改了 demo 按它原样重截。
3. **one-shot 验证**：开一个没有本次上下文的新 agent，只给它 `prompt.md`，让它产出单文件 HTML；用同一 `capture` 参数、同尺寸截图存 `oneshot.png`；对比两张图，把结果和差异写进 `oneshot`。`fail` 时先改 `prompt.md` 再重跑，`partial` 要在 `notes` 写清差在哪。
4. 跑 `node scripts/build-index.mjs` 更新三份索引，再跑 `node scripts/check.mjs`（含字体加载门禁）。
5. 一个 demo 一个提交：`feat(demos): 新增 <slug>`。

## 6. 用到成熟产品里

产品已经有实现时，demo 是技法来源，不是替换件。逐条过下面的判断，任何一步答「否」就写「不用」和理由：

1. **先读现状**：打开对应组件的代码，写下它已经有的状态、键盘、空态、减少动态处理和性能做法。没读代码不下「缺少」的结论。
2. **差的是体验还是外观**：用一句话写出用户现在在哪一步吃亏（丢了撤销、看不出改了哪一张、拖不准）。写不出具体的一步，只是「更好看」，不用。
3. **有没有实测基准**：项目层规定某个界面以参考站实测为准时，不用 demo 替换；demo 只补基准没有的部分。
4. **只取技法**：写清「学什么」和「不学什么」。学时序、联动、键盘、可中断方式；颜色、圆角、字号、阴影、图标沿用产品的 Token 和原语。
5. **和气质冲突吗**：对照项目层的动效与表面规则。回弹、粒子、折射、3D、持续重绘的效果默认不进工作区。
6. **代价写出来**：动了哪些属性、空闲时有没有动画或计时器在跑、多了多少渲染、改哪些文件、会让哪些测试失败。比现状更费的要有对应的体验收益。
7. **排序再动手**：按「用户感受提升 ÷ 工作量」排，一次不超过 8 条；做成现状与改后并排、都能操作的稿子，由负责人逐条选要或不要，选定才改产品代码。

结论（用什么、不用什么、为什么）记在项目层的对照表里，下次先查表，不重新筛一遍全库。
