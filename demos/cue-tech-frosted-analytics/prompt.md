# Frosted Glass Analytics Card (`cue-tech-frosted-analytics`)

Build a standalone, zero-dependency single-file HTML demo implementing a frosted-glass area analytics card with a five-layer refracted SVG + CSS `backdrop-filter` chart, smooth interactive point scrubbing, adaptive frosted tooltip, and time-range dropdown menu. Technique inspired by Cue's Frosted Glass Analytics Card (`https://www.cuedesign.space/?c=cue316`); code written from scratch.

## 1. Visual Intent & Core Technique
The signature effect is **area-clipped frosted glass over ambient light**:
- Behind the chart's frosted glass layer sit crisp grid lines and two soft radial blue glow ellipses (`#1f8bff` and `#9cc9ff`).
- A full-plot overlay `<div>` is clipped dynamically to the exact closed area beneath the polyline using CSS `clip-path: path("M ... L W H L 0 H Z")` and applies `backdrop-filter: blur(10px) saturate(1.5)` plus a vertical translucent veil (`::after`). As a result, grid lines and ambient blue glow **below** the data curve appear softly frosted and luminous, while the region **above** the curve stays razor-sharp.
- Above the frosted layer sits a clipped sub-curve blurred glow stroke (`stroke-width: 26`, `stdDeviation="11"`, shifted `y + 10px`), followed by an unclipped 1px white specular rim (`y + 2.2px`) and a crisp 2.2px horizontal blue gradient line.
- Hovering, dragging, or keyboard-scrubbing snaps a vertical dashed stem, soft halo + white-ringed dot, and a translucent frosted tooltip card (`backdrop-filter: blur(14px) saturate(1.4)`) showing the cumulative total, period-over-period delta pill, and active range label.

## 2. Fonts & Gates
- Load **Inter** weights `400;500` from Google Fonts (`preconnect` + `display=swap`):
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`
- Font stack: `'Inter', system-ui, -apple-system, sans-serif`. Do not declare any extra unloaded font families.
- Use clean semantic CSS custom property names (`--page-bg`, `--card-bg`, `--fg`, `--fg-sub`, `--grid-line`, `--accent`, `--neg`).
- Add `/* tnum-checked: Inter tabular-nums renders digits evenly */` inside any non-monospace CSS rule using `font-variant-numeric: tabular-nums`.

## 3. Themes & Color Tokens
Support light theme (default), `@media (prefers-color-scheme: dark)`, and `?theme=light|dark` override (`html[data-theme="light"|"dark"]`):

- **Light theme**:
  - Page background: `#f3f3f4`, Card surface: `#ffffff`
  - Primary text: `#1b2430`, Secondary/muted text: `#8a909a`
  - Menu option text: `#4a5260`, Menu hover bg: `#f4f5f7`
  - Grid hairline: `#eceef1`
  - Accent blue: `#1f8bff`, Mid blue: `#5eaaff`, Soft blue: `#9cc9ff`, Negative red: `#d84b4b`
  - Frosted area veil (`::after`): `linear-gradient(180deg, rgba(255,255,255,0.25), rgba(255,255,255,0.55) 70%, rgba(255,255,255,0.8))`
  - Tooltip bg: `rgba(244,245,247,0.72)`, inner ring: `inset 0 0 0 1px rgba(255,255,255,0.7)`
  - Cursor dot ring: `#ffffff`, line specular rim: `rgba(255,255,255,0.9)`
- **Dark theme**:
  - Page background: `#0c0e12`, Card surface: `#151820`
  - Primary text: `#f0f3f8`, Secondary text: `#8b94a5`
  - Menu option text: `#c2cad8`, Menu hover bg: `#202532`
  - Grid hairline: `#232836`
  - Accent blue: `#3b9cff`, Mid blue: `#6cb6ff`, Soft blue: `#9eceff`, Negative red: `#f06565`
  - Frosted area veil: `linear-gradient(180deg, rgba(21,24,32,0.22), rgba(21,24,32,0.52) 70%, rgba(21,24,32,0.82))`
  - Tooltip bg: `rgba(28,33,45,0.76)`, inner ring: `inset 0 0 0 1px rgba(255,255,255,0.14)`
  - Cursor dot ring: `#151820`, line specular rim: `rgba(255,255,255,0.32)`

## 4. Layout, Typography & Responsive Geometry
- **Outer stage**: `min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 48px 20px; background: var(--page-bg);`
- **Card (`.analytics-card`)**: `width: 100%; max-width: 820px; margin: 0 auto; background: var(--card-bg); border-radius: 30px; padding: 28px 32px 24px;` (Exact `820×422px` on desktop viewports ≥ 860px wide).
- **Header (`.analytics-head`)**: `display: flex; align-items: center; gap: 24px; margin-bottom: 20px; height: 40px;`
  - Title `<h2>`: `Telemetry` — `margin: 0 auto 0 0; font-size: 29px; line-height: 1.2; font-weight: 400; letter-spacing: -0.02em;`
  - Series legend: `7×7px` circular blue dot + `Members` (`font-size: 16px`, `gap: 9px`, `color: var(--fg-sub)`).
  - Range trigger button: `Past 6 months` + `18×18px` downward chevron SVG (`gap: 18px`, `height: 40px`, `padding: 0 6px`, `border-radius: 10px`, `font-size: 16px`, `color: var(--fg-sub)`, hover `var(--fg)`). Chevron rotates `180deg` (`0.25s cubic-bezier(0.2, 0.8, 0.2, 1)`) when menu opens.
  - Range dropdown menu (`role="listbox"`): `position: absolute; right: 0; top: 46px; min-width: 190px; border-radius: 14px; padding: 6px; background: var(--card-bg); box-shadow: 0 0 0 1px var(--grid-line), 0 12px 28px -8px rgba(0,0,0,0.08);` with 3 options (`height: 36px`, `padding: 0 12px`, `border-radius: 9px`, `14.5px`), active item bold `500` with `14×14px` blue checkmark SVG.
- **Chart grid (`.chart-shell`)**: `height: 310px; display: grid; grid-template-columns: 38px 1fr; grid-template-rows: 1fr 30px;`
  - **Y-axis** (`38px` wide, `280px` tall on desktop): ticks `0`, `13`, `25`, `38`, `50` at `left: 0; transform: translateY(-50%); font-size: 13px; line-height: 16px; color: var(--fg-sub);`.
  - **Plot area** (`718×280px` at 1440px, `718×280px` at 1024px): `position: relative; min-width: 0;`.
  - **X-axis** (`30px` tall): 6 ticks positioned at `left: 0%, 20%, 40%, 60%, 80%, 100%`, `top: 10px; transform: translateX(-50%); font-size: 13px; line-height: 16px; color: var(--fg-sub);`.
- **Mobile (`@media (max-width: 640px)`)**:
  - Card: `padding: 22px 18px 18px; border-radius: 26px;`
  - Header: `gap: 12px; flex-wrap: wrap; height: auto;` `h2`: `font-size: 26px; width: 100%;` Legend & trigger: `font-size: 14px;`, trigger `gap: 10px`.
  - Chart: `height: 230px; grid-template-columns: 30px 1fr;` (plot height `200px`). Y/X ticks: `font-size: 11.5px`.
  - Tooltip: `padding: 10px 14px; border-radius: 14px;`, value `22px` (`gap: 10px`), delta pill `11px` (`padding: 4px 8px`), label `12px`.

## 5. Exact Data, Coordinate Mapping & Five Plot Layers
- **Coordinate mapping** (recomputed synchronously on load and via `ResizeObserver` for current plot `W × H`):
  - `x(i) = (i / 23) * W` for `i = 0..23`
  - `y(val) = H - (val / 50) * (H - 8)` (so `50` maps to `8px`, `0` maps to `H`).
- **3 Range Datasets** (24 y-values each on `0..50` scale; cumulative total = `Math.round(sum(y[0..i]))`; delta for `i = 0` is `+5.4%`, for `i > 0` is `((y[i] - y[i-1]) / y[i-1]) * 100` formatted with 1 decimal and `+`/`-` sign; negative deltas use `.is-neg`):
  - `6m` (`Past 6 months`, X ticks `['Jan', 'Feb', 'March', 'Apr', 'May', 'Jun']`):
    `[1.0, 1.7, 1.4, 2.7, 4.6, 6.1, 5.8, 10.6, 11.0, 11.8, 12.9, 17.3, 18.5, 17.1, 21.5, 21.8, 26.6, 25.3, 30.2, 31.8, 31.7, 32.8, 42.2, 41.0]`
    (At index `8`: cumulative total = `45`, delta = `+3.8%`.)
  - `12m` (`Past 12 months`, X ticks `['Jul', 'Sep', 'Nov', 'Jan', 'Mar', 'May']`):
    `[3.2, 4.5, 4.1, 5.8, 7.2, 6.8, 9.4, 11.2, 10.5, 13.8, 15.1, 14.6, 18.4, 20.9, 22.4, 21.8, 25.6, 28.1, 27.2, 31.5, 34.8, 36.2, 39.4, 43.8]`
  - `30d` (`Past 30 days`, X ticks `['May 1', 'May 7', 'May 13', 'May 19', 'May 25', 'May 31']`):
    `[2.4, 3.1, 2.8, 4.0, 3.6, 5.2, 6.4, 5.9, 7.8, 8.6, 8.1, 9.8, 11.2, 10.9, 12.6, 14.2, 13.5, 15.8, 17.4, 19.1, 18.6, 21.2, 23.8, 25.4]`
- **5 Stacked Layers inside `.chart-plot`**:
  1. **Grid SVG**: 4 horizontal solid lines at `y(13), y(25), y(38), y(50)` + 6 vertical dashed lines (`stroke-dasharray: 2 6`) at `0, 0.2W, ..., W` from `y = 8` to `H`.
  2. **Ambient Glow SVG**: clipped to area polygon, containing 2 `<ellipse>` radial gradients:
     - `cx = 0.78W, cy = 0.45H, rx = 0.28W, ry = 0.32H` (`#1f8bff` opacity `0.18 → 0`)
     - `cx = 0.45W, cy = 0.72H, rx = 0.22W, ry = 0.22H` (`#9cc9ff` opacity `0.22 → 0`)
  3. **Frosted Glass `<div>`**: `clip-path: path("<areaPath>")`, `backdrop-filter: blur(10px) saturate(1.5)`, `::after` with `var(--glass-veil)`.
  4. **Data Line & Sub-Glow SVG**: clipped `<g>` with vertical blue wash (`0.08 → 0.015 → 0`) + blurred under-curve stroke (`stroke-width: 26`, `stroke-opacity: 0.2`, `feGaussianBlur stdDeviation="11"`, `translate(0 10)`); unclipped top specular rim (`stroke-width: 1`, `var(--line-specular)`, `translate(0 2.2)`) + primary gradient polyline (`stroke-width: 2.2`, `0% #9cc9ff`, `55% #5eaaff`, `100% #1f8bff`, `round` cap/join).
  5. **Cursor SVG + Frosted Tooltip + Hit Layer**:
     - Vertical dashed line (`stroke-dasharray: 3 4`, `stroke-opacity: 0.45`) from `(cx, cy)` to `(cx, H)`, halo `r="16"` (`fill-opacity: 0.12`), dot `r="7"` (`stroke-width: 3`, `var(--dot-ring)`). Smooth `0.25s cubic-bezier(0.2, 0.8, 0.2, 1)` transitions.
     - Frosted tooltip (`padding: 13px 16px 11px; border-radius: 17px; backdrop-filter: blur(14px) saturate(1.4)`):
       - Value row: `28px` w400 `letter-spacing: -0.02em` `tabular-nums` + delta badge (`12px` w500, `padding: 5px 10px`, `border-radius: 999px`, 13% tinted accent bg or 12% tinted red bg).
       - Label row: `margin-top: 5px; font-size: 14px; color: var(--fg-sub);`.
       - Placement math: `tx = cx > tipW + 26 ? cx - tipW - 22 : cx + 22` clamped to `[6, W - tipW - 6]`; `ty = cy - tipH - 8` (if `< 6`, fall back to `cy - tipH * 0.45`), clamped to `[6, H - tipH - 6]`.

## 6. Interaction, Keyboard, Reduced Motion & URL Parameters
- Pointer move/down over the hit overlay snaps smoothly to the nearest of 24 points; pointer leave hides cursor/tooltip unless pinned by keyboard focus or `?static=1`.
- Plot is focusable (`tabindex="0"`, `role="slider"`): `ArrowLeft`/`ArrowRight` step point index, `Home`/`End` jump to ends.
- Range dropdown supports click toggle, outside click close, `Escape` close, and `ArrowUp`/`ArrowDown` option navigation.
- `@media (prefers-reduced-motion: reduce)` disables autoplay and transitions while retaining crisp instant updates.
- URL query parameters:
  - `?theme=light|dark`
  - `?range=6m|12m|30d`
  - `?point=<0..23|none>` (pins cursor + tooltip at index `N` or hides when `none`)
  - `?menu=1` (opens range dropdown menu)
  - `?static=1` (freezes autoplay and applies initial state without transition lag; default pinned index `8` when `?point` is omitted)
