# beUI

开源的 React / Next.js / React Native 动效组件库（Framer Motion + Tailwind CSS）。本仓库精选其中 6 个高价值交互组件，改写为零依赖的原生单文件 HTML/CSS/JS demo，收在 `demos/beui-<slug>/`。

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
