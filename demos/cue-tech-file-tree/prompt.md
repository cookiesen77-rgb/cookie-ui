# Inline File Tree Explorer (`cue-tech-file-tree`)

Build a standalone, zero-dependency single-file HTML demo implementing a dual-pane inline file tree explorer with hierarchical vertical indent guides, git status indicators, live search highlighting, inline creation and rename with validation, context menu, drag-and-drop reparenting, delete-with-undo recovery bar, and a synchronized syntax-tinted code preview pane with changed-line diff highlights. Technique inspired by Cue's Inline File Tree Explorer (`https://www.cuedesign.space/?c=cue301`); code written from scratch.

## 1. Visual Intent & Core Technique
A dense, tactile developer workspace encased in a concentric rounded black outer shell (`border-radius: 30px`, `padding: 10px`) holding two rounded inner cards (`border-radius: 22px`, `gap: 10px`):
- **Left Tree Pane (`460×580px`)**: project header with live git change count and 3 toolbar buttons (New file, New folder, Collapse/Expand all), recessed search input with match count and `<mark>` match highlighting, scrollable tree list with pixel-aligned 1px vertical indent guides (`17px, 33px, 49px`), muted mono file extensions, collapsed folder item counts, `M`/`A` git status tags, hover/selection `...` menu button, inline rename/create input with duplicate validation, floating Undo recovery bar, and bottom keyboard shortcut hint rail.
- **Right Preview Pane (`590×580px`)**: mono breadcrumb trail, file metadata strip with amber/green change summary, and recessed code viewer (`border-radius: 16px`) showing line numbers, muted comments, brighter keywords, and amber left-bar diff highlights on modified lines.

## 2. Fonts & Gates
- Load **Inter** (`400;500;600`) and **JetBrains Mono** (`400;500;600`) via Google Fonts (`preconnect` + `display=swap`):
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap`
- UI stack: `'Inter', system-ui, -apple-system, sans-serif`; Mono stack: `'JetBrains Mono', ui-monospace, monospace`. Do not declare any extra unloaded font families.
- Use clean semantic CSS custom property names (`--stage-bg`, `--shell-bg`, `--pane-bg`, `--surface`, `--surface-sel`, `--fg-hi`, `--fg-body`, `--fg-soft`, `--fg-dim`, `--accent`, `--mod`, `--add`, `--danger`).

## 3. Themes & Exact Palette
Dark theme is the primary presentation (`:root, html[data-theme="dark"]`); support `@media (prefers-color-scheme: light)` (when `data-theme` is unset) and explicit `?theme=dark|light`:

- **Dark theme**:
  - Stage bg: `#3a3a3c`, Shell bg: `#000000`, Pane bg: `#141416`, Recessed surface (search & code): `#1c1c1e`, Selected row / menu / undo bar: `#2c2c2e`
  - High text: `#ffffff`, On-high (Undo pill text): `#000000`, Body text: `#d1d1d6`, Soft (icons & code): `#8e8e93`, Dim (extensions, guides text, comments, footer): `#5a5a5f`, Indent guide line: `#26262a`
  - Accent blue: `#0a84ff`, Accent tint: `rgba(10, 132, 255, 0.13)`
  - Modified amber: `#ffb020`, Added green: `#30d158`, Danger red: `#ff453a`
  - Code base: `#8e8e93`, Code keywords: `#d1d1d6`
- **Light theme**:
  - Stage bg: `#dcdce1`, Shell bg: `#f2f2f7`, Pane bg: `#ffffff`, Recessed surface: `#f2f2f7`, Selected / menu / undo bar: `#ececf1`
  - High text: `#000000`, On-high: `#ffffff`, Body text: `#3a3a3c`, Soft: `#6e6e73`, Dim: `#7c7c82`, Indent guide line: `#e0e0e5`
  - Accent blue: `#0a6cff`, Accent tint: `rgba(10, 108, 255, 0.1)`
  - Modified amber: `#d98a00`, Added green: `#28a745`, Danger red: `#e5372d`
  - Code base: `#6e6e73`, Code keywords: `#1c1c1e`

## 4. Layout & Exact Geometry
- **Page**: `min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--stage-bg); padding: 32px 16px;`
- **Outer Shell (`.explorer-shell`)**: `position: relative; width: 100%; max-width: 1080px; height: 600px; background: var(--shell-bg); border-radius: 30px; padding: 10px; display: grid; grid-template-columns: minmax(0, 460px) minmax(0, 1fr); gap: 10px;`
  - At `1280×800` and `1440×900`: shell is `1080×600`, left tree pane `460×580`, right preview pane `590×580`.
- **Mobile (`@media (max-width: 720px)`)**: page `padding: 20px 10px`, shell `grid-template-columns: minmax(0, 1fr)`, `.preview-pane { display: none; }` (zero horizontal overflow at `390×844`).
- **Left Tree Pane**: `background: var(--pane-bg); border-radius: 22px; padding: 14px 8px 8px; display: flex; flex-direction: column; min-height: 0; position: relative;`
  - **Header**: `padding: 2px 8px 12px; gap: 6px; display: flex; align-items: center;`
    - Repo title: `kestrel-ui` (`14px` w500 `var(--fg-hi)`), subtitle: `6×6px` green dot + `main · 3 changes` (`10.5px` w500 mono `var(--fg-dim)`, `margin-top: 3px`).
    - Three `30×30px` (`border-radius: 9px`) toolbar icon buttons (`15×15px` 1.6px stroke SVGs): New file, New folder, Collapse all.
  - **Search bar**: `margin: 0 4px 8px; height: 36px; border-radius: 12px; background: var(--surface); padding: 0 12px; gap: 8px;` with `14×14px` search SVG, `<input placeholder="Search files">` (`13px`), live match counter (`10.5px` mono), and clear `×` button. Focus ring: `inset 0 0 0 1.5px var(--accent)`.
  - **Rows (`role="tree"`)**: each row `height: 30px; display: flex; align-items: center; gap: 7px; padding-right: 8px; border-radius: 9px; font-size: 13px; position: relative;`
    - Depth `d` left padding: `10 + d * 16` px (`10px, 26px, 42px, 58px`).
    - Vertical 1px indent guides at `left: 17 + k * 16` px (`17px, 33px, 49px`) for `k = 0..d-1`.
    - Folder rows have `14px` chevron (`rotate(-90deg)` when shut, `0.2s cubic-bezier(0.22,1,0.36,1)`), `16px` folder SVG, `500` weight `var(--fg-hi)` name, and collapsed child count in `10.5px` mono.
    - File rows have `16px` file SVG, stem name + muted extension (`9.5px` mono `var(--fg-dim)`), optional `M`/`A` status (`600 10.5px` mono), and `22×22px` `...` menu button (visible on row hover, selected, or `:focus-within`).
    - Selected row: `background: var(--surface-sel); color: var(--fg-hi);`
  - **Footer hint**: `padding: 8px 8px 2px; min-height: 26px; font: 500 10.5px var(--mono); color: var(--fg-dim);` reading `↑↓ move · ←→ fold · F2 rename · ⌫ delete`.
- **Right Preview Pane**: `background: var(--pane-bg); border-radius: 22px; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px;`
  - Breadcrumb (`11px` w500 mono `var(--fg-dim)`, final segment `<b>` in `var(--fg-hi)`): `src › blocks › core › Action.tsx`
  - Meta line (`10.5px` w500 mono `var(--fg-dim)`, `gap: 6px 16px`): `tsx · 15 lines · 0.4 KB` + amber `M · 2 lines changed`
  - Code container: `background: var(--surface); border-radius: 16px; padding: 14px 0; font: 400 12px/1.75 var(--mono); flex: 1; overflow: auto;`
  - Each code line: `padding: 0 18px; display: flex; gap: 18px; white-space: pre;` with right-aligned `18px` line number (`.ln`, `opacity: 0.7`). Changed lines get `background: color-mix(in srgb, var(--mod) 8%, transparent); box-shadow: inset 2px 0 0 var(--mod);`.

## 5. Exact Initial Tree & Selected Code Content (15 Visible Default Rows)
1. `assets` (folder, collapsed, 2 children: `brand.svg`, `grid.svg`)
2. `src` (folder, expanded)
3. `  routes` (folder, collapsed, 2 children: `shell.tsx`, `home.tsx` [status `M`])
4. `  blocks` (folder, expanded)
5. `    core` (folder, expanded)
6. `      Action.tsx` (**initially selected**, status `M`, changed lines `6` and `12`, `0.4 KB`, 15 lines):
```tsx
// Compact action control with three visual tones
import { forwardRef } from "react";

type ActionProps = {
  tone?: "solid" | "outline" | "quiet";
  scale?: "sm" | "md" | "lg";
  busy?: boolean;
};

export const Action = forwardRef<HTMLButtonElement, ActionProps>(
  ({ tone = "solid", scale = "md", busy, ...rest }, ref) => (
    <button ref={ref} data-scale={scale} data-tone={tone}
      aria-busy={busy} {...rest} />
  )
);
```
7. `      Panel.tsx`
8. `      Field.tsx`
9. `    BottomBar.tsx`
10. `    Banner.tsx`
11. `    TabStrip.tsx`
12. `  state` (folder, collapsed, 3 children: `useKeys.ts`, `useTree.ts` [status `A`], `useToast.ts`)
13. `  theme` (folder, collapsed, 2 children: `tokens.css`, `reset.css`)
14. `package.json`
15. `README.md`

## 6. Interactive Features & URL Parameters
- **Full CRUD & navigation**: Click folders to toggle, click files to preview, search filters with `<mark>` match highlights & auto-expansion, New file / New folder inline creation, `...` / right-click context menu (`Rename F2`, `Copy path`, divider, `Delete ⌫`), inline rename with duplicate/empty validation, delete with bottom `Undo` recovery bar (`40px` tall, white pill `Undo` button), drag-and-drop move with rotated `-2deg` floating ghost pill and blue `.is-drop` folder highlight, and full keyboard tree control (`↑↓`, `←→`, `F2`, `Backspace`/`Delete`, `/`, `Escape`).
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` disables animations and transitions.
- **URL parameters**: `?theme=dark|light`, `?search=<q>`, `?menu=1`, `?rename=1`, `?deleted=1`, `?static=1`.
