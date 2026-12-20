# Prompt · 签名板（Signature pad）

> 技法参考 Bencho Block「Signature pad」（https://bencho.dev/blocks/signature）：只借鉴「平滑采样 + 按速度变细的二次曲线墨迹 + 停笔后自动收成『已签』药丸 + 倒放擦除」的结构与实测数值；文案与示例签名自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一块 `300×180` 的签名板：按住拖动签名，停笔 1.5s 后整块收成一颗「✓ Signed」药丸，点药丸重签。Google Fonts 加载 `Inter:wght@400;500`。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中；外框固定 `300×180`、grid 居中（签板收缩时保持居中）。
- 签板 `.pad`：`300×180`、`border-radius: 20px`、`overflow: hidden`，底色浅色白 / 深色 `#1c1d20`，`cursor: pointer`，`touch-action: none`，`transition: width 0.6s, height 0.6s`，曲线 `cubic-bezier(0.22, 1, 0.36, 1)`。
- 画面层 `.face`：`300×180` 绝对定位并以签板中心居中（`left/top: 50%` + 负 margin），里面：
  - 签名线：`left: 28px; top: 128px; width: 244px; height: 1px`，墨色，`opacity: 0.16`。
  - 提示「Draw here」：`top: 140px`、整宽居中，`400 12px/18px Inter`、`opacity: 0.38`，落笔后 0.16s 淡出、擦完 0.22s 淡回。
  - 墨迹 SVG：`viewBox 0 0 300 180`，`stroke: currentColor`、圆头圆角，颜色 `transition: color 0.26s`。
- 擦除钮「Erase」：`top: 10px; right: 10px; height: 28px; padding: 0 12px; border-radius: 10px`，底色墨色 7%（悬停 12%），`500 12px/18px Inter`；平时 `opacity: 0; scale: 0.9`，书写中 `opacity: 1; scale: 1`（`opacity 0.16s`、`scale 0.22s cubic-bezier(0.24, 1.34, 0.38, 1)`），按下 0.94。`tabindex="-1"`（原件如此）。

## 墨迹算法
- 落笔记下点 `s₀`、笔宽 `w = 2.6`。每个指针点 `p`（用 `getCoalescedEvents` 全部取到）：
  - 平滑：`s ← s + 0.625·(p − s)`（Smoothing 50）。
  - 速度 `v = |s_new − s_old| / Δt`（px/ms），目标笔宽 `clamp(4.2 − 1.6·v, 1.4, 4.2)`，`w ← w + 0.33·(目标 − w)`：慢写约 4.07、0.6px/ms 约 3.3，起笔从细到粗。
  - 用相邻两个平滑点的中点连一段二次曲线：`M 上一个中点 Q 上一个平滑点 新中点`，每段一个 `<path>`、各自 `stroke-width`。
- 抬笔：最后一段连到真实指针位置。没有移动就松手：画一个 `r = 1.45` 的墨点。

## 时序
- 抬笔 220ms：擦除钮收起，墨迹转灰（浅色 `#b9babb`、深色 `#5d5e62`）。再次落笔恢复墨色并取消所有计时。
- 抬笔 1.5s：收成药丸。签板宽高过渡到 `内容宽 + 44` × `40`（圆角仍 20，正好全圆）；画面层 `scale: 0.35`、0.16s 后 0.42s 淡出；签名线降到 0.08。药丸按钮铺满签板，`500 13px/19.5px Inter`、图标与文字间距 8px，先等 0.43s 再 0.32s 淡入；14px 绿色对勾（浅色 `#1f9d55`）0.47s 后从 0.3 倍弹到 1.077 倍再回 1（约 0.43s）。
- 点药丸：药丸移除、墨迹清空，签板过渡回 `300×180`，画面层 `scale: 1`、0.22s 后 0.42s 淡入。

## 擦除（倒放）
- 点 Erase：取消计时，把墨迹段按数量从最后一段往前删，300ms 内按 ease-in-out（二次）删完，删完提示淡回。

## 键盘与无障碍
- 签板 `tabindex="0"`、`role="application"`、写 `aria-label`。回车：用同一套算法自动签一个示例签名（几组手写关键点做 Catmull-Rom 插值，每 16ms 喂一个点）；Backspace / Delete / Esc：倒放擦除。药丸是按钮，签好后若焦点在签板上就移到药丸，回车重签。原件没有这些键盘操作，是补的。
- `aria-live` 播报「已签名」。

## 降级
- `prefers-reduced-motion: reduce`：尺寸、缩放、透明度过渡全部去掉，药丸和对勾直接出现，擦除一次清空。

## 截图参数
- `?sign`：自动签示例签名，停在擦除钮还在的那一刻（不触发收起）。
- `?signed`：签完直接收成药丸。
