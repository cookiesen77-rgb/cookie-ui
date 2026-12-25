# interior.dev

## 声明 / Notice

- 原作者与链接 / Author & link：[ddoemonn/interior](https://github.com/ddoemonn/interior)（[interior.dev](https://interior.dev)），版权归作者 ozzy 所有。
- 对方许可 / Upstream license：MIT。<br>The upstream repository is MIT. No files are copied here.<br>本仓库没有复制其文件，仅用自己的话提炼判据与数值并署名。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的组件名只用于溯源，方便核对出处。<br>Component names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-25：`README.md`、`LICENSE`，`components/interior/` 下的 `copy-button.tsx`、`long-press.tsx`、`loading-button.tsx`，以及组件目录清单。README 提到的 `DESIGN.md` 在仓库根目录不存在（404），未读到。

## 取用

| 内容 | 落点 |
|---|---|
| 长按：按住约 550ms 触发，分段进度；位移超过约 8px、松手、窗口失焦（`blur`）、页面隐藏（`visibilitychange`）即取消；触发后终态至少停留约 260ms 再复位 | `motion-and-polish.md` §5「长按」 |

## 没采用

- 复制按钮兜底复位 `2000ms`、异步按钮成功态停留 `1400ms`：与 `micro-interactions.md` §5「复制」的既有判据方向一致，具体时长不进通用层（项目层可调）。
- 弹簧 `visualDuration 0.3, bounce 0`、交叉淡入 `0.15s linear`、描边绘制 `0.26s`：落点数值已在 `motion-and-polish.md` §2 现有表覆盖，不重复定义。
- README 的原则性表述（「点完那半秒」「每个状态提前占位」「手势知道所有被放弃的方式」「键盘是第二套完整实现」）：是 `principles.md` §1/§5/§7 与 `micro-interactions.md` §4、`motion-and-polish.md` §5–§6 的既有判据，不重复落条。
- 免费 MCP 与付费 Pro 版：不引入工具链，不下载付费内容。
