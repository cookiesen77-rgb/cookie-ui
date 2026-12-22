# Prompt

> 技法参考 Cue 组件 GlassButterfly Interactive Sculpture（https://www.cuedesign.space/?c=cue366），本文按公开预览实测数值重写，代码自写。
> 入库前用一个没有上下文的新 agent 只喂本文件，产出截成 `oneshot.png`，和 `preview.png` 对比。

做一个单文件 HTML（`lang="en"`，除 Google Fonts 外零外部依赖，纯原生 Canvas 2D 实现 3D 投影与光学折射渲染）：全屏舞台中央悬浮一只可 360° 拖拽旋转、滚轮缩放、自然呼吸振翅的 3D 吹制玻璃蝴蝶雕塑，顶部正中悬浮一枚双态背景切换胶囊（`Dark` / `Light`），可在纯黑镜面银白玻璃与纯白烟熏黑曜石玻璃之间平滑过渡。

## 字体与颜色

- Google Fonts `<link>`（带 `preconnect`、`display=swap`）：加载 `Inter:wght@400;500`。
- 字体栈：`Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`，开启 `-webkit-font-smoothing: antialiased`。
- 精确排版（1440×900、800×500 封面与 390×844 一致）：
  - 顶部背景切换器按钮 `.gbf-tog button`：`13px` / `500` / `line-height: 1` / `letter-spacing: normal`。
- **Dark 模式（默认，含 `?theme=dark`）**：
  - 舞台背景 `--bg`: `#000000`
  - 切换器轨道底 `--tog-bg`: `rgba(255, 255, 255, 0.1)`，描边 `--tog-border`: `1px solid rgba(255, 255, 255, 0.14)`
  - 滑动胶囊滑块 `--thumb-bg`: `#ffffff`，选中态字色 `--btn-on`: `#000000`，未选中字色 `--btn-off`: `rgba(255, 255, 255, 0.6)`
  - `:focus-visible` 焦点环：`2px solid #ffffff`，`outline-offset: 2px`
- **Light 模式（点击 `Light` 或 `?theme=light`）**：
  - 舞台背景 `--bg`: `#ffffff`
  - 切换器轨道底 `--tog-bg`: `rgba(0, 0, 0, 0.06)`，描边 `--tog-border`: `1px solid rgba(0, 0, 0, 0.1)`
  - 滑动胶囊滑块 `--thumb-bg`: `#111111`，选中态字色 `--btn-on`: `#ffffff`，未选中字色 `--btn-off`: `rgba(0, 0, 0, 0.55)`
  - `:focus-visible` 焦点环：`2px solid #111111`，`outline-offset: 2px`
- 变量命名规范：请使用 `--bg`、`--fg`、`--tog-bg`、`--tog-border`、`--thumb-bg`、`--btn-on`、`--btn-off` 等语义名，避免无意义缩写。

## 结构与精确几何（1440×900 与 390×844 零横向溢出）

- 舞台容器 `.gbf`：`position: fixed; inset: 0; width: 100%; height: 100vh; height: 100dvh; overflow: hidden; background: var(--bg); transition: background 0.4s ease;`
- 全屏 Canvas `<canvas class="gbf-canvas" tabindex="0" role="application" aria-label="Interactive 3D glass butterfly sculpture">`：
  - `display: block; width: 100%; height: 100%; touch-action: none; cursor: grab;`（拖拽时加 `.is-grabbing { cursor: grabbing; }`）。
  - Canvas 内部缓冲像素宽高变量从 `0` 初始化，在 `resize()` 时按 `Math.round(rect.width * dpr)` / `Math.round(rect.height * dpr)` 更新并同步 `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`，确保 1× 与高 DPR 下均立即完整渲染。
- 顶部居中背景切换器 `.gbf-tog`（`role="radiogroup" aria-label="Stage backdrop"`）：
  - `position: absolute; top: 18px; left: 50%; transform: translateX(-50%); z-index: 2; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: var(--tog-bg); border: 1px solid var(--tog-border); isolation: isolate; transition: background 0.4s, border-color 0.4s;`
  - 精确外框尺寸：宽 **`154px`** × 高 **`40px`**，位于视口顶部 `y = 18px` 水平正中。
  - 内部滑动滑块 `<i class="gbf-thumb" aria-hidden="true">`：`position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; background: var(--thumb-bg); z-index: 0; transition: transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1), background 0.4s;`；Light 态时 `transform: translateX(100%);`。
  - 两枚单选按钮 `<button type="button" role="radio">`：`Dark`（默认 `.on`、`aria-checked="true"`）与 `Light`（`aria-checked="false"`）；每枚 `position: relative; z-index: 1; min-width: 72px; height: 30px; padding: 7px 18px; border: 0; margin: 0; background: none; border-radius: 999px; font: 500 13px/1 Inter, ui-sans-serif, system-ui, sans-serif; color: var(--btn-off); cursor: pointer; transition: color 0.3s;`（`.on` 时 `color: var(--btn-on);`）。

## 3D 玻璃蝴蝶雕塑几何与光学着色（纯 Canvas 2D，零外部库）

- **构图与定格姿态（严格对齐 `800×500` 封面与 `1440×900`，确保右前翅尖稳停于顶部胶囊下方 `y ≈ 58–72px` 不遮挡按钮）**：
  - 顶部安全留白与锚点公式（按 CSS 宽高 `cssW, cssH` 计算）：
    - `topClear = 68`、`usableH = Math.max(180, cssH - topClear)`
    - 蝴蝶中心锚点：`cx = cssW * 0.502`、`cy = topClear + usableH * 0.475`（在 `800×500` 下 `cy = 273.2px`；在 `1440×900` 下 `cy = 463.2px`）
    - 基准尺度：`S = (usableH / 832) * 900 * 0.398 * zoom`（在 `800×500` 下 `S ≈ 186.0px`，在 `1440×900` 下 `S ≈ 358.2px`）
    - 透视投影：`persp = 3.6 / Math.max(0.6, 3.6 - wz)`，屏幕坐标 `(cx + wx * S * persp, cy - wy * S * persp)`（局部坐标系 `+X` 向右、`+Y` 向上、`+Z` 朝向镜头）。
  - 经典展示姿态（`?static=1` 定格角，旋转矩阵 `R = Rz(roll) * Rx(pitch) * Ry(yaw)`）：
    - `yaw = -0.245`、`pitch = 0.075`、`roll = 0.242`（在 `+Y` 向上、`sy = cy - wy` 屏幕投影下令整蝶逆时针轻倾约 `14°`，右前翅尖精准落在 `Light` 胶囊正下方不碰胶囊）、双翼绕枢轴 `x = 0.028 * sideSign` 向 `+Z` 折合振翅角 `flap = 0.255`（`dx = (x - hingeX) * sideSign; nxOut = dx * cos(flap) - z * sin(flap); nzOut = dx * sin(flap) + z * cos(flap)`，法线同角旋转）。
- **精确归一化 3D 翅廓与触须控制点（单位 `S`，左翼将 `x` 取反镜像）**：
  - **右前翅四段三次贝塞尔边界**（宽厚圆润三角瓣，紧收竖起）：
    - 上前缘 `FW_UPPER`：`[0.028, 0.235]` → `[0.145, 0.540]` → `[0.335, 0.945]` → `[0.452, 1.005]`（顶翅尖）
    - 外上弧 `FW_OUTER_TOP`：`[0.452, 1.005]` → `[0.545, 1.022]` → `[0.742, 0.675]` → `[0.785, 0.485]`
    - 外下腹 `FW_OUTER_BOT`：`[0.785, 0.485]` → `[0.822, 0.315]` → `[0.700, 0.105]` → `[0.485, 0.032]`
    - 下缘 `FW_LOWER`：`[0.485, 0.032]` → `[0.330, -0.015]` → `[0.140, -0.012]` → `[0.030, 0.008]`
  - **右后翅四段三次贝塞尔边界**（小巧内收水滴花瓣形，紧贴前翅下缘、`z` 略靠后 `-0.012`）：
    - 上缘 `HW_UPPER`：`[0.030, -0.004]` → `[0.190, 0.024]` → `[0.455, 0.025]` → `[0.590, -0.105]`
    - 外弧 `HW_OUTER`：`[0.590, -0.105]` → `[0.715, -0.228]` → `[0.728, -0.515]` → `[0.605, -0.642]`
    - 下缘 `HW_LOWER`：`[0.605, -0.642]` → `[0.485, -0.748]` → `[0.305, -0.625]` → `[0.175, -0.430]`
    - 内缘 `HW_INNER`：`[0.175, -0.430]` → `[0.088, -0.295]` → `[0.042, -0.145]` → `[0.030, -0.004]`
  - **吹制玻璃曲面拱度 `z(u, v)`（关键：曲面拱度驱动法线向外偏转，使右前翅外腹与右后翅右下呈现明亮斜切银白弧带，不会整片发黑）**：
    - 在 `26×24` 参数网格 `(u ∈ [0,1]` 根部→外缘、`v ∈ [0,1]` 下缘→上缘，有限差分求解析法向量并确保正面朝 `+Z`）上：
      - 前翅：`dome = sin(u*π) * sin(clamp(v*0.92+0.04,0,1)*π) * 0.046` + `midCaustic = exp(-((u-0.36)/0.075)^2) * sin(v*π) * 0.014` + `lobeWave = exp(-((u-0.78)/0.085)^2) * sin(v*π) * 0.018` - `apexTilt = smoothstep(0.60,0.98,v) * smoothstep(0.22,0.92,u) * 0.082` + `rimBevel = smoothstep(0,0.08,edgeDist) * 0.012`；
      - 后翅：`dome = sin(u*π) * sin(clamp(v*0.9+0.05,0,1)*π) * 0.036` + `lobeWave = exp(-((u-0.77)/0.085)^2) * sin(v*π) * 0.017` - `innerTilt = (1-smoothstep(0.08,0.58,v)) * (1-smoothstep(0.15,0.85,u)) * 0.045` + `rimBevel` - `0.012`。
  - **双曲玻璃触须（2 根，无圆点末端）**：由躯干顶端平滑弧起并紧贴前翅内缘暗影上弯渐细收尾，绝不加圆球端头：
    - 左触须 3D 三次贝塞尔：`[-0.012, 0.285, 0.018]` → `[-0.055, 0.520, 0.065]` → `[-0.195, 0.745, 0.090]` → `[-0.355, 0.822, 0.060]`
    - 右触须 3D 三次贝塞尔：`[0.012, 0.285, 0.018]` → `[0.052, 0.535, 0.068]` → `[0.145, 0.775, 0.092]` → `[0.295, 0.842, 0.058]`
    - 线宽由根部 `0.0064 * S` 渐细至末梢 `0.0024 * S`，Dark 态 `rgba(176,184,190,0.72→0.42)`，Light 态 `rgba(20,22,25,0.92→0.68)`。
- **高反差吹制玻璃液态水银/软箱反射逐像素着色与分层绘制**：
  1. **逐像素网格光栅化 + 矢量轮廓裁切**：用离屏 `ImageData` 缓冲对四片翅的 3D 网格三角形光栅化（Z-buffer），对旋转后的归一化法线 `(nx, ny, nz)` 计算反射 `ry = 2 * nz * ny` 与微纹 `ripple = sin(u*19 + v*6.5)*0.016 + sin(v*25 - u*10.2)*0.011`：
     - `topCeiling = ry - 0.25 + ripple * 0.8`
     - `sideBaffle = -nx - 0.435 + (isHind ? (0.50 - v) * 0.28 : (0.34 - u) * 0.24) + ripple`
     - `horizon = Math.max(topCeiling, sideBaffle)`，`darkMask = smoothstep(-0.022, 0.038, horizon)`
     - 由此**右前翅仅内根部（`u < 0.34`）与翅尖顶部呈深镜黑 `#040507`，整个右前翅外半腹（`u > 0.38`）与右后翅外下弧均因 `dome/lobeWave` 法线外倾与 `(0.34 - u) < 0` 呈现明亮柔和的珠光银白反光池（`dLum = lerp(208, 236, softGrad)` + 边缘高光 +14）**；并叠加 `outerCaustic`（中心 `u = 0.79`，带宽 `0.026`，减亮 `44`）与前翅 `innerCaustic`（中心 `u = 0.40`，带宽 `0.022`，权重 `0.58`）形成厚吹制玻璃内部双层折射灰银弧纹，再以高分矢量翅廓 `ctx.clip()` 合成。
     - **Light 态材质**：同一法线软箱公式无缝混合至烟熏鼠尾草灰绿水晶（`#6e7570 → #888f8a`）配暗炭焦散弧带（`#222624`）与深钢琴黑 `#050607` 反射区。
  2. **后翅 11 根扇形蚀刻翅脉**：在左右后翅内中腹（`u: 0.20 → 0.55`, `v: 0.24..0.58`）绘制 11 根由中轴向外微微散开、两端渐隐的细密二次贝塞尔刻纹（线宽 `max(0.8px, 0.0028 * S)`，Dark 态左翅 `rgba(64,68,72,0.44)` / 右翅暗底反光 `rgba(148,155,160,0.44)`，Light 态 `rgba(18,20,22,0.55)`）。
  3. **内缩玻璃厚度双边 + RGB 棱镜色散 + 菲涅尔外轮廓**：在矢量裁切内叠绘青蓝偏移（`+1.35px`, `rgba(72,178,246,0.42)`）与琥珀红偏移（`-1.15px`, `rgba(232,132,78,0.34)`）色散微边、半透玻璃壁厚内圈（`0.024 * S`, `rgba(175,182,180,0.28)`），外侧描以锐利菲涅尔主轮廓（Dark 态银白 `rgba(232,238,242,0.86)`，Light 态墨黑 `rgba(11,12,14,0.94)` 加细银内高光）。
  4. **中央躯干胶囊（Thorax Capsule）**：3D 端点 `[0, 0.278, 0.030]` 至 `[0, -0.312, 0.022]`，胶囊半径 `max(4.5, 0.0205 * S)` 两端圆帽封口；Dark 态为暖香槟铜金属渐变（`#e5dcd2 → #a67b5e → #c99e80 → #ffffff → #be9376 → #7b553d`）包裹极亮银白镜面中脊（`rgba(255,255,255,0.92)`），贴近右翼缝带青蓝/琥珀棱镜色散晕；Light 态为深炭黑金属壳 `#090a0c → #dce2df → #07080a` 配细银反光中脊。

## 交互、键盘、减少动态与截图参数

- **自动呼吸振翅**：闲置时双翼按周期 `~4.6s` 正弦柔和微煽（`±0.14 rad`）并伴随 `~8s` 轻柔悬浮偏航漂移；指针移动附加轻量视差倾角（`±0.16 rad`）。
- **拖拽与滚轮**：Pointer Capture 支持 360° 自由拖拽旋转 `yaw`/`pitch` 并带平滑惯性阻尼（`~0.92`），滚轮微调缩放（`0.78×–1.35×`）与俯仰角。
- **键盘与无障碍**：Canvas 聚焦后支持方向键旋转、`+`/`-` 缩放、`Space` 暂停/恢复振翅、`R` 重置视角、`T` 切换 `Dark`/`Light`；顶部 `Dark`/`Light` 支持 `Tab`、`Enter`/`Space` 与左右方向键切换并同步 `aria-checked`。
- **`prefers-reduced-motion: reduce`**：关闭自动振翅、空闲漂移与长过渡，保留清晰静态雕塑及即时手动操控。
- **URL 参数**：`?theme=dark|light`（默认 `dark`）、`?static=1`（冻结振翅与漂移直出经典展示姿态）、可选 `?yaw=&pitch=&roll=`。
- **封面截图配置**：`800×500` 视口（`1.6×` → `1280×800`）+ `?theme=dark&static=1`。

English summary: a full-viewport interactive 3D refractive glass butterfly sculpture built in a single self-contained HTML file using pure Canvas 2D 3D projection (zero external libraries besides Google Fonts `Inter:wght@400;500`). At `top: 18px`, a centered `154×40` pill radio toggle (`padding: 4px`, sliding thumb `72×30`, `13px/500` `Dark` / `Light` buttons) switches smoothly (`0.4s`) between a `#000000` stage with bright mirror-silver refractive glass wings, warm copper-champagne specular thorax capsule, subtle cyan/amber prismatic rim dispersion, delicate curved antennae, and 11 etched radial hindwing veins, and a `#ffffff` stage with smoked obsidian-slate crystal wings and dark ink bevels. Centered at `(0.495w, 0.47h)` with scale `Math.min(w, h) * 0.42`, the canonical static pose uses `roll = -17.5deg`, `yaw = -0.22`, `pitch = 0.08`, and `flap = 0.18`. Supports gentle breathing wing flap, pointer parallax, 360-degree inertia drag orbit, wheel zoom, keyboard orbit/pause/reset/theme controls, `prefers-reduced-motion`, and `?theme=dark|light&static=1` captured at `800×500`.
