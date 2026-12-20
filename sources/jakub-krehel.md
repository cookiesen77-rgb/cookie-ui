# Jakub Krehel

## 声明 / Notice

- 原作者与链接 / Author & link：Jakub Krehel，[skills](https://github.com/jakubkrehel/skills)（`better-typography`、`better-layout`、`better-colors`、`better-interface`、`interface-review`）、[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)
- 对方许可 / Upstream license：两个仓库均为 MIT。许可允许改写；本仓库没有复制其文件，仍在此署名。<br>Both repositories are MIT. The license permits adaptation; no files are copied here, and attribution is given anyway.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-20：`skills` 仓库的 `better-typography`（SKILL.md 与 4 份细则）、`better-layout`（SKILL.md 与 2 份细则）、`better-colors`（SKILL.md、`contrast.md`）、`better-interface` 与 `interface-review` 的 SKILL.md；`make-interfaces-feel-better` 的 SKILL.md 与 7 份细则。

## 取用

| 内容 | 落点 |
|---|---|
| 小于 18px 不用细字重；会折到 3 行的文字行高 ≥ 1.4；行高无单位、字距用 `em`；`balance` 不用于段落；长串 `overflow-wrap` | `principles.md` §3 |
| 不合成字重与斜体、`font-synthesis` 只关单项；有标准属性不用底层标签；字体平滑只在根上设 | `principles.md` §3 |
| 位数会变的数字叠一个隐藏的最宽样本占位；先比 `11:11` 与 `00:00` 确认字体支持等宽 | `principles.md` §3 |
| 色相差 < 15° 视为同色；修对比先动明度；暗色 Token 不是色阶倒序 | `principles.md` §4 |
| 控件要像控件；视觉顺序等于 DOM 顺序；横滑露出 16–32px 与写明数量的展开钮；`100vw` 与 `viewport-fit=cover` | `principles.md` §5、§7 |
| 评审改动时读 diff 删除侧找回归 | `principles.md` §10 |
| 同心圆角计入外框线宽、内边距大于约 24px 时不套公式 | `motion-and-polish.md` §7 |
| `text-box` 裁字体上下留白（双边值写法） | `motion-and-polish.md` §7 |
| `minmax(0, 1fr)`；装文字的盒子用 `min-height` | `motion-and-polish.md` §8 |
| 过渡属性与实际变化属性一致；切主题时临时禁用过渡；`@container` 与 `container-type` 塌陷 | `motion-and-polish.md` §1、§9、§10 |
| 强制颜色下阴影环失效要补真实边框 | `motion-and-polish.md` §6 |
| 按钮进行中文案叠在同一 grid 格锁宽 | `component-recipes.md` §2 |
| 复制成功后才换对勾、连点取消旧计时、权限被拒不报成功；装饰层 `pointer-events: none` | `micro-interactions.md` §5 |

## 没采用

- 按下缩放 `0.96` / 150ms：与 `motion-and-polish.md` §3 的按压参数冲突时以本仓库为准（本仓库是 `.97`，范围 `.95–.98`，已含 `.96`）。
- 阴影充当边框的三层阴影色值、图片 1px 内描边的固定黑白色值：属于视觉风格默认值，由项目层决定。
- 图标线宽按字重 1.5 / 2 / 2.5 的对照：与 `icon-design.md` §2 现有表方向一致但档位不同，本仓库保持原表。
- RTL 逻辑属性、`<bdi>`、镜像图标清单：本仓库正文暂未覆盖从右到左语言，待有项目需要时单独成节。
- 输入框用 `transform: scale()` 保持 16px 的做法：维护成本高，通用层保留「移动端输入字号 ≥ 16px」一条。
- APCA 阈值表：通用层底线仍以 WCAG 2 为准。
- `better-interface` 的升级触发清单、HIGH / MEDIUM / LOW 分级与 15 条上限：本仓库已有 P0–P3 分级（`principles.md` §10），不并行两套。
