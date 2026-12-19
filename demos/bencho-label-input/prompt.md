# Prompt · 缺口浮动标签（Notched label input）

> 技法参考 Bencho Block「Label input」（https://bencho.dev/blocks/label-input）：只借鉴「标签浮上描边 + 顶线开缺口 + 逐字小跳」的结构与实测数值，代码自写，MIT。

做一个单文件 HTML，页面正中一个邮箱输入框，标签写 `Email`。Google Fonts 加载 `Inter:wght@400`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` 用 grid 居中。
- 外层 `.field`：`width: 280px; padding-top: 12px`（上方 12px 留给浮起的标签），整体 `280×64`。
- `.box`：`position: relative; height: 52px; cursor: text`。里面叠三层：
  1. 描边 SVG：`280×52`，`viewBox="0 0 280 52"`，绝对铺满、`pointer-events: none`、`overflow: visible`。
  2. `<label for>`：绝对定位 `left: 24px; top: 26px; height: 16px`，`font: 400 16px/16px Inter`、`letter-spacing: -0.16px`，`transform-origin: 0 8px`，静止时 `translate: 0 -8px`（垂直居中），文字逐字拆成 `inline-block` 的 span。
  3. `<input type="email" autocomplete="off">`：绝对铺满，`padding: 0 24px`，`font: 400 16px/24px Inter`、`letter-spacing: -0.16px`，透明底、无边框、`border-radius: 20px`、`outline: none`。
- 颜色：文字 / 聚焦描边 浅色 `#17181a`、深色 `#f4f4f5`；静止标签 浅色 `#6f6e68`、深色 `#9a9993`；静止描边 浅色 `#b5b5b6`、深色 `#4a4b50`。

## 描边与缺口
- 描边整体内缩 0.75（线宽加粗到 1.5 也不被裁），圆角半径 `19.25`。缺口按标签真实宽度算：`w = label.offsetWidth`，缺口中心 `c = 24 + w·0.78/2`，半宽 `w·0.78/2 + 5.15`，左右端 `l = c − 半宽`、`r = c + 半宽`（`Email` 约 18.8 / 60.0）。字体加载完重算一次。
- 4 条 path，全部 `fill: none`：
  - 右段：`M r,0.75 H260 A19.25,19.25 0 0 1 279.25,20 V32 A19.25,19.25 0 0 1 260,51.25 H140`
  - 左段：`M l,0.75 H20 A19.25,19.25 0 0 0 0.75,20 V32 A19.25,19.25 0 0 0 20,51.25 H140`
  - 两段缺口线：`M c,0.75 H l` 与 `M c,0.75 H r`，都带 `pathLength="1"`、`stroke-dasharray: 1 2`；`stroke-dashoffset: 0` 时画满（顶线完整），`-1` 时全空（缺口打开）。缺口开合**不做过渡**，瞬间切换。
- 所有 path：`stroke-width: 1px`，`transition: stroke 220ms ease, stroke-width 220ms ease`；聚焦时描边变文字色、`1.5px`。

## 状态
- `data-active`（输入框聚焦）与 `data-float`（聚焦或有内容）两个属性挂在 `.field` 上，`focus / blur / input` 时同步。
- 浮起（`data-float`）：标签 `translate: 0 -34px; scale: 0.78`（标签中线正好压在顶线上），缺口打开；`transition: translate 420ms, scale 420ms cubic-bezier(0.22, 1, 0.36, 1), color 220ms ease`。
- 聚焦（`data-active`）：标签变文字色，描边变深加粗。失焦但有内容：标签留在顶线、缺口保持打开，但标签和描边回到静止灰。
- 逐字小跳：只在标签**从静止变为浮起**那一刻触发（失焦落回、已浮起再聚焦都不跳）。每个字母 WAAPI `translate: 0 0 → 0 -3px（offset 0.38，前段 cubic-bezier(0.5,1,0.89,1)，后段 cubic-bezier(0.33,1,0.68,1)）→ 0 0`，时长 470ms，第 i 个字母延迟 `i × 25ms`。
- 悬停没有任何变化（实测原件也没有）。

## 降级
- `prefers-reduced-motion: reduce`：标签、描边都不做过渡，不做逐字小跳，状态直接切换。

## 截图参数
- `?focus`：填入 `ada@studio.io`，直接置为聚焦 + 浮起态（缺口打开、描边 1.5px 深色）。
