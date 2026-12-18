# Prompt

> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比；差异写进 `demo.json` 的 `oneshot.notes`。
> 借鉴技法：Cue Kit `outline-inspector-panel` 的设计工具属性检查器（整行即滑轨的 Scrub 滑块、步进刻度点智能避让、就地双击输入、带色相保留的 HSV 取色弹层与视口防裁切翻转）。

做一个零依赖单文件 HTML（原生 HTML / CSS / JS，除 Google Fonts 外无其他外链资源），实现一个居中展示的 `300px` 宽设计工具属性检查器面板（Outline Inspector Panel）：

## 字体加载
- 通过 Google Fonts 显式加载字体：`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`。

## 视觉与尺寸 Token
- 页面背景 `#ececed`，面板居中，宽 `min(300px, 100%)`，底色 `#fbfbfb`，圆角 `16px`，内边距 `14px 12px 12px`，`1px #e4e4e6` 环 + 柔和影 `0 24px 48px -28px rgba(0,0,0,0.25)`。
- 顶部小标题 `OUTLINE`（`12px / 500 / letter-spacing: 0.04em / uppercase / #77777c`），下方 5 行控件纵向 `gap: 8px`。
- 每行高 `34px`（`<= 720px` 屏幕高 `40px`、字号 `14px`），圆角 `9px`，底色 `#f2f2f3`，内描边 `inset 0 0 0 1px #e9e9eb`，内边距 `0 12px 0 13px`，字号 `13px`。左标签 `#8b8b90`（悬停 / 聚焦 / 拖拽 / 展开时加深为 `#3a3a3d`），右数值 `#2b2b2e` 并开 `tabular-nums`。

## 五行控件与完整交互（默认：Form=Arch / Thickness=4 / Tint=#EF6A3A / Size=268 / Mirror=off）
1. **Form（下拉选择行）**：右侧显示当前名称（`Arch`）+ 14px 上下双箭头图标。
   - 收起状态下聚焦按 `↑`/`↓` 直接循环切换 5 项（`Arch` / `Ring` / `Corner` / `Ripple` / `Straight`）。
   - 点击在行下 6px 弹出菜单浮层（白底 `r11`、`padding: 5px`，入场 `0.14s ease-out` `translateY(-4px→0)`），每项高 `32px` 含 16px 对应线框图标与右侧蓝色 `#3b82f6` 对勾；支持指针高亮、键盘 `↑`/`↓`/`Enter`/`Esc`/`Tab`。
2. **Thickness（带步进点的整行 Scrub 滑块）**：范围 `0–10`、下限 `floor=1`、步进 `1`，默认 `4`。
   - 整行作为轨道：左侧 `#e3e3e5` 填充层（悬停/拖拽 `#dbdbde`），填充右端内缩 `9px` 处有一条 `2×14` 的 `#9d9da2` 竖向抓手条（当抓手靠近左标签时自动隐藏）。
   - 轨道内渲染 `2.5px` 圆形步进刻度点（`#b9b9bd`），仅在距填充右端 > 12px、距左 > 80px、距右 > 44px 时显示（`opacity: 1`），避免与标签、填充或数字重叠。
   - **三模交互**：点轨道直接跳值并拖拽；按住右侧数字拖拽为相对微调（不跳值）；双击数字或聚焦按 Enter 变成 `54×24` 蓝框输入框（Enter / blur 提交并钳制到范围，Esc 取消）；方向键 ±1（Shift ×10）、Home/End 跳上下限；拖拽启用 `setPointerCapture`。
3. **Tint（颜色行 + HSV 取色浮层）**：右侧 `22px` 圆形色块，左侧大写十六进制码（静止透明，悬停或展开时淡入）。
   - 点击展开取色弹层（`padding: 10px`）：`120px` 高饱和度/明度二维面板（14px 白边圆把手）+ `12px` 高全光谱色相条（独立保存 HSV 色相，拖到灰黑不丢色相）+ `Hex` 输入框（展开即聚焦选中，支持 `#rrggbb`、`rrggbb`、`#rgb`，失焦格式化，Enter 关闭）+ 8 个圆形预设色板（`#ef6a3a`、`#f2b33d`、`#3fb68b`、`#2fa4d9`、`#3b82f6`、`#8b5cf6`、`#ec5c9a`、`#2b2b2e`）。
4. **Size（整行 Scrub 滑块）**：范围 `0–500`、步进 `1`、默认 `268`，无刻度点，与 Thickness 共用完整拖拽、相对微调、双击输入与键盘能力。
5. **Mirror（开关行）**：右侧 `36×21` 胶囊开关（关 `#dcdcdf`、开 `#3b82f6`，`17px` 白色圆钮以 `0.2s cubic-bezier(0.3, 0.7, 0.4, 1)` 平移 `15px`），支持点击与空格/回车。

## 浮层防裁切、主题与无障碍
- 两个弹层均贴面板左右 `12px`、行下 `6px`；若下方超出视口（`bottom > innerHeight - 8`）且上方空间充足，自动翻转至行上方 `6px` 展开。
- 点外部或按 `Esc`（输入法组字时不响应）关闭弹层，按 Esc 关闭时焦点回到触发行；打开一个弹层自动收起另一个。
- 跟随 `prefers-color-scheme: dark` 提供深色表面层级；所有交互项具 `:focus-visible` 蓝框；`prefers-reduced-motion: reduce` 关闭所有动画与过渡。
- 支持 URL 参数 `?open=menu` 或 `?open=picker` 直接展开对应弹层。
