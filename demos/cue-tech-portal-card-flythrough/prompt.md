# Prompt

> 技法参考 Cue 组件 Portal Card Flythrough（https://www.cuedesign.space/?c=cue385），本文按公开预览实测数值重写，代码、3D 透视投影、暮光山峦世界与穿屏动效均原创自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖、零外链图片）：居中 3D 厚边框透视卡片作为视差传送门、支持悬停倾斜与点击/滚轮穿屏进入暮光山谷的互动舞台（`Solstice — Portal Card Flythrough`）。页面顶部写明中英双语 MIT 原创声明与 `https://www.cuedesign.space/?c=cue385` 参考注释。

1. **全屏舞台与静息 3D 传送门卡几何（严格对齐 `1440×900` 与 `1280×800`）**：
   - 全屏舞台 `.pcf-root`：`position: relative; width: 100vw; height: 100vh; overflow: hidden; background: var(--pcf-bg)`（浅 `#ffffff` / 深 `#0b0b0f`），内置全屏 HiDPI `<canvas>` + 覆盖触发按钮（`role="button"`, `tabindex="0"`, `aria-label="Solstice: click to enter"`）+ 穿入后右上角浮现的半透明 `Exit` 胶囊按钮（`top: 18px; right: 20px; height: 32px; padding: 0 14px; border-radius: 16px`）。
   - **静息 3D 厚边框卡片**（居中缩放 `scaleView = Math.min((viewH * 0.778) / 700, (viewW * 0.805) / 436)`）：
     - 正面尺寸比例 `436 × 700`（`1440×900` 投影约 `436×700px`，`1280×800` 投影约 `388×622px`，`390×844` 投影约 `314×504px`），外圆角 `34px`，前边框宽 `18px`，3D 挤压厚度 `18px`；
     - 静息偏航/俯仰姿态：`rotY = -14°`（向左微倾，展露左侧厚边立面立体灰阶），`rotX = 2.5°`；
     - 浅色主题框面 `#f5f5f7`、侧壁 `#dedee3`、细描边 `rgba(0,0,0,0.10)`；深色主题框面 `#23232b`、侧壁 `#14141a`、细描边 `rgba(255,255,255,0.16)`。

2. **内窗 3D 视差暮光世界（严格裁切于卡片内窗，穿屏后铺满全视口）**：
   - 在卡片内窗圆角路径裁切（`ctx.clip()`）内按从远到近 7 层绘制真实 3D 透视投影场景（所有点经同一 `makeProjector(rx, ry, camZ, scaleView)` 映射）：
     1. **暮光天幕渐变**：顶部高饱和品红洋红 `#ff16f0` → 中段暖珊瑚橘 `#ff6636` → 地平线琥珀金辉 `#ffd46e`，高空点缀 7–9 颗极细微白色星光点；
     2. **发光纯白太阳**：地平线中偏左/中位置大号发光白日（带多层柔和暖橘径向光晕），随视角偏航与相机前进产生明显景深位移（静息态左倾视角下白日探出内窗左缘、穿屏摆正后移入中景山坳正中）；
     3. **远山层（深处）**：柔蜜桃奶油至暖橙渐变连绵山脊（`#ffd6b0 → #ff9970`）；
     4. **中山层**：珊瑚绯红起伏丘陵（`#ff476c → #ff6e88`）；
     5. **标志剪影树**：三簇圆冠紫丁香色树影（`#be66f5`）配细树干，位于中近山脊左侧，穿屏时清晰放大掠过；
     6. **中近山谷层**：洋紫红渐变谷底（`#ea34be → #c418a6`）；
     7. **前景双峰山脊**：皇家深靛蓝（`#5309c4 → #370096 → #19005e`）双峰剪影，在穿屏后半段向镜头下方滑出淡隐。
   - **贴合卡片平面的 3D 透视排字**（随穿屏 `progress ∈ [0.32, 0.58]` 平滑淡出）：
     - 右上角小标：`window`（`Inter 500 16px`, `#ffffff`, `opacity: 0.92`）；
     - 左下角大标题：`Solstice`（`Inter 700 54px`, `#ffffff`）。

3. **悬停倾斜、穿屏飞入与严格 `0` 空转 `rAF`**：
   - **指针悬停**：丝滑阻尼驱动卡片倾斜（`rotY ∈ [-18°, +18°]`, `rotX ∈ [-10°, +10°]`）与内窗 4 层山峦深度视差；指针离开后回正至静息角。
   - **点击卡片 / `Enter` / `Space` / 滚轮 / `ArrowDown`**：驱动穿屏进度 `progress: 0 → 1`——前段（`0 → 0.36`）卡片摆正归零倾斜，相机沿 Z 轴自 `+1140` 加速穿过卡片门框（`z = 0`）进入山谷（`z = -200`），边框放大掠出四边，进入全屏暮光山谷并显现右上 `Exit` 胶囊；再次点击 / 点击 `Exit` / 按 `Escape` / 向上滚轮则倒放飞回静息 3D 卡片并归还焦点。
   - **严格 `0` 空转 `rAF`**：`progress`、`hoverRx`、`hoverRy` 均收敛至 `< 0.0004` 时立即停掉 `requestAnimationFrame`；`?static=1` 与 `prefers-reduced-motion: reduce` 直接落定目标 `progress` 并只绘制 1 帧（`0` rAF）。

## 字体、门禁与双主题 Token

- Google Fonts `<link>`（含 `preconnect` + `display=swap`）：`Inter:wght@400;500;700`，白名单回退栈 + `.pcf-sr` 预热 + `document.fonts.load`（加载完成后重绘一帧确保 Canvas 文字字形精准）。
- 专属前缀 `.pcf-*` / `--pcf-*`；严禁使用非专属前缀变量、本机路径、外链图片或原件品牌字样。
- 三层双主题只读 `?theme=light|dark` 并监听 `matchMedia('(prefers-color-scheme: dark)')` `change` 立即触发 Canvas 重绘。
- 支持 URL 参数：`?theme=light|dark`、`?progress=0..1`、`?entered=1`、`?static=1`。
- 4/4 视口（`1440×900`/`1280×800`/`800×600`/`390×844`）浅/深双主题零横向溢出、0 控制台报错。
- **封面截图**：`1280×800`（`@1x`），`?progress=0&theme=light&static=1`（展示纯白舞台中央向左微倾 `-14°` 的厚边圆角 3D 传送门卡片，内窗呈现高饱和品红→珊瑚橘→深靛蓝暮光山峦、发光白日、右上 `window` 与左下粗体 `Solstice`）。

English summary: A zero-dependency single-file HTML Portal Card Flythrough (`Solstice`, `Inter` 400/500/700 via Google Fonts, `.pcf-*` / `--pcf-*`, light `#ffffff`/`#f5f5f7`/`#dedee3` and dark `#0b0b0f`/`#23232b`/`#14141a` themes). A full-viewport HiDPI 2D Canvas renders an extruded 3D beveled rounded card (`436×700` aspect, `34px` outer radius, `18px` bezel & depth, resting at `-14°` yaw and `2.5°` pitch) acting as a clipped perspective window into a 7-layer parallax twilight world (magenta-to-coral sky, stars, glowing white sun, peach distant peaks, crimson rolling hills, 3-puff lilac silhouette tree, orchid valley, and royal-indigo twin foreground peaks) with perspective-projected `window` and `Solstice` typography. Pointer movement tilts the card and shifts inner parallax; clicking, pressing `Enter`/`Space`, or scrolling smoothly flies the camera straight through the portal frame into the full-viewport valley (`Exit` pill & `Escape` return out), halting `rAF` immediately upon convergence. Captured at `1280×800` (`@1x`) with `?progress=0&theme=light&static=1`.
