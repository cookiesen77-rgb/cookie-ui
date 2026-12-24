# oiloil：oil-ux

## 声明 / Notice

- 原作者与链接 / Author & link：oil-oil，[oil-ux](https://ui.oiloil.org/ux/)（skill 源码 https://github.com/oil-oil/oil-ui/tree/main/skills/oil-ux ，v0.37.0）
- 对方许可 / Upstream license：MIT（Copyright (c) 2026 oil-oil）。许可允许改写；本仓库没有复制其文件，仍在此署名。付费版 Oil UI Pro 未读取。<br>MIT (Copyright (c) 2026 oil-oil). The license permits adaptation; no files are copied here, and attribution is given anyway. The paid Oil UI Pro was not read.
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的条目编号和标题只用于溯源，方便核对出处。<br>Entry numbers and titles are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-18。页面四个对照示例（吸顶表头与操作栏、可逆操作直接执行 + 撤销、选项旁写区别并标推荐、只说真实发生的结果）和 skill 正文全文。
2026-12-24 续读 `skills/oil-motion-effect/references/` 的 `feel.md` 全文和 `principles.md`、`check.md` 的目录。

## 取用

| 内容 | 落点 |
|---|---|
| 「什么算办成」：先写终点那一幕，步骤不越过它 | `ux-flow.md` §1 |
| 走原路：记预期 / 实际 / 损失；独立走查的隔离要求；静态分析与待验证标注 | `ux-flow.md` §2 |
| 只留必要的决定；选项旁写区别和代价并标推荐 | `ux-flow.md` §3、`component-recipes.md` §13 选择类控件 |
| 内容多时滚动留住表头、选中数和批量操作 | `ux-flow.md` §4 |
| 确认放在后果之前；「已收到」与「已完成」；成功提示只说有证据的结果 | `ux-flow.md` §5、`principles.md` §9 |
| 中断后继续：保住输入、标出别人改了什么、撤销时长按发现错误的时间定 | `ux-flow.md` §6 |
| 三种交付（方案 / 走查 / 核对）的格式 | `ux-flow.md` §7 |
| 零初速弹簧前 2–3 帧近乎静止（16ms 只走约 2–5%），常规交互改用指数减速曲线 | `motion-and-polish.md` §5 |

## 没采用

- 与 Oil UI 实现 skill 的交接约定（本仓库自己负责实现）。
- `oil-motion-effect` 其余部分：`patterns-*.md`、`kit.md`、`scripts/` 与 `assets/`（未读，留在 inbox 按需续读）；`feel.md` 里其余曲线 / 时长表与本仓库 `motion-and-polish.md` §2–§3 已有取值重复，不重复登记。
