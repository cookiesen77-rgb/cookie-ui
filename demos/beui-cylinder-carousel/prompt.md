# Cylinder Carousel (`beui-cylinder-carousel`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs, zero WebGL) inspired by the beUI Cylinder Carousel component (MIT, © 2026 Saurabh Chauhan): an infinite looping carousel of 8 procedural generative orbs projected onto the interior (Concave) or exterior (Convex) wall of a cylinder using exact `1/(cosθ + k)` perspective math, a parabolic arc, a velocity-carrying 2nd-order glide spring (`stiffness: 40, damping: 20, mass: 3`), `clip-path: inset(0 round 24px)` GPU-safe corner clipping, and a spring-gliding Concave/Convex segmented switcher with dual-layer clip-path inverted labels.

## 1. Fonts, Naming Hygiene & Dual Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - Warm both `400` and `500` weights so `document.fonts` reports both `Inter 400 normal` and `Inter 500 normal` loaded.
- Use `.cyl-*` class prefix and `--cyl-*` CSS custom properties exclusively throughout.
- Support automatic `prefers-color-scheme` plus URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--cyl-bg: #fcfcfc`, `--cyl-fg: #0b0b0b`, `--cyl-card: #f5f5f5`
    - `--cyl-stage-bg: rgba(245, 245, 245, 0.45)`, `--cyl-muted-fg: #636363`
    - `--cyl-border: rgba(11, 11, 11, 0.08)`, `--cyl-border-strong: rgba(11, 11, 11, 0.14)`, `--cyl-orb-border: rgba(11, 11, 11, 0.10)`
    - `--cyl-primary: #171717`, `--cyl-primary-fg: #fafafa`, `--cyl-focus: rgba(11, 11, 11, 0.25)`
  - **Dark**:
    - `--cyl-bg: #151515`, `--cyl-fg: #f2f2f2`, `--cyl-card: #1c1c1c`
    - `--cyl-stage-bg: rgba(28, 28, 28, 0.55)`, `--cyl-muted-fg: #8c8c8c`
    - `--cyl-border: rgba(255, 255, 255, 0.08)`, `--cyl-border-strong: rgba(255, 255, 255, 0.14)`, `--cyl-orb-border: rgba(255, 255, 255, 0.12)`
    - `--cyl-primary: #f5f5f5`, `--cyl-primary-fg: #151515`, `--cyl-focus: rgba(242, 242, 242, 0.28)`

## 2. Exact Layout & UI Controls
- `.cyl-page`: `min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 20px 24px; background: var(--cyl-bg); color: var(--cyl-fg); font-family: var(--font-sans); overflow-x: clip;` (`padding: 16px 14px;` at `max-width: 480px`).
- `.cyl-root`: `display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; max-width: 760px;`
- **1. Segmented Tabs** (`.cyl-tablist`, `role="tablist"`, `aria-label="Cylinder curvature"`):
  - `position: relative; display: inline-flex; align-items: center; gap: 0; padding: 2px; border-radius: 9999px; background: var(--cyl-card); box-shadow: inset 0 0 0 1px var(--cyl-border);`
  - Sliding pill `.cyl-pill`: `position: absolute; top: 2px; left: 0; height: calc(100% - 4px); border-radius: 9999px; background: var(--cyl-primary); pointer-events: none;`, driven by rAF spring (`k=245, d=36, m=1.2`).
  - Two `<button type="button" role="tab" class="cyl-tab">` triggers: `Concave` (`concave`), `Convex` (`convex`):
    - `position: relative; z-index: 1; padding: 6px 14px; border: 0; border-radius: 9999px; background: transparent; font-family: var(--font-sans); font-size: 13px; line-height: 18px; font-weight: 500; color: var(--cyl-muted-fg); cursor: pointer; white-space: nowrap;`
    - Each tab includes duplicate `<span class="cyl-tab-inv" aria-hidden="true">` (`position: absolute; inset: 0; display: inline-flex; align-items: center; justify-content: center; color: var(--cyl-primary-fg); pointer-events: none;`) clipped every frame via `clip-path: inset(0 ${right}px 0 ${left}px)` to match `.cyl-pill`.
    - Roving `tabindex` + `ArrowLeft` / `ArrowRight` / `Home` / `End` keyboard switching.
- **2. Rounded Stage Frame & Interactive Stage**:
  - `.cyl-frame`: `width: 100%; border-radius: 24px; border: 1px solid var(--cyl-border); background: var(--cyl-stage-bg); padding: 24px 0; clip-path: inset(0 round 24px);` (`padding: 18px 0;` at `max-width: 480px`).
  - `.cyl-stage` (`role="application"`, `aria-roledescription="carousel"`, `aria-label="Cylinder orb carousel"`, `tabindex="0"`):
    - `position: relative; width: 100%; height: 296px; touch-action: none; user-select: none; outline: none; clip-path: inset(0); cursor: grab;` (`.is-dragging { cursor: grabbing; }`, `:focus-visible { box-shadow: inset 0 0 0 2px var(--cyl-focus); border-radius: 16px; }`; `height: 220px;` at `max-width: 480px`).
  - Each orb wrapper `.cyl-slot`: `position: absolute; top: 50%; left: 50%; will-change: transform;`.
- **3. Hint Caption** (`.cyl-hint`):
  - `margin: 0; font-size: 12px; line-height: 16px; font-weight: 400; color: var(--cyl-muted-fg); text-align: center;`
  - Text: `Drag, scroll or use arrow keys to roll`

## 3. Exact Cylindrical Perspective & Spring Physics
- Constants: `COUNT = 8`, `ITEM_SIZE = 230`, `VISIBLE_ITEMS = 5`, `MIN_SCALE = 0.55`, `DRAG_SPEED = 1.5`, `SNAP = true`, `THETA_EDGE = 72 * Math.PI / 180`, `THETA_CLAMP = 95 * Math.PI / 180`, `GLIDE_SPRING = { k: 40, d: 20, m: 3 }`, `FLICK_MOMENTUM = 0.45`, `MAX_FLICK_ITEMS = 6`, `REST_DELTA = 0.001`, `REST_SPEED = 0.005`, `MODE_SPRING = { k: 180, d: 26, m: 1 }`.
- Derived geometry from `stageWidth` (measured via `ResizeObserver`, fallback `752`):
  - `halfWidth = stageWidth / 2`, `edgeOffset = (5 + 1) / 2 = 3`, `gap = stageWidth / 6`.
  - `alpha = THETA_EDGE / 3`, `perspK = Math.max(0.2, (0.55 - Math.cos(THETA_EDGE)) / 0.45)`.
  - `projection = (halfWidth * (Math.cos(THETA_EDGE) + perspK)) / Math.sin(THETA_EDGE)`.
  - `scaleSumConcave = 3.65`, `scaleSumConvex = 4.10`.
  - `sizeConcave = Math.min(230, (stageWidth * 0.65) / 3.65)`, `sizeConvex = Math.min(230, (stageWidth * 0.65) / 4.10)`.
  - Interpolate smoothly with `modeMix` (`0` = concave, `1` = convex): `size = sizeConcave + (sizeConvex - sizeConcave) * modeMix`, `arcConcave = sizeConcave * 0.35`, `arcConvex = sizeConvex * 0.35`.
- For each orb `i` (`0..7`) at continuous `scrollPos`:
  - Wrapped offset: `let o = i - scrollPos; o -= Math.round(o / 8) * 8;`
  - `th = Math.max(-THETA_CLAMP, Math.min(THETA_CLAMP, o * alpha))`
  - `xConcave = (projection * Math.sin(th)) / (Math.cos(th) + perspK)`, `xConvex = o * gap`
  - `t = Math.min(Math.abs(o) / 3, THETA_CLAMP / THETA_EDGE)`
  - `scaleConcave = 0.55 + 0.45 * t`, `scaleConvex = 1 - 0.45 * t`
  - `yConcave = arcConcave * (0.5 - (xConcave / halfWidth) ** 2)`, `yConvex = -arcConvex * (0.5 - (xConvex / halfWidth) ** 2)`
  - Lerp `x`, `y`, `scale` by `modeMix`.
  - Hide when `Math.abs(x) > halfWidth + size`.
  - Apply `width: size`, `height: size`, `marginLeft: -size/2`, `marginTop: -size/2`, `transform: translate3d(x, y, 0) scale(scale)`, and `zIndex = modeMix > 0.5 ? 20 - Math.round(Math.abs(o) * 4) : 10 + Math.round(Math.abs(o) * 4)`.
- **Input & glide**:
  - Pointer drag (`setPointerCapture`): 1:1 tracking `startScroll - (dx * 1.5) / gap`; on release, compute velocity `vItems = (-vpx * 1.5 * 1000) / gap`, project `scrollPos + clamp(vItems * 0.45, -6, 6)`, glide to `Math.round(projected)` via 4ms-substepped 2nd-order `GLIDE_SPRING`. Tapping (`movedPx < 5`) a non-centered orb rolls it into center.
  - Wheel (`passive: false`): advances `scrollPos += delta / gap` (dominant axis) and settles after `140ms` debounce.
  - Keyboard on stage: `ArrowRight` / `ArrowLeft` roll `+1` / `-1` carrying current velocity; announce centered orb name in an `aria-live="polite"` region.
  - `prefers-reduced-motion: reduce`: jumps directly to targets without spring animation and disables subtle SVG drift.

## 4. Eight Exact Procedural Circular Orbs (Zero WebGL)
Every orb `.cyl-orb` has: `position: relative; width: 100%; height: 100%; border-radius: 9999px; overflow: hidden; border: 1px solid var(--cyl-orb-border); box-shadow: inset 0 1.5px 2px rgba(255,255,255,0.24), inset 0 -12px 24px rgba(0,0,0,0.20);` plus a `::after` spherical specular & vignette overlay: `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 46%), radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.22) 100%)`.
Each orb contains an exact CSS gradient background + `<svg class="cyl-orb-svg" viewBox="0 0 200 200">` overlay (note: at `index=0`, visible orbs from left edge to right edge are **5, 6, 7, 0, 1, 2, 3**):
- **Orb 0 (`Violet Stipple`)**: `radial-gradient(circle at 36% 32%, #d4b3ff 0%, #b98cff 26%, #6b43b8 56%, #1a1030 86%), #1a1030` + SVG `8×8` `<pattern>` stipple dots (`(2,2) r=1.45 #f0dfff 0.55`, `(6,6) r=1.0 #b98cff 0.45`) masked by radial gradient at `42% 38% r=60%` (`0.95 -> 0.45 -> 0.06`).
- **Orb 1 (`Chrome Metaballs`)**: warm sand base `radial-gradient(circle at 52% 48%, #d8cab9 0%, #c9b9a8 65%, #ad9c8b 100%)` topped by 3 glossy chrome radial droplets at `(36% 38%)`, `(64% 56%)`, `(46% 68%)` (`#f4f4f8 -> #7d7d8e -> #1a1a22`) + SVG merged metallic blob path `M58 64 C78 46, 108 56, 114 82 C120 104, 146 100, 150 124 C154 148, 126 162, 102 148 C82 136, 76 154, 56 144 C36 134, 38 82, 58 64 Z` (`opacity 0.72`, radial gradient `#ffffff -> #b4b4c4 -> #2a2a35 -> #14141c`) and specular circles `(70,68) r=11` & `(126,116) r=7`.
- **Orb 2 (`Chartreuse Warp`)**: layered chartreuse ellipses (`#dcff4d`, `#c8ff00`, `#88bb00`) over `conic-gradient(from 210deg at 50% 50%, #3a5a00, #88bb00, #c8ff00, #4b7200, #88bb00, #3a5a00)` + 2 SVG organic wave ribbons (`#3a5a00` `0.52`, `#e4ff66` `0.42`) and upper highlight curve (`#f2ff99` `stroke-width="5"`).
- **Orb 3 (`Cobalt God Rays`)**: `#000000` base + `repeating-conic-gradient(from 166deg at 50% 10%, #000000 0deg 7deg, #00114d 7deg 13deg, #6a7bff 13deg 17deg, #00114d 17deg 23deg)` + top zenith glow at `50% 14%` + 3 SVG beam polygons fanning from `(100, 8)` to bottom (`(34..66)`, `(88..114)`, `(136..172)`).
- **Orb 4 (`Crimson Swirl`)**: `#1a0000` + `conic-gradient(from 36deg at 52% 50%, #1a0000, #b31a57, #ff6a3d, #ffd1a8, #ff6a3d, #b31a57, #1a0000)` + peach core glow + 2 SVG spiral strokes (`#ffd1a8` `10px`, `#ff6a3d` `7px`).
- **Orb 5 (`Silk Mesh Gradient`)**: four corner radial fields (`#e0eaff` at `24% 24%`, `#f75092` at `78% 28%`, `#9f50d3` at `26% 78%`, `#241d9a` at `76% 76%`) + rotated SVG bloom ellipse `(104, 94) rx=74 ry=52 rotate(-24)`.
- **Orb 6 (`Tangerine Voronoi`)**: `radial-gradient(circle at 35% 28%, #fff078 0%, #ffe53d 32%, #ff9d3b 68%, #ff8247 100%)` + 7 SVG Voronoi polygons stroked `#fff394` (`stroke-width="2.2"`):
  - `56,34 106,24 118,68 74,84 36,64` (`#ffe53d` `0.34`)
  - `106,24 162,42 154,92 118,68` (`#ff9638` `0.36`)
  - `36,64 74,84 68,132 24,118` (`#ff7438` `0.38`)
  - `74,84 118,68 134,114 94,138 68,132` (`#ffe53d` `0.28`)
  - `118,68 154,92 174,136 134,114` (`#ff8247` `0.42`)
  - `68,132 94,138 112,182 54,176 24,118` (`#ffab3d` `0.32`)
  - `94,138 134,114 174,136 152,180 112,182` (`#ff6f33` `0.38`)
- **Orb 7 (`Electric Neuro Web`)**: `#05080f` base + two `#47a6ff` radial blooms at `(42% 38%)` and `(66% 64%)` + 4 SVG curved neural filament paths (`#47a6ff` `4.2px`/`3.5px`, `#9cd0ff` `2.4px`, `#ffffff` `1.6px`) and 3 glowing nodes at `(84,84) r=3.2`, `(126,96) r=2.8`, `(104,128) r=2.6`.

## 5. URL Query Parameters & Capture Target
- `?theme=light|dark`, `?variant=concave|convex`, `?index=<number>` (default `0`), `?static=1` (disables CSS drift and snaps tabs/orbs immediately).
- **Preview capture**: `800×500` (`@1.6x = 1280×800`), light theme, `?variant=concave&index=0&static=1`.
