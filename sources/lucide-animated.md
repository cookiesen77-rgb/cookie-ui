# lucide-animated

## 声明 / Notice

- 原作者与链接 / Author & link：[pqoqubbw/icons](https://github.com/pqoqubbw/icons)（站点 [lucide-animated.com](https://lucide-animated.com)），作者 pqoqubbw；图标图形来自 [Lucide](https://lucide.dev)。
- 对方许可 / Upstream license：lucide-animated 为 MIT（`LICENSE`，Copyright (c) 2024-2026 pqoqubbw）；图标路径属于 Lucide，ISC License（Copyright (c) Lucide Contributors 2022，部分来自 Feather，MIT）。<br>lucide-animated is MIT; the icon paths belong to Lucide under the ISC License.<br>本仓库没有复制 lucide-animated 的组件代码；`demos/lucide-animated-icons` 直接使用了 12 个 Lucide 图标的路径数据，并在该文件 `<head>` 注释里保留 Lucide 的版权与 ISC 许可声明。
- 本仓库只用自己的话提炼判据和数值，不含原文段落、图片、示例代码、提示词或付费内容。<br>This repository restates criteria and values in its own words. It contains no original passages, images, demo code, prompts or paid content.
- 文中出现的名称只用于溯源，方便核对出处。<br>Names are cited only so that each item can be traced back to its source.
- 权利人希望删除或修改相关内容，请在本仓库提 Issue，我们会删除。<br>If you hold rights to this material and want it removed or changed, open an issue in this repository and we will remove it.

读取：2026-12-26：站点首页图标网格（ego 浏览器读计算样式、几何与悬停后的内联样式），仓库 `icons/` 下 bell、settings、heart、arrow-right、check、search、copy、download、refresh-cw、sun、send、volume 的动效参数，`components/card.tsx` 的卡片样式与触屏播放逻辑，`app/globals.css` 的主题色。

## 取用

| 内容 | 落点 |
|---|---|
| 每个图标的动效对应它的含义：铃铛左右各摆 10°（500ms）、齿轮转 180°（弹簧 50/10）、心形 1→1.08→1 跳三下（450ms）、箭杆缩短再伸回同时箭头回收 3px（400ms）、对勾描边并从 0.5 倍放大（400ms）、放大镜抬起左探（1000ms）、两张纸合拢（弹簧 160/17）、下载箭头下沉 2px（弹簧 200/10）、刷新转 50°（弹簧 250/25）、太阳光芒每 100ms 依次亮起、纸飞机缩小飞远并描出尾迹、静音叉号换成依次淡入的声波 | `demos/lucide-animated-icons` |
| 网格卡片：高约 230px、圆角 20px（squircle 下 30px）、卡片缝 3px 露出页面底色；图标 40px、线宽 2，名称用 12px 等宽字、在图标下 36px | `demos/lucide-animated-icons` |
| 触屏没有悬停，改为点按播放、1.5 秒后自动回常态 | `demos/lucide-animated-icons` |

## 没采用

- 卡片上的复制代码 / 安装命令 / v0 按钮和搜索：是站点功能，与图标动效无关。
- 站点名称字体 Andale Mono（商业字体）：demo 用 JetBrains Mono 替代。
- 原作只认鼠标悬停，键盘聚焦不播放：demo 补上 `:focus-visible` 触发和减少动态下的颜色反馈。
