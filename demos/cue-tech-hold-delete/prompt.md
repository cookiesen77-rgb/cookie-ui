# Hold-To-Delete With Undo (`cue-tech-hold-delete`)

Build a standalone, zero-dependency single-file HTML demo implementing a tactile hold-to-confirm destructive pill button that splits via an SVG liquid gooey filter into a crimson confirmation pill and a circular countdown Undo button. Technique inspired by Cue's Hold-To-Delete With Undo (`https://www.cuedesign.space/?c=cue287`); code written from scratch.

## 1. Visual Intent & Core Technique
Four micro-interactions work in concert inside a `240×54px` pill footprint:
1. **Illuminated Tactile Pill (No Drop Shadow)**: Depth comes solely from top-to-bottom specular shading (`::after`) and dual inset top/bottom rim highlights. While pressed, the pill scales to `0.975` and its specular gradient inverts so the top rim goes dark, creating an authentic physical depression.
2. **Hold-to-Confirm Progress & Reactive Trash Lid**: Holding pointer or keyboard (`Space`/`Enter`) for `1600ms` sweeps a crimson (`#e5484d`) fill bar left-to-right across the pill while tilting the trash can's lid open proportionally (`0° → -38°`). Releasing early springs the fill smoothly back to `0%` (`0.5s`). Completing `100%` flings the lid off (`translate(9px,-15px) rotate(-150deg)`) and switches content to a self-drawing checkmark + `Removed` rising out of a soft 3px blur.
3. **Asymmetric Liquid Gooey Parting & Joining**: An SVG `<filter id="pill-goo">` (`feGaussianBlur stdDeviation="8"` → `feColorMatrix` alpha `24 -10` → `feComposite operator="atop"`) wraps two solid background shapes (`240×54` main pill + `54×54` right-docked Undo circle). When deletion completes, the main shape shrinks from `240px` to `172px` slowly (`1.3s cubic-bezier(0.55, 0, 0.2, 1)`) so a liquid meniscus neck stretches thin before snapping into a clean `14px` gap. When merging back (on Undo click or countdown expiration), it snaps together quickly (`0.62s cubic-bezier(0.34, 1.45, 0.5, 1)`).
4. **Circular Undo Button with SVG Countdown Ring**: The parted `54×54px` Undo circle houses a `17×17px` counter-clockwise undo arrow inside a rotated `-90deg` SVG ring (`r="23"`, circumference `144.513`, `stroke-width: 2`, `stroke-linecap: round`, `opacity: 0.9`) draining smoothly over `5000ms`. Pressing Undo scales the circle to `0.88`, spins the arrow `-360deg`, merges the pill back to dark `#111113`, and shows `Restored` for `1200ms` before returning to idle.

## 2. Fonts & Gates
- Load **Inter** weights `400;500` via Google Fonts (`preconnect` + `display=swap`):
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap`
- Font stack: `'Inter', system-ui, -apple-system, sans-serif`. Do not declare any extra unloaded font families.
- Use clean semantic CSS custom property names (`--pill-fg`, `--pill-bg`, `--danger-bg`, `--page-bg`, `--ease-spring`, `--ease-part`).

## 3. Themes & Exact Tokens
Support light theme (default), `@media (prefers-color-scheme: dark)`, and `?theme=light|dark` override (`html[data-theme="light"|"dark"]`):
- **Light theme**: `--page-bg: #f3f3f2`, `--pill-bg: #111113`, `--pill-fg: #ffffff`, `--danger-bg: #e5484d`
- **Dark theme**: `--page-bg: #111114`, `--pill-bg: #26272c`, `--pill-fg: #ffffff`, `--danger-bg: #e5484d`
- **Easing tokens**:
  - `--ease-spring: cubic-bezier(0.34, 1.45, 0.5, 1)`
  - `--ease-part: cubic-bezier(0.55, 0, 0.2, 1)`

## 4. Exact Geometry, SVG Filter & Pill Lighting
- **Page**: `min-height: 100vh; display: grid; place-items: center; padding: 24px 16px; background: var(--page-bg);`
- **Root control (`.hold-delete`)**: `position: relative; width: 240px; height: 54px; user-select: none; touch-action: none;`
- **Hidden SVG filter definition (`width="0" height="0"`)**:
  ```xml
  <filter id="pill-goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur"/>
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="goo"/>
    <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
  </filter>
  ```
- **Body wrapper (`.hd-body`)**: `position: absolute; inset: 0; transition: scale 0.2s var(--ease-spring);` (`.is-pressed`: `scale: 0.975`).
- **Gooey backdrop (`.hd-goo`)**: `position: absolute; inset: -20px; pointer-events: none; filter: url(#pill-goo);` (`280×94px` giving 20px filter margin on every side).
  - Main shape (`.hd-shape.is-main`): `position: absolute; top: 20px; left: 20px; height: 54px; width: 240px; border-radius: 999px; background: var(--pill-bg);` (In `.is-danger`: `background: var(--danger-bg)`. In `.is-parted`: `width: 172px`. In `.is-mid-part`: `width: 186px`.)
  - Undo shape (`.hd-shape.is-undo`): `position: absolute; top: 20px; left: 206px; height: 54px; width: 54px; border-radius: 999px; background: var(--pill-bg);` (In `.is-danger`: `background: var(--danger-bg)`. In `.is-undo-down`: `scale: 0.88`.)
- **Foreground UI layer (`.hd-ui`, `position: absolute; inset: 0;`)**:
  - **Main button (`.hd-main`)**: `position: absolute; top: 0; left: 0; height: 54px; width: 240px` (`172px` when `.is-parted`, `186px` when `.is-mid-part`), `border-radius: 999px; overflow: hidden; display: flex; align-items: center; justify-content: center; color: var(--pill-fg);`
  - **Undo button (`.hd-undo`)**: `position: absolute; top: 0; left: 186px; width: 54px; height: 54px; border-radius: 999px; display: grid; place-items: center; color: var(--pill-fg); opacity: 0; pointer-events: none;` (Visible with `opacity: 1; pointer-events: auto;` when `.is-parted` / `.is-mid-part`.)
  - **Specular pill rim (`::after` on both buttons)**:
    - Rest: `background: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.2) 100%); box-shadow: inset 0 1.5px 0 rgba(255,255,255,0.28), inset 0 -2px 0 rgba(0,0,0,0.28), inset 0 0 0 1px rgba(255,255,255,0.05);`
    - Pressed (`.is-down::after` / `.is-undo-down .hd-undo::after`): `background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 40%, rgba(255,255,255,0.05) 100%); box-shadow: inset 0 2px 3px rgba(0,0,0,0.35), inset 0 -1px 0 rgba(255,255,255,0.12);`
    - Hidden when `[aria-hidden="true"]` (`opacity: 0`).
  - **Progress fill (`.hd-fill`)**: `position: absolute; left: 0; top: 0; bottom: 0; width: 0%; background: var(--danger-bg); border-radius: 999px;`
  - **Content row (`.hd-row`)**: `position: relative; z-index: 1; display: flex; align-items: center; gap: 0.55em; font-size: 15px; line-height: 20px; font-weight: 500; letter-spacing: -0.005em; white-space: nowrap;`
    - Icons: `17×17px` crisp 1.9px stroke SVGs (`viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-linecap="round"`, `stroke-linejoin="round"`): trash can with separable `<g class="hd-lid">`, checkmark (`pathLength="1"`), and counter-clockwise curved undo arrow.
    - Labels: Idle `Hold to remove`, Holding `Almost there`, Deleted `Removed`, Restored `Restored`.
  - **Countdown ring SVG (`.hd-ring`)**: `grid-area: 1 / 1; width: 54px; height: 54px; transform: rotate(-90deg);` with `<circle cx="27" cy="27" r="23" fill="none" stroke="var(--pill-fg)" stroke-width="2" stroke-linecap="round" opacity="0.9"/>`. Circumference `C = 144.513`. Remaining fraction `p` sets `stroke-dasharray: 144.513` and `stroke-dashoffset: (1 - p) * 144.513`.

## 5. Interactive States, Keyboard & URL Parameters
- **States**: `idle` → press & hold `1600ms` (mouse, touch, or keyboard `Space`/`Enter`) → `deleted` (parted crimson `172px` pill `✓ Removed` + `54px` circular Undo button draining over `5000ms`) → click/activate Undo → `restored` (`✓ Restored` dark `240px` pill for `1200ms`) → `idle`. If `5000ms` expires without Undo, merges back into `240px` crimson pill and resets to `idle` after `1200ms`.
- **Accessibility & reduced motion**: `:focus-visible` outer ring (`0 0 0 2px var(--page-bg), 0 0 0 4px var(--danger-bg)`), `aria-live="polite"` announcer, `@media (prefers-reduced-motion: reduce)` disables blur/transition/spin animations.
- **URL query parameters**:
  - `?theme=light|dark`
  - `?state=idle|hold|parting|deleted|restored`
  - `?progress=<0..1>` (fill fraction in `hold`; remaining countdown ring fraction in `deleted`, e.g. `0.77` → `stroke-dashoffset ≈ 33.24`)
  - `?static=1` (freezes timers and renders target state instantaneously for deterministic capture)
