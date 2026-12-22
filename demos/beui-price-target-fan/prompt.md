# Analyst Price Target Fan Chart (`beui-price-target-fan`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs) inspired by the beUI Price Target Fan chart (MIT, © 2026 Saurabh Chauhan): an SVG financial forecast chart with 12 months of price history, a live-pulsing `Now` dot, three quadratic Bézier analyst target curves (`High`, `Mean`, `Low`), a per-digit rolling header ticker, and a spring-gliding clamped tooltip card.

## 1. Fonts & Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500`
  - `JetBrains Mono` weights `400;500;600`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - `--font-mono: 'JetBrains Mono', ui-monospace, 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', monospace;`
  - Apply `font-variant-numeric: tabular-nums` only on monospace rules.
- Support automatic `prefers-color-scheme` plus explicit URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--bg: #fcfcfc`, `--fg: #0b0b0b`, `--card: #f5f5f5`, `--muted-fg: #636363`
    - `--border: rgba(11, 11, 11, 0.08)`, `--border-strong: rgba(11, 11, 11, 0.16)`, `--focus-ring: #171717`
    - `--up-stroke: #22a86b`, `--up-text: #12784a`
    - `--mid-stroke: #14a6b8`, `--mid-text: #0a7482`
    - `--low-stroke: #d99326`, `--low-text: #946008`
    - `--tooltip-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.16)`
  - **Dark**:
    - `--bg: #151515`, `--fg: #f2f2f2`, `--card: #1c1c1c`, `--muted-fg: #8c8c8c`
    - `--border: rgba(255, 255, 255, 0.08)`, `--border-strong: rgba(255, 255, 255, 0.16)`, `--focus-ring: #f5f5f5`
    - `--up-stroke: #34c481`, `--up-text: #4ad695`
    - `--mid-stroke: #2ec4d6`, `--mid-text: #4ad8e8`
    - `--low-stroke: #e5a93c`, `--low-text: #f0bc59`
    - `--tooltip-shadow: 0 10px 28px -8px rgba(0, 0, 0, 0.55)`

## 2. Dataset
- `CURRENT = 178.52`, `HORIZON = 'Sep 2027'`
- 13 monthly history points (ISO dates formatted strictly in UTC):
  `2025-09-14: 158.4`, `2025-10-14: 164.2`, `2025-11-14: 160.8`, `2025-12-14: 173.1`, `2026-01-14: 170.6`, `2026-02-14: 181.3`, `2026-03-14: 175.8`, `2026-04-14: 183.7`, `2026-05-14: 178.2`, `2026-06-14: 184.1`, `2026-07-14: 180.5`, `2026-08-14: 177.3`, `2026-09-14: 178.52`.
- 3 analyst targets (High, Mean, Low):
  - `High`: `price: 232`, `analysts: 9`, stroke `--up-stroke`, text `--up-text` (`+30.0%`)
  - `Mean`: `price: 205`, `analysts: 34`, stroke `--mid-stroke`, text `--mid-text` (`+14.8%`)
  - `Low`: `price: 168`, `analysts: 6`, stroke `--low-stroke`, text `--low-text` (`−5.9%`, using U+2212 minus `−`)

## 3. Page Layout, Header & Rolling Number Ticker
- `.ptf-page`: `min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px 16px; background: var(--bg); color: var(--fg); overflow-x: clip;`
- `.ptf-root`: `width: 520px; max-width: 100%;`
- `.ptf-header`: `margin-bottom: 6px; padding: 0 4px; display: flex; align-items: flex-end; justify-content: space-between;` (no extra `height` or `margin-top` on `.ptf-plot`/`.ptf-svg`).
- `.ptf-header-row`: `display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px;`
  - Price ticker wrapper (`.ptf-price`): `font-family: var(--font-mono); font-size: 24px; line-height: 32px; font-weight: 500; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; color: var(--fg); display: inline-flex; align-items: baseline;`. Displays `$205.00` by default (Mean target) or the active target's price (`$232.00`, `$168.00`).
  - Delta ticker wrapper (`.ptf-delta`): `font-family: var(--font-mono); font-size: 12px; line-height: 16px; font-weight: 500; font-variant-numeric: tabular-nums; display: inline-flex; align-items: baseline;`, colored with active target's text color (or `--up-text` / `--low-text` by sign when resting on Mean). Prefix `+` or `−` (`\u2212`), suffix `%`.
  - Label (`.ptf-target-label`): `Inter`, `12px / 16px`, `font-weight: 400`, `color: var(--muted-fg)` — `${key} target`.
- Exact per-digit vertical reel ticker DOM & CSS (CRITICAL for exact 27.6px header height and baseline alignment of both `.ptf-price` and `.ptf-delta`!):
  - Inside `.ptf-price` and `.ptf-delta`, place `<span class="ptf-sr-only">` (sr-only full string) and `<span class="ptf-ticker" aria-hidden="true">` (`display: inline-flex; align-items: baseline;` — NOT `align-items: center`).
  - Static characters (`$`, `.`, `+`, `−`, `%`) are `<span class="ptf-char">` with `display: inline-block; line-height: 1.15em;`.
  - Each digit slot is `<span class="ptf-digit-col">` with `display: inline-block; width: 1ch; height: 1.15em; line-height: 1.15em; overflow: hidden; vertical-align: baseline; clip-path: inset(0);` (NOT `vertical-align: bottom` — note because `.ptf-ticker` is `inline-flex` containing only `1.15em`-tall children, `.ptf-price` collapses to `24px × 1.15 = 27.6px` tall rather than `32px`, setting `.ptf-header` height to `~28px` and keeping `.ptf-delta` aligned cleanly on the exact same baseline!).
  - Inside `.ptf-digit-col`, `<span class="ptf-digit-strip">` (`display: flex; flex-direction: column; will-change: transform; transform: translateY(-${digit * 10}%); transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1);`, instant on `?static=1` or `prefers-reduced-motion`) holds ten `<span class="ptf-digit-cell">` (`0`–`9`, `display: block; height: 1.15em; line-height: 1.15em; text-align: center;`).

## 4. Exact SVG Geometry (`viewBox="0 0 520 236"`)
- Plot wrapper `.ptf-plot` (`position: relative;`) holds `<svg class="ptf-svg" viewBox="0 0 520 236">` (`display: block; width: 100%; height: auto; cursor: crosshair;`) and sibling `.ptf-tooltip`.
- Padding & coordinates: `W = 520`, `H = 236`, `PAD = { l: 36, r: 108, t: 16, b: 28 }`.
  - `yLo = 158.4`, `yHi = 232`, `yPad = Math.max((yHi - yLo) * 0.06, 0.5) = 4.416`, `yMin = 153.984`, `yMax = 236.416`.
  - `yOf(v) = 16 + (1 - (v - yMin) / (yMax - yMin)) * 192`.
  - `histW = (520 - 36 - 108) * 0.56 = 210.56`, `nowX = 36 + 210.56 = 246.56`, `nowY = yOf(178.52)`, `endX = 412`.
  - `hxOf(i) = 36 + ((Date.parse(history[i].date) - firstTime) / (lastTime - firstTime)) * (histW - 12)`.
- `<defs>`:
  - `<linearGradient id="ptf-fade" gradientUnits="userSpaceOnUse" x1="0" y1="16" x2="0" y2="208">` with stops at `0` (`opacity: 0`), `0.45` (`opacity: 1`), `1` (`opacity: 1`), `stop-color="var(--border-strong)"`.
  - `<clipPath id="ptf-fan-clip"><rect x="246.56" y="0" width="273.44" height="236" /></clipPath>`.
- **Axes & gridlines**:
  - Horizontal dashed lines at `[160, 180, 200, 220]` from `x1=36` to `x2=412`, `stroke="var(--border)"`, `stroke-dasharray="2 5"`.
  - Y-axis mono labels at `x = 28`, `y = yOf(v) + 3`, `text-anchor="end"`, `font-size: 9px`, `font-weight: 400`, `fill: var(--muted-fg)`.
  - X-axis mono date labels at `y = 228`, `font-size: 9px`, `fill: var(--muted-fg)`:
    - `Sep 2025` at `x = hxOf(0)` (`text-anchor="start"`)
    - `Mar 2026` at `x = hxOf(6)` (`text-anchor="middle"`)
    - `Now` at `x = nowX` (`text-anchor="middle"`)
    - `Sep 2027` at `x = endX` (`text-anchor="middle"`)
  - Vertical `Now` guide: `x1 = x2 = nowX`, `y1 = 16`, `y2 = 208`, `stroke="url(#ptf-fade)"`, `stroke-width="1"`, `stroke-dasharray="3 3"`.
- **History line**:
  - `d = M hxOf(0),yOf(p0) L ... L hxOf(12),yOf(p12) L nowX,nowY`, `fill="none"`, `stroke="var(--fg)"`, `stroke-width="1.5"`, `stroke-linecap="round"`.
  - Wrapped in `<g role="slider" tabindex="0" aria-label="Price history" aria-valuemin="0" aria-valuemax="12">`.
- **3 Target projections** (inside `clip-path="url(#ptf-fan-clip)"`):
  - Quadratic Bézier per target: `cx = nowX + (endX - nowX) * 0.5 = 329.28`, `cy = nowY + (ty - nowY) * 0.15`, `d = M nowX,nowY Q cx,cy endX,ty`.
  - Each `<g role="button" tabindex="0">` contains:
    1. Transparent hit path (`stroke-width="16"`).
    2. Dashed base path (`stroke=target.stroke`, `stroke-dasharray="2 4"`, `stroke-linecap="round"`, `stroke-width: 1.4` / `2.2` when active, `stroke-opacity: 0.75` / `1` when active).
    3. Solid overlay path (`stroke=target.stroke`, `stroke-width="2.2"`, `stroke-linecap="round"`, `pathLength="1"`): draws from base to endpoint (`stroke-dashoffset: 1 -> 0` over `350ms cubic-bezier(0.16, 1, 0.3, 1)`) when active (`opacity: 1`), hidden (`opacity: 0`) when inactive.
    4. Endpoint circle at `(endX, ty)`: `fill="var(--bg)"`, `stroke=target.stroke`, `stroke-width="1.6"`, radius springs `3.2` ↔ `4.5` via `SPRING_PANEL (k=420, d=40, m=0.5)`.
    5. Target number label at `x = endX + 10 = 422`, `y = ty + 4`, `JetBrains Mono 600 11px`, `fill=target.text` (`232`, `205`, `168`).
  - When one target is active, the other two target `<g>` groups transition to `opacity: 0.3` over `250ms cubic-bezier(0.16, 1, 0.3, 1)`.
- **`Now` marker**:
  - Core circle at `(nowX, nowY)`: `r = 3.2`, `fill="var(--fg)"`.
  - Live pulse ring: `r = 3.2`, `fill="none"`, `stroke="var(--fg)"`, `stroke-width="1"`, animates `scale(1) -> scale(2.8)` & `opacity: 0.45 -> 0` over `2.2s` every `3.8s` (`1.6s` delay). Hidden when `?static=1` or `prefers-reduced-motion: reduce`.
- **History scrub cursor** (shown when scrubbing history):
  - Vertical line `y1 = 16, y2 = 208`, `stroke="url(#ptf-fade)"` + dot `r = 3.2`, `fill="var(--fg)"`, `stroke="var(--bg)"`, `stroke-width="1.5"`.
  - Glides smoothly along `(hxOf(i), yOf(p))` using `SPRING_GLIDE (k=700, d=50, m=0.5)`.

## 5. Floating Value Tooltip Card (`.ptf-tooltip`)
- Sibling `<div>` inside `.ptf-plot` (`position: absolute; top: 0; left: 0; z-index: 20; width: 148px; pointer-events: none;`):
  - `border-radius: 13px; border: 1px solid var(--border); background: var(--bg); padding: 8px 12px; box-shadow: var(--tooltip-shadow); color: var(--fg);`
- Exact placement & clamping relative to rendered SVG dimensions `(svgW, svgH)` and tooltip `(tipW, tipH)`:
  - `ax = (px / 520) * svgW`, `ay = (py / 236) * svgH`.
  - `rawLeft = ax > svgW * 0.55 ? ax - tipW - 14 : ax + 14`, clamped to `[4, svgW - tipW - 4]`.
  - `rawTop = ay - tipH * 0.5`, clamped to `[4, svgH - tipH - 4]`.
  - Positioned via `transform: translate3d(x, y, 0) scale(open ? 1 : 0.97)` driven by `SPRING_GLIDE (k=700, d=50, m=0.5)` when moving between active points; `opacity` fades `180ms` in / `120ms` out (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Content structure:
  - Title (`.ptf-tip-title`): `Inter 400 11px / 15px`, `color: var(--muted-fg)` — e.g. `High target · Sep 2027` (target mode) or `Tue, Apr 14` (history mode, UTC).
  - Metrics stack (`.ptf-tip-rows`): `margin-top: 6px; display: flex; flex-direction: column; gap: 4px;`. Each row `display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 12px; line-height: 16px;`:
    - Label: `Inter 500`, `color: var(--fg)` (`Price`, `Analysts`).
    - Value: `JetBrains Mono 400`, `tabular-nums`, `color: var(--fg)` (`$232.00`, `9`).
  - Accent footer (target mode only): `margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 12px; line-height: 16px;`:
    - Left: `vs now` (`Inter 500`, `--fg`).
    - Right: `+30.0%` / `+14.8%` / `−5.9%` (`JetBrains Mono 500`, `tabular-nums`, colored with `target.text`).

## 6. Interaction, Entrance & URL Parameters
- Pointer move (fine pointer only): right of `nowX + 6` evaluates quadratic Bézier `y(t)` at `t = Math.min(1, (px - nowX)/(endX - nowX))` and selects nearest target if `maxY - minY >= 24`; left of `nowX - 6` snaps to nearest history point; dead zone or leave clears active.
- Touch taps on target `<g>` toggle active target. Keyboard supports history slider (`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Escape`) and target buttons (`Enter`/`Space`/`Escape`) with visible `:focus-visible` outlines.
- Entrance (when not `?static=1` and not reduced-motion): history line draws `900ms EASE_OUT`, `Now` dot pops at `850ms`, fan `<clipPath>` rect widens `0 -> 273.44px` over `800ms EASE_OUT` at `850ms` delay.
- Query parameters: `?theme=light|dark`, `?static=1`, `?target=High|Mean|Low`, `?scrub=0..12`.
- Preview capture state: `640×400` (`@2x = 1280×800`), light theme, `?target=High&static=1`.
