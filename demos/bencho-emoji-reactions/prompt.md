# Prompt · 表情回应（Emoji reactions）

> 技法参考 Bencho Block「Emoji reactions」（https://bencho.dev/blocks/emoji-reactions）：只借鉴「气泡形变成表情条 + 错峰弹起 + 划弧飞进 chip + 落地专属动画与数字滚动」的结构与实测数值；文案、表情组合、表情动画和图标自拟，代码自写，MIT。

做一个单文件 HTML，页面正中一条聊天消息，下面一行表情回应 chip 和一个加号钮。Google Fonts 加载 `Inter:wght@400;500`，表情用系统彩色 emoji。

## 结构与尺寸
- 背景浅色 `#f3f3f4`、深色 `#111113`；`body` grid 居中。外盒 `300×100`、`padding-top: 8px`、`position: relative`。
- 气泡 `.bubble`：`display: flex; align-items: center; width: max-content; height: 48px; border-radius: 20px`，底色浅色白 / 深色 `#0e0f11`。文字 `padding: 0 20px`、`400 16px/22px`、`letter-spacing: -0.16px`、不换行（例：Merged the new billing screens）。
- 回应行：`display: flex; gap: 8px; margin-top: 8px; height: 36px`。
  - chip：`height: 36px; padding: 0 16px 0 12px; gap: 8px`、全圆角、底色同气泡；表情 `20px/20px`、`letter-spacing: -0.4px`；计数 `500 14px/19.6px`、`letter-spacing: -0.14px`。每一位数字是一个 `19.6px` 高、`overflow: hidden` 的窗口，里面竖排 0–9，用 `translateY(−n × 19.6px)` 显示。
  - 自己回应过的 chip（`aria-pressed="true"`）：字色主色（浅色 `#2231dd`，深色 `rgb(140 155 255)`）+ `inset 0 0 0 1px` 描边（浅色 `rgb(34 49 221 / .35)`，深色 `rgb(140 155 255 / .4)`），`160ms` 过渡。
  - 加号钮 `36×36` 圆、底色同气泡、次要灰（浅色 `#868788`、深色 `#8b8c8d`）的 18px 笑脸加号图标（自绘）；悬停或展开时 `scale: 1.06`、字色变墨色，`transition: color 160ms, scale 160ms cubic-bezier(0.24, 1.34, 0.38, 1)`。
- 初始两枚 chip：🎯 3、💡 2，都不是自己的。

## 弹簧
- 一条弹簧 `k 1700 / c 66`（阻尼比约 0.8，约 125ms 冲到峰值、过冲约 1.6%）：先离线模拟成 `linear(...)` 缓动，交给 WAAPI，用于气泡宽度和表情弹起。

## 展开表情条
- 点加号：气泡宽度从文字宽度弹到 `216px`，圆角 `20 → 24` 同步；文字 `90ms cubic-bezier(0, 0, 0.58, 1)` 淡出、`blur(4px)`、`scale(0.96)`（文字比气泡宽，溢出部分随之淡掉）。
- 表情条 `.pick`：绝对定位贴在气泡左上，`220×46`、`padding: 8px`，6 个 `34×30` 按钮（👏 🙌 💡 ✨ 🎯 💯，`aria-label` 用中文名）。第 i 个延迟 `16 + 17i` ms：`translateY(8px) scale(0.5) → none` 走弹簧；`opacity 0 → 1` 与 `blur(3px) → 0` 用 `100ms ease-out`。
- 悬停表情：只放大当前这个到 `1.17`，原点 `50% 90%`，`220ms cubic-bezier(0.24, 1.34, 0.38, 1)`。
- 收起（再点加号、点外面、Esc）：气泡宽度弹回文字宽度、圆角回 20；表情条 `150ms ease-out` 淡出后移除；文字延迟 75ms 后 `220ms` 缓出复原。

## 选中表情
- 表情条立即收起；被点的表情原地播一次自己的动画。
- 对应 chip 立刻标成「自己的」；没有这个 chip 就新建一枚（计数先显示 0，`scale 0.5 → 1`、`opacity 0 → 1`、`180ms`），加号钮用 FLIP 从旧位置滑到新位置（`475ms cubic-bezier(0.5, 0, 0.1, 1)`）。chip 里的表情先隐藏。
- 飞行：在外盒里放一个 `24×24`、`font-size: 16px` 的同字形表情，WAAPI 600ms 三段：起点 = 所点表情中心、`scale(1.4)`；`offset 0.46` 到最高点（x 取两端中点、y = 起点 − 46px，`scale(1.21) rotate(−14deg)`，这段 `cubic-bezier(0.35, 0, 0.25, 1)`）；终点 = chip 里表情的中心、`scale(1)`（这段 `cubic-bezier(0.45, 0, 0.25, 1)`）。
- 落地：移除飞行表情，chip 里的表情显示并播动画，计数 +1——每一位沿竖条滚动，`220ms cubic-bezier(0.24, 1.34, 0.38, 1)`（带约 4% 回弹），位数变化时重建。
- 已经回应过的表情再选：不计数，只让 chip 播一次动画。
- 点 chip：切换自己的回应，计数 ±1，加上时播动画；减到 0 就 `170ms ease-out` 缩到 0.5 并淡出，移除后加号钮 FLIP 补位。
- 每个表情的动画自己设计、各不相同（拍手横向挤压、欢呼上跳、灯泡提亮闪烁、星光旋转、靶心冲击、满分盖章），时长 460–640ms。

## 键盘
- 键盘打开（`click.detail === 0`）时焦点进第一个表情；Esc 收起并把焦点还给加号钮；键盘选中后焦点移到对应 chip。所有按钮 `:focus-visible` 有 2px 主色 outline。

## 降级
- `prefers-reduced-motion: reduce`：不做形变、弹起、飞行和表情动画，状态直接切换，计数直接变。

## 截图参数（都走真实交互，再把全部 WAAPI 动画暂停在同一时刻）
- `?open=ms`：点开表情条后 `ms` 毫秒（缺省 400，完全展开）。
- `?fly=ms`：展开后点选 🙌，`ms` 毫秒时定格（缺省 280，小表情在最高点附近、气泡已复原）。
