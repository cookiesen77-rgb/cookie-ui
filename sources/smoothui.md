# SmoothUI

开源的 React 动效组件库（Motion + Tailwind CSS，可经 shadcn CLI 安装），约 280 个组件覆盖文字动效、图片画廊、表单、导航、AI 界面和 WebGL 背景。本仓库从中挑技法和已有 demo 不重复、一个技法讲得清的组件，改写为零依赖的原生单文件 demo，收在 `demos/smoothui-<slug>/`。

## 链接与许可

- 站点：https://smoothui.dev/
- 源码：https://github.com/educlopez/smoothui
- 读取：2026-12-26，上游 `main` 分支公开组件源码与站点在线预览（`/preview/<slug>?embed=1`）。
- 许可证：MIT，版权行 `Copyright (c) 2024 Eduardo Calvo`。每个 demo 的 `index.html` 顶部注释注明出处，许可全文见本文件末尾。
- 站点字体 Allo 是基于 Inter 的 OFL 字体（自托管），demo 一律用 Google Fonts 的 Inter 代替。

## 与上游的差异

- **技术栈**：上游是 React + Motion（`layout` 动画、`AnimatePresence popLayout`、时长型弹簧）；这里改写为原生 HTML / CSS / JS：布局动画用 FLIP + WAAPI，时长型弹簧按 Motion 的求解方式换算成阻尼比与角频率，可拖拽的弹簧用 `requestAnimationFrame` 积分。
- **数值**：尺寸、颜色、字号与时长在 ego-browser 里对在线预览逐元素实测（`getComputedStyle` + 逐帧采样），不是从截图估。
- **规范补齐**：展示缩放（`--k`，让组件在 640×400 截图里撑满）、`?theme=`、确定性截图参数、`prefers-reduced-motion` 降级。

## 挑选

浏览了全部组件分类，按「技法和 `demos/INDEX.md` 已有 demo 不重复、动效有辨识度、一个技法讲得清」筛。候选与取舍：

| 上游组件 | 结论 | 原因 |
|---|---|---|
| `text-morph` | 收录 | 字素键差分 + 共享字形 FLIP，库里还没有「同一串字形保留身份滑位」的 demo（已有的都是逐字淡入或里程表滚轮） |
| `stretch-stepper` | 收录 | 按住方向键时整条胶囊从对侧端点拉长、读数球跟过去；已有步进器都是数字滚动或圆环，没有这种形体拉伸 |
| `linked-columns` | 未收 | 列宽联动 + 档位吸附，有意思但依赖照片内容位，主体是布局不是动效 |
| `undo-row` | 未收 | 行就地变撤销态再收高，和已有 `openui-swipe-check-list`、`cue-tech-stacking-toasts` 的撤销收高技法重叠 |
| `corner-tabs`、`width-switch`、`contour-nav` | 未收 | 和已有 `bencho-bending-nav`、`cue-kit-tabs-pill` 的导轨 / 胶囊跟随技法相近 |
| `liquid-grip`、`gooey-filter`、`dock` | 未收 | 已有 `bencho-resize-grip`、`bencho-gooey-filter-bar`、`bencho-dock` |

## 收录清单

| 上游 slug | demo 目录 | one-shot | 实测与改写摘要 |
|---|---|---|---|
| `text-morph` | [`smoothui-text-morph`](../demos/smoothui-text-morph/) | pass | 卡片 `padding 12px 16px`、`gap 12px`、圆角 16、描边 `#e1e1e1`；大字 600 30/36、字距 −0.75px；逐帧采样：退场 150ms ease-out（`translateY −6px`、`scale .95`），入场与位移是 250ms / bounce 0.1 弹簧（换算阻尼比 0.9），错峰 16ms 封顶 260ms，自动播放步长 780ms；`640×400 @2x`（`?from=Building&to=Deploying&t=70`）盲测差异 0.75%。 |
| `stretch-stepper` | [`smoothui-stretch-stepper`](../demos/smoothui-stretch-stepper/) | pass | 胶囊 152×56、`padding 6px`，底板 `#222`、读数球 40×40 `#3d3d3d`、600 18/28 `tabular-nums`；按住时底板 `scaleX(1.13)`（锚点在对侧端）、读数球位移 42px，340ms 后每 94ms 连发（实测按住 1050ms 到 8），200ms 无回弹弹簧；松手回弹时保留锚点，不照搬上游的锚点瞬切；`640×400 @2x`（`?value=7&hold=plus`）盲测差异 0.04%。 |

## 声明 / Notice

本仓库 `demos/smoothui-*` 下的 demo 复刻自 SmoothUI（`educlopez/smoothui`）的技法，原作 © 2024 Eduardo Calvo，以 MIT 许可证发布。demo 代码为自写的原生 HTML 实现，随本仓库以 MIT 许可证发布；原作的版权声明与许可声明如下，复制或分发这些 demo 时请一并保留。本仓库与 SmoothUI 没有隶属或背书关系。

The demos under `demos/smoothui-*` recreate techniques from SmoothUI (`educlopez/smoothui`), © 2024 Eduardo Calvo, released under the MIT License. The demo code is an independent vanilla HTML implementation released under this repository's MIT License. Keep the original copyright and permission notice below when copying or redistributing them. This repository is not affiliated with or endorsed by SmoothUI.

```text
MIT License

Copyright (c) 2024 Eduardo Calvo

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
