# Prompt · 勾选清单（Animated checklist）

> 技法参考 Bencho Block「Checklist」（https://bencho.dev/blocks/checklist）：只借鉴「一根弹簧同时驱动填充、对勾、删除线和文字淡出 + 卡片高度随行数补间」的结构与实测数值；任务文案自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一张待办卡片：3 行任务加一行「Add new item」，点一行打勾，可以在底部新增，最多 5 行。Google Fonts 加载 `Inter:wght@400`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。
- 卡片 `.list`：`width: 300px; padding: 3px 14px; border-radius: 20px; overflow: hidden`，底色浅色白 / 深色 `#1c1d20`，文字浅色 `#17181a` / 深色白。高度由脚本写死成 `行数 × 40 + 6`（行数含新增行），`transition: height 0.42s cubic-bezier(0.22, 1, 0.36, 1)`。
- 任务行：`<button role="checkbox" aria-checked>`，`272×40`、`display: flex; align-items: center; gap: 12px; border-radius: 10px`，无底色；悬停没有变化（原件如此）。`:focus-visible` 为 `box-shadow: 0 0 0 2px` 主文字色 40%。
- 方框：`18×18`、`border-radius: 5.76px`（0.32 × 边长）、`box-shadow: inset 0 0 0 1.5px` 主文字色 28%、`overflow: hidden`、grid 居中。里面：
  - 填充 `.fill`：`position: absolute; inset: 0`，同圆角，主文字色，`transform: scale(s)`（中心缩放，超过 1 被方框裁掉）。
  - 对勾 SVG：`12.24×12.24`（0.68 × 边长），`viewBox 0 0 24 24`，一条折线 `M6.2 12.6 10.2 16.5 17.8 7.8`，`pathLength="1"`、`stroke-dasharray="1"`，反色描边 `2.6px`、圆头圆角。
- 文字：`400 14px/16.8px Inter`、`letter-spacing: -0.14px`、不换行；删除线是文字里的绝对定位条：`left: 0; top: 7.73px; width: 100%; height: 1.5px; border-radius: 2px`，主文字色，`transform-origin: 0 50%`。
- 新增行：同样 40px 高、`gap: 12px`，`400 14px/21px Inter`；一个虚框（同方框，描边 16%）+ 文字按钮 `opacity: 0.34`，悬停 `0.62`（`transition: opacity 0.16s`）。

## 打勾动画
- 每行一个弹簧值 `s`（打勾目标 1、取消目标 0）：`a = 530·(目标 − s) − 20·v`，约 22% 过冲；固定 1/240s 步长积分，用 rAF 时间戳计时。**370ms 时直接落到终值**（原件如此，不等尾巴）。连点时从当前值和速度接着走、重新计时。
- 同一个 `s` 驱动四件事：
  - 填充 `scale(s)`（取消时会冲到约 −0.22，出现一个小小的翻转方块再回到 0，原件如此）；
  - 对勾 `stroke-dashoffset = 1 − clamp(s)`；
  - 删除线 `scaleX(clamp((s − 0.12) / 0.72))`，即 s 在 0.12–0.84 之间画满；
  - 文字 `opacity = 1 − 0.58·clamp(s)`，打勾后停在 0.42。
- 方框描边、文字颜色、行位置都不动。

## 新增
- 点「Add new item」：按钮原位换成输入框（无边框无底色、`placeholder="New item"`、`maxlength=40`、占位色浅色 `#b5b5b6`），自动聚焦。
- 回车且内容非空：在新增行前面插入一行（立即出现，卡片高度补间 +40px），输入框换回按钮并聚焦它；回车要 `preventDefault`，否则同一次回车会把刚换回来的按钮再点开。Esc 放弃；失焦也放弃。输入法组字中（`isComposing`）不响应。
- 满 5 行时隐藏新增行，高度停在 `5 × 40 + 6 = 206`。

## 降级
- `prefers-reduced-motion: reduce`：打勾直接到终值，卡片高度和按钮透明度不做过渡。

## 截图参数
- `?done=0,2`：这些行直接打勾到位。
- `&mid=1&t=ms`：再把第 1 行打勾，用同一根弹簧推进 `ms` 毫秒（缺省 120）；`t=62` 时填充约 0.6、删除线过半、文字正在变淡。
