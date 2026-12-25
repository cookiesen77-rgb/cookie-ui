# micron

## 声明 / Notice

- 原作者与链接 / Author & link：[webkul/micron](https://github.com/webkul/micron)（[webkul.github.io/micron](https://webkul.github.io/micron/)），作者 Webkul Software。
- 对方许可 / Upstream license：MIT。<br>The upstream repository is MIT. No files are copied here.<br>本仓库没有复制其文件，只复刻技法、代码自写并署名。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的名称只用于溯源，方便核对出处。<br>Names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-26，在浏览器里打开原站读取演示方块的计算样式，并读取站点加载的 `webkul-micron@1.1.4` 发布包的样式表与脚本。

## 取用

| 内容 | 落点 |
|---|---|
| 12 段一次性关键帧的幅度（位移 2–7px、旋转 3–15°、斜切 4–10°、缩放 .1–1.7）、默认时长 .45s、四档缓动曲线、swing 以顶边为轴；演示方块的渐变与双层阴影 | `demos/micron-attribute-motion/` |

## 没采用

- 原库的状态清理方式：点击时克隆整个节点替换原节点来重置动画，会丢掉节点上的事件监听和焦点；demo 改成摘属性 + 强制回流，`animationend` 再摘一次。
- 原库的链式 JS 接口与 `data-micron-bind` / `data-micron-id` 命名：demo 用 `data-micron-play` / `data-micron-for` 表达同一件事。
- 规则层：按压与一次性反馈的时长判据已在 `motion-and-polish.md` §2，不重复落条。
