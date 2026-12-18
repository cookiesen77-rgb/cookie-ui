# Prompt · 对角斜切页面转场（Diagonal Slant Page Transition）

> 技法参考 Cue 组件 Diagonal Slant Page Transition（https://www.cuedesign.space/?c=cue285）；代码自写、场景 SVG 自绘、文案改写，MIT。

做一个单文件 HTML（零 JS 依赖，通过 Google Fonts `<link>` 加载 `Inter:wght@400;500` 与 `Newsreader:opsz,wght@6..72,400&display=swap`），展示全屏双场景之间的「对角斜切扫过（clip-path polygon）+ 标题逐行错峰入场」页面转场：

## 布局与视觉
- 全视口锁屏舞台：`height: 100dvh; overflow: hidden; position: relative`，无滚动条。
- 顶部居中胶囊切换器（`position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 20`）：
  - 外壳：`padding: 4px; gap: 6px; border-radius: 999px; background: rgba(17,17,17,0.88); backdrop-filter: blur(12px)`，带发丝内描边 `rgba(255,255,255,0.1)`。
  - 两枚按钮（`Scene A`、`Scene B`），高 `24px`、`padding: 0 12px`、`border-radius: 999px`、`font: 500 11.232px/normal Inter`，中间隔一个 `3×3px` 半透明白圆点；激活项白底 `#ffffff` 黑字 `#111111`，未激活项透明底 `rgba(255,255,255,0.62)`。
- 两个叠加的全屏场景 `<section class="scene">`（`position: absolute; inset: 0`），背景插画全部用内联矢量 SVG 自绘（不使用任何外部图片）：
  - **Scene A**：全幅暮色峡谷与现代主义极简亭阁风景 SVG（深蓝暮空 `#193b5c → #356085`、红褐峡谷岩壁、浅石色低矮亭阁、草地与蜿蜒水道），正中大号衬线标题 `Diagonal` / `Slant Wipe`（`font-family: "Newsreader", "Times New Roman", serif; font-weight: 400; font-size: clamp(34px, 5.4vw, 77.76px); line-height: 1.05; letter-spacing: -0.01em; color: #f6f2ea`）。
  - **Scene B**：上下分屏（上 `46%` 暖象牙白 `#fbfaf7`、下 `54%` 矢量风景 SVG）：上方居中深色衬线标题 `Two frames cross` / `along a slanted seam.`（`font-family: "Newsreader", serif; font-weight: 400; font-size: clamp(24px, 2.6vw, 37.44px); line-height: 1.15; letter-spacing: -0.01em; color: #161614`）；下方钴蓝夜空 `#17448a → #225bb0` + 满月 + 珊瑚粉起伏原野 + 深色山脊 + 白色穹顶天文台。

## 斜切转场与标题错峰动效
- 切换场景时：新场景置顶（`z-index: 2`），旧场景留在下方（`z-index: 1`），用 `requestAnimationFrame` 在 `900ms` 内按四次方缓出曲线 `1 - (1 - t)^4` 驱动新场景的 `clip-path`：
  - 斜边高差 `SLANT = 34%`：`yLeft = clamp(p * 134, 0, 100)`，`yRight = clamp(p * 134 - 34, 0, 100)`，每帧设置 `polygon(0% 0%, 100% 0%, 100% ${yRight}%, 0% ${yLeft}%)`（中段呈现出清晰的对角斜线同时露出上下两个场景）。
  - 完成后清除 `clip-path: none`。
- 标题错峰入场：每行文字包裹在 `overflow: hidden` 的 `.line-mask` 中，转场开始时先设为 `translateY(112%)`；当转场进度走到 `34%` 时切回 `translateY(0%)`，过渡 `900ms cubic-bezier(0.22, 1, 0.36, 1)`，第 2 行带 `80ms` 延迟。
- 键盘支持：支持 `ArrowLeft / ArrowRight` 与 `A / B` 键切换，按钮带清晰 `:focus-visible` 焦点环。
- 支持 URL 参数：`?state=mid` 定格在斜切中段（`polygon(0% 0%, 100% 0%, 100% 46%, 0% 80%)`）、`?page=b` 直接显示 Scene B（供截图）。

## 降级与响应式
- 桌面 `1440px` 与手机 `390px` 下标题通过 `clamp()` 自适应、无横向溢出。
- `prefers-reduced-motion: reduce`：跳过斜切动画直接切换，标题去掉位移只保留 `180ms` 平滑过渡。
