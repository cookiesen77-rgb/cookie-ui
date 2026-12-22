# Animated QR Code (`beui-qr-code`)

Build a standalone single-file HTML/CSS/JS demo (zero frameworks, zero build tools, zero external runtime CDNs) inspired by the beUI Animated QR Code component (MIT, © 2026 Saurabh Chauhan): a Canvas 2D scannable QR code that builds and dismantles itself piece-by-piece on a single reversible clock across four arrival styles (`Swarm`, `Ripple`, `Scan`, `Smoke`), controlled by a spring-animated pill tab bar with dual-layer clip-path inverted labels and a primary Show/Hide toggle button.

## 1. Fonts, Naming Hygiene & Dual Theme Tokens
- Load Google Fonts with `preconnect` and `display=swap`:
  - `Inter` weights `400;500`
  - `--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;`
  - Warm both `400` and `500` weights (hidden off-screen warm span + `document.fonts.load`) so `document.fonts` reports both `Inter 400 normal` and `Inter 500 normal` loaded.
- Use `.qrc-*` class prefix and `--qrc-*` CSS custom properties exclusively throughout.
- Support automatic `prefers-color-scheme` plus explicit URL `?theme=light|dark` override (`data-theme` on `<html>`):
  - **Light** (default):
    - `--qrc-bg: #fcfcfc`, `--qrc-fg: #0b0b0b`, `--qrc-card: #f5f5f5`, `--qrc-muted-fg: #636363`
    - `--qrc-border: rgba(11, 11, 11, 0.08)`, `--qrc-border-strong: rgba(11, 11, 11, 0.14)`
    - `--qrc-primary: #171717`, `--qrc-primary-fg: #fafafa`, `--qrc-focus: #525252`
    - `--qrc-shadow: 0 1px 2px rgba(0, 0, 0, 0.04)`
  - **Dark**:
    - `--qrc-bg: #151515`, `--qrc-fg: #f2f2f2`, `--qrc-card: #1c1c1c`, `--qrc-muted-fg: #8c8c8c`
    - `--qrc-border: rgba(255, 255, 255, 0.08)`, `--qrc-border-strong: rgba(255, 255, 255, 0.16)`
    - `--qrc-primary: #f5f5f5`, `--qrc-primary-fg: #151515`, `--qrc-focus: #a3a3a3`
    - `--qrc-shadow: 0 1px 2px rgba(0, 0, 0, 0.28)`
  - **QR canvas contrast** (fixed across both themes so phone cameras can always scan):
    - `--qrc-paper: #ffffff; /* theme: fixed */`
    - `--qrc-dot: #0a0a0a; /* theme: fixed */`

## 2. Page Layout & Controls
- `.qrc-page`: `min-height: 100vh; width: 100%; display: flex; align-items: center; justify-content: center; padding: 16px; background: var(--qrc-bg); color: var(--qrc-fg); font-family: var(--font-sans); overflow-x: clip;`
- `.qrc-stack`: `display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%; max-width: 360px;`
- **1. Pill Tabs** (`.qrc-tablist`, `role="tablist"`, `aria-label="Arrival style"`):
  - `position: relative; display: inline-flex; align-items: center; gap: 4px; padding: 4px; border-radius: 9999px; background: var(--qrc-card); box-shadow: inset 0 0 0 1px var(--qrc-border), var(--qrc-shadow);`
  - Sliding pill indicator `.qrc-pill`: `position: absolute; top: 4px; left: 0; height: calc(100% - 8px); border-radius: 9999px; background: var(--qrc-primary); pointer-events: none;`. Driven by rAF spring (`stiffness: 245, damping: 36, mass: 1.2`, 4ms substeps) — snaps immediately when `?static=1` or `prefers-reduced-motion: reduce`.
  - Four `<button type="button" role="tab" class="qrc-tab">` triggers in order: `Swarm` (`swarm`), `Ripple` (`ripple`), `Scan` (`scan`), `Smoke` (`smoke`):
    - `position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; padding: 5px 12px; border: 0; border-radius: 9999px; background: transparent; font-family: var(--font-sans); font-size: 12px; line-height: 16px; font-weight: 500; color: var(--qrc-muted-fg); cursor: pointer; white-space: nowrap;`
    - Inside each tab: base label `<span>` plus duplicate `<span class="qrc-tab-inv" aria-hidden="true">` (`position: absolute; inset: 0; display: inline-flex; align-items: center; justify-content: center; color: var(--qrc-primary-fg); pointer-events: none;`) whose `clip-path: inset(0 ${right}px 0 ${left}px)` is synced per frame to the pill indicator's bounding box so text flips cleanly at the pill edge.
    - Roving `tabindex` (`0` on selected, `-1` on others), `ArrowLeft` / `ArrowRight` / `Home` / `End` wrapping keyboard navigation, `:focus-visible { outline: 2px solid var(--qrc-focus); outline-offset: -2px; }`.
- **2. QR Canvas** (`.qrc-canvas`):
  - `<canvas class="qrc-canvas" role="img" width="264" height="264" aria-label="QR code for https://northstar.example">`
  - `display: block; width: 264px; max-width: 100%; height: auto; aspect-ratio: 1 / 1; border-radius: 16px; background: var(--qrc-paper); box-shadow: 0 0 0 1px var(--qrc-border), var(--qrc-shadow);`
  - Backing store scaled by `dpr = Math.max(1, window.devicePixelRatio || 1)` (`width = Math.round(264 * dpr)`, `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`).
- **3. Toggle Button** (`.qrc-toggle`):
  - `display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 34px; padding: 0 14px; border: 1px solid var(--qrc-border-strong); border-radius: 9999px; background: var(--qrc-primary); color: var(--qrc-primary-fg); font-family: var(--font-sans); font-size: 13px; line-height: 16px; font-weight: 500; cursor: pointer; box-shadow: var(--qrc-shadow);`
  - Press feedback `:active { transform: scale(0.97); }`, `:focus-visible { outline: 2px solid var(--qrc-focus); outline-offset: 2px; }`.
  - Inline 15×15px QR SVG icon (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.85"`, `stroke-linecap="round"`, `stroke-linejoin="round"`):
    - Three `7×7` rounded rects (`rx="1.5"`) at `(3,3)`, `(14,3)`, `(3,14)` plus small data paths `M14 14h3v3h-3z`, `M20 14v3h-1`, `M14 20h3`, `M20 20h.01`.
  - Label reads `Hide code` when `shown === true` (`aria-pressed="true"`), `Show code` when `shown === false` (`aria-pressed="false"`).

## 3. Exact ISO/IEC 18004 V2-M 25×25 QR Matrix (`https://northstar.example`)
Use this exact 25-row matrix (`'1'` = dark module, `'0'` = light module):
```text
1111111000100100001111111
1000001000100111001000001
1011101010100000001011101
1011101010000111101011101
1011101011101000101011101
1000001011000011101000001
1111111010101010101111111
0000000011100011000000000
1011111001011111001111100
1001010101110110100100010
0111001011001001010011011
0010100101111001110110001
0000101101111111111010111
1101000101100000110101010
1010101000011001101111011
1011110110010010000110001
1010011100111111111110100
0000000010101100100011000
1111111001000010101010111
1000001010100010100011011
1011101011101111111110100
1011101011110011101101111
1011101011101001110001101
1000001000000001111111001
1111111011011110001111111
```

## 4. Exact Canvas Geometry, Physics & Four Arrival Variants
- **Layout constants** (`size = 264`, `n = 25`, `QUIET = 2`):
  - `cell = Math.max(2, Math.floor(264 / (25 + 4))) = 9`
  - `gap = Math.max(1, Math.round(9 * 0.12)) = 1`
  - `dot = cell - gap = 8`, `radius = dot * 0.32 = 2.56`
  - `start = Math.round((264 - 25 * 9) / 2) = 20`
  - Default origin: `ripple -> { x: 0.5, y: 0.5 }` (`ox = 132, oy = 132`), `swarm/scan/smoke -> { x: 0.5, y: 1 }` (`ox = 132, oy = 264`).
  - Pieces list: 3 whole finder eyes (`eye = true`, `eyeSide = 7 * 9 - 1 = 62` at `(start, start)`, `(start + 18*cell, start)`, `(start, start + 18*cell)` with seeds `-1, -2, -3`) plus every dark non-eye module (`eye = false`, `side = 8`, seed `y * 25 + x`).
  - Deterministic Murmur3 finalizer `hash(n)`: `t = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); t ^= t >>> 13; t = Math.imul(t, 0xc2b2ae35); return ((t ^ (t >>> 16)) >>> 0) / 4294967296;`.
  - Distance `d = Math.hypot(x + side/2 - ox, y + side/2 - oy)`, normalized by `reach = max(1, max(d))` so `d` is in `[0, 1]`.
  - Finder eye renderer `drawEye(ctx, x, y, side, cell, radius)`: concentric outer ring (`roundRect(x, y, side, side, cell * 2)` + inner cutout `roundRect(x + cell, y + cell, side - 2*cell, side - 2*cell, cell)`, filled with `'evenodd'`) plus concentric center core (`roundRect(x + 2*cell, y + 2*cell, side - 4*cell, side - 4*cell, Math.max(radius, 0))`).
- **Timing & critically damped settle curve**:
  - `SPREAD = 600`, `PIECE_IN = 500`, `TOTAL = 1100`, `EXIT_RATE = 1.6`, `TURN_MS = 90`, `REDUCED_MS = 200`, `JITTER = 70`.
  - `OMEGA = 7`, `SETTLE_END = 1 - 8 * Math.exp(-7)`.
  - `settle(t) = (1 - (1 + 7 * t) * Math.exp(-7 * t)) / SETTLE_END`, `speedAt(t) = 7 * t * Math.exp(1 - 7 * t)`.
  - Piece start time `pieceStart(p, variant, size)`:
    - `scan`: `clamp01((p.y + p.side / 2) / size) * SPREAD`
    - `smoke`: `(1 - clamp01((p.y + p.side / 2) / size)) * (SPREAD - JITTER) + p.r * JITTER`
    - `ripple`: `p.d * SPREAD`
    - `swarm`: `p.d * (SPREAD - JITTER) + p.r * JITTER`
- **Drawing order** (at any `clock` in `[0, 1100]`):
  1. Fill background `#ffffff`, set `fillStyle = '#0a0a0a'`. (Under `prefers-reduced-motion: reduce`, draw all pieces at `globalAlpha = clock / TOTAL` and return.)
  2. Batch-draw all landed dots (`clock - pieceStart >= PIECE_IN`) in one `beginPath()/fill()`, then draw landed finder eyes.
  3. Wavefront when `q = clock / SPREAD` is in `(0, 1)`:
     - `ripple`: stroke circle centered at `(ox, oy)` of radius `q * reach`, `lineWidth = 1.5`, `globalAlpha = 0.22 * Math.sin(Math.PI * q)`.
     - `scan`: `28px` vertical gradient trail (`0.08 * fade`) above `y = q * size`, plus `1.5px` scan bar (`0.3 * fade`).
  4. In-flight pieces (`0 < t < 1`, `k = settle(t)`):
     - **`ripple`**: `globalAlpha = Math.min(1, t * 4)`, translate to `(cx, cy)`; eyes `scale(k, k)`; dots draw `s = dot * k` square with corner radius morphing from circle `s / 2` to `radius`: `s / 2 + (radius - s / 2) * k`.
     - **`swarm`**: quadratic Bézier from `(ox, oy)` to `(cx, cy)` bowing away from center (`side = dx < 0 ? 1 : -1`, `bend = (0.14 + 0.12 * p.r) * side`, `qx = ox + dx/2 + dy*bend`, `qy = oy + dy/2 - dx*bend`), heading angle settling to nearest 90° (`rest + (angle - rest) * (1 - k)^2`), area-preserving velocity stretch `along = 1 + 1.3 * speedAt(t) * p.d * (eye ? 0.2 : 1)`, `across = 1 / along`, `globalAlpha = Math.min(1, t * 6)`.
     - **`scan`**: `globalAlpha = Math.min(1, t * 3)`, `translate(0, -(1 - k) * cell * 1.6)`.
     - **`smoke`**: `globalAlpha = k ** 1.4`, `translate(0, (1 - k) * cell * 1)`, then overlay half-resolution offscreen smoke canvas of 90 soft radial puff sprites (`PUFF_LIFE = 560`, `SMOKE_EMIT = 540`, `SMOKE_BAND = 0.75`, `PUFF_START = 1.4`, `PUFF_END = 3.6`, `PUFF_ALPHA = 0.22`) plus per-piece condensing haze.
- **Reversible clock**: pressing Toggle mid-run eases `rate` toward `shown ? 1 : -1.6` with `1 - Math.exp(-dt / 90)`; switching tabs sets `shown = true` and replays from `clock = 0`.

## 5. URL Query Parameters & Capture Target
- `?theme=light|dark`, `?variant=swarm|ripple|scan|smoke`, `?shown=0|1`, `?clock=0..1100`, `?static=1` (freezes animation at requested `clock` and snaps pill indicator immediately).
- **Preview capture**: `640×400` (`@2x = 1280×800`), light theme, `?variant=ripple&clock=520&static=1`.
