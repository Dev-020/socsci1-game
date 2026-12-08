# 7.24 Backdrop Grid

> Spec 7.24 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Added in #024.

1. **Purpose:** A faint grid of small squares on the page backdrop that flicker at random and darken towards the edges of the window (a vignette), so the backdrop frames what the player is reading.
2. **When to use:** Behind the game (`index.html`, stage version only), Game Information (`info.html`) and Changelog (`changelog.html`). **Not** in the plain version (`?ui=plain`), which has no design by intent.
3. **Anatomy:**
   - **Canvas (`.backdrop-grid`):** one `<canvas>`, the first child of `<body>`, `position: fixed; inset: 0; z-index: 0; pointer-events: none`, `aria-hidden="true"`. The orange backdrop and its glow show through it. Each page's content sits above it: the stage's `#app` is fixed and comes later in the page; `.info-page` and `.changelog-page` get `position: relative; z-index: 1`.
   - **Squares:** `color.surface.backdrop-grid` (`#d28222`), each `size.backdrop-grid.square` wide with `space.backdrop-grid.gap` between them. Both are unitless wireframe units: one unit is the window's longer side ÷ 1920, rounded to whole device pixels (square at least 1).
   - **Focus boxes:** what the vignette fades away from. On the game page, the console frame (`.frame`) stretched down over the footnote (`.footnote`). On Game Information and Changelog, the text column (`.info-page`, `.changelog-page`), measured sideways only, so it holds however the page scrolls.
4. **Variants:** None per page or character; every page uses the same tokens. The grid doesn't change with the character themes.
5. **States:**
   - **Opacity range per square:** with `t` the eased distance to the nearest focus box (`smoothstep` over `size.backdrop-grid.vignette` wireframe units; 0 inside a box, 1 at the end of the ramp), a square's highest opacity is `opacity.backdrop-grid.max` + (`opacity.backdrop-grid.max-edge` − `max`) × `t`, and its lowest is `opacity.backdrop-grid.min-edge` × `t`. Each new opacity is any value in that range.
   - **Reduced motion** (`prefers-reduced-motion: reduce`): the grid is drawn once and stays still. Switching the setting while the page is open starts or stops the flicker.
   - **Broken or missing tokens:** no grid at all (the page is unaffected).
6. **Behaviour:**
   - Every `motion.backdrop-grid.tick` (`100ms`), about `motion.backdrop-grid.flicker` × tick of the squares (3%) are **picked** and given a new opacity; only those are redrawn. Each square changes on average every `1 / flicker` seconds (3.3 s). The tick doesn't depend on the screen's refresh rate; after a hidden tab or a slow frame it catches up by at most one tick.
   - **Randomness:** every number comes from the game's `seededRoll` (`src/game.ts`), which keeps no state, so the grid can never change a run. The seed is the page's `?seed=` when it has one (a seed link repeats the grid too), otherwise a random one per page load. The grid's purpose numbers start at 1000, clear of the game's.
   - **Rebuilds** (new sizes, new focus boxes, new pattern) on a window resize, when the canvas changes size without one (a page's scrollbar appearing), and once the fonts have loaded.
7. **Accessibility:** Decorative and hidden from screen readers; takes no clicks, taps or focus. **Rule:** anything with text or borders drawn straight on the backdrop must sit inside a focus box, so it's always on squares no darker than `opacity.backdrop-grid.max`. `contrast.md` checks every backdrop pair again on that darkest square (`color.surface.backdrop-grid` at `opacity.backdrop-grid.max` over `color.surface.backdrop`); all pass. The footnote keeps its line's height when empty (`min-height: 1lh`) so its box is right on every screen. The tutorial bubble may sit over the orange outside the frame: its 86%-white fill keeps its faintest text at `5.51:1` and its border at `3.12:1` even over a fully opaque square.
8. **Status:** `planned` (new in #024; gets its `C` id at the next UI audit).

**Tokens:**

| Token | Value | Meaning |
|---|---|---|
| `color.surface.backdrop-grid` | `#d28222` | Square colour (same value as `color.stat.money-edge`, kept separate) |
| `size.backdrop-grid.square` | `4` | Square size, in wireframe units |
| `space.backdrop-grid.gap` | `2` | Gap between squares, in wireframe units |
| `opacity.backdrop-grid.max` | `0.3` | Highest opacity inside and next to a focus box |
| `opacity.backdrop-grid.max-edge` | `1` | Highest opacity at the end of the ramp |
| `opacity.backdrop-grid.min-edge` | `0` | Lowest opacity at the end of the ramp (0: no floor) |
| `size.backdrop-grid.vignette` | `160` | Ramp length from a focus box, in wireframe units |
| `motion.backdrop-grid.flicker` | `0.3` | Chance per second that a square changes |
| `motion.backdrop-grid.tick` | `100ms` | How often squares are picked and redrawn |

**Copies today:** `src/backdrop.ts` (`startBackdropGrid`, `boxOf`, `columnOf`), started from `src/ui.ts`, `src/info.ts` and `src/changelog.ts`; `.backdrop-grid` in `base.css`.
