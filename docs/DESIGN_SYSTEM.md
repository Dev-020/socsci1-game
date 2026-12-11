# Design System — Biyahe

> **Follows:** `convention/design-system` 0.1.0, split with `docs/design-system/` (§10, 2026-11-19) from scoped re-audit `2026-11-22-a161d07`. Tokens, outlines, focus behaviour, and near-miss alignments applied in `a161d07` (#013); the accepted contrast gaps are listed in §9.

**Read this first, then only what the task needs:**

| For | Read |
|---|---|
| Current values | [`base.css`](../base.css) `:root` |
| Component look & rules | [`design-system/components/`](design-system/components/) (§7) |
| Component code locations | [`docs/components.json`](components.json) / [`docs/COMPONENTS.md`](COMPONENTS.md) |
| Stage boxes & alignments | [`design-system/layout-map.md`](design-system/layout-map.md) |
| Flow, swipe, new parts | [`design-system/patterns.md`](design-system/patterns.md) |
| Art asset slots & sizes | [`design-system/asset-slots.md`](design-system/asset-slots.md) (generated) |
| Decisions & approvals | [`design-system/decisions.md`](design-system/decisions.md) |
| Contrast ratios | [`design-system/contrast.md`](design-system/contrast.md) (generated) |

## 1. Header

| Field | Value |
|---|---|
| Owner | SOCSCI1 capstone group; approver: Dev (adapts Canva designs for web; deliberate differences go in the decision log, not drift). |
| Source of truth | `base.css` `:root` for values; this doc and `docs/design-system/` for roles, rules and specs. Canva is an input, imported by the approver. |
| Token file | `base.css` (CSS custom properties) |
| Platforms | `web (HTML, CSS, TypeScript)` |
| Started from | `existing code` (re-audited at `a161d07`) |
| Status | `active` |
| Code cited at | `a161d07` |
| Last reviewed | 2026-11-22 |

**Naming rule.** Names are platform-neutral, lowercase, dot-separated: `category.role[.variant][.state]`. CSS replaces dots with hyphens with a `--` prefix (`color.text.primary` ↔ `--color-text-primary`).

## 2. Principles

1. **Arcade cabinet around a 16:9 canvas.** Stage UI fits 1920 × 1080, scaling via `--px: calc(100cqw / 1920)` inside safe areas (`patterns.md`). Wins over viewport tweaks, except the portrait swipe row.
2. **One place for each value.** Visual values live in `base.css` `:root`, separate from rules (`src/game.ts`), balance (`src/data.ts`), and display (`src/ui*.ts`).
3. **Two size scales, never mixed.** Stage UI uses `N * var(--px)` (`*.stage.*`); standalone pages (`changelog.css`, `style.css`) use `px`/`rem` (`*.page.*`). Wins over forcing cabinet sizing onto pages.
4. **Plain mode stays unstyled chrome.** `?ui=plain` uses system type and light/dark tokens for rules testing. Wins over stage parity.
5. **Readable contrast & visible focus.** Text and meaningful borders meet WCAG 2.2 AA (outlined stage text uses high-contrast halos per WCAG note 5), keyboard focus uses each button's hover effect without clipping boxes, and color never stands alone.

## 3. Tokens: colour, typography and spacing

**Tiers.** Two tiers only: primitives (`neutral.white`, `neutral.black`) and semantic tokens; no component tier. Values live only in `base.css`.

<!-- generated:token-names -->
| Family | Names |
|---|---|
| `neutral.*` | white, black |
| `color.surface.*` | backdrop, backdrop-glow, backdrop-grid (`#d28222`, §7.24), panel, panel-hover, card, disabled, placeholder, scrim, scrim-soft, code, subtle, subtle-hover |
| `color.console.*` | frame (`#d90058`), frame-light, frame-dark, knob |
| `color.scene.*` | sky-top, sky-bottom, wall-top (`#4a0f33`), wall-left (`#6e1647`), plate (`rgb(0 0 0 / 0.15)`, one layer of a plate) (§7.2) |
| `color.accent.*` | primary (`#6500b6`) |
| `color.ink.*` | primary |
| `color.text.*` | inverse, footnote (`#713b00`), muted, disabled, disabled-on-scene (`#b9b0c4`) |
| `color.link.*` | subtle, hover |
| `color.border.*` | disabled, subtle, error (`#c5004f`, the changelog's error card on the backdrop) |
| `color.mask.*` | opaque |
| `color.fill.*` | meter-track, hover-light, badge |
| `color.shadow.*` | frame-glow |
| `color.theme.*` | worker-panel (`#c39b6a`), worker-panel-hover (`#cfaf88`), worker-edge (`#6b6247`), pwd-panel (`#fb6070`), pwd-panel-hover (`#fc808d`), pwd-edge (`#c2095a`) (§5) |
| `color.tutorial.*` | dim, ring, ring-edge, glow, bubble (§7.21) |
| `color.stat.*` | money, money-edge, money-edge-deep (`#7b4700`), energy, energy-edge, energy-edge-deep (`#415e2f`), km-on-scene (`#b9c6ff`), uses-on-scene (`#dcbcff`) |
| `color.track.*` | bar (`#e24e58`), pole (`#a57a45`) |
| `color.surface.card-band` | `#ffdcaf` (backdrop mixed 50% with white): default title band on Game Information cards |
| `color.effect.*` | positive.{bg,text,border} (= `color.status.added.*`), negative.{bg,text,border} (= `color.status.removed.*`), mixed.{bg,text,border} (= `color.status.changed.*`), neutral.{bg,text,border} (`#efeef3`, `#4a4659`, `color.border.subtle`): coloured name tags on starting-condition options |
| `color.status.*` | danger (`#ed002d`), win (`#2f8800`), added.{bg,text,border}, changed.{bg,text,border}, fixed.{bg,text,border}, removed.{bg,text,border} |
| `color.plain.*` | text, muted, line (`#919191`), bg, fill (plus `.dark` overrides; line-dark `#636363`) |
| `font.family.*` | body, display, plain, mono |
| `font.weight.*` | regular, bold |
| `font.letter-spacing.*` | tight |
| `font.line-height.*` | tight, snug, heading, body, relaxed, stage.{47, 50, 53} |
| `font.size.stage.*` | 24, 30, 34, 38, 40, 42, 46, 48, 50, 52, 58, 62, 74, 78, 88, 110 |
| `font.size.page.*` | 11, 12, 14, 16, 18, 20, 22, 24, 26 |
| `space.stage.*` | 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 34, 40, 54, 62, 160, pill-gap |
| `space.page.*` | 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 48, plain-max, changelog-max |
| `radius.stage.*` | 8, 10, 16, 24, 30, 34, 38, 44, 48, 62, 65 |
| `radius.page.*` | 4, 8, 12, pill (`999px`) |
| `border.width.stage.*` | 3, 4, 5, 7, 8, 9, 10, 12 |
| `border.width.page.*` | 1, 2, 3, 4, band (`12px`, a hub card's character band) |
| `size.stage.*` | scrollbar (stage scroll area, §7.19) |
| `size.page.*` | portrait-hub (`96px`), portrait-profile (`160px`): character portraits on the Game Information page (#020); tap-target (`24px`): the smallest tap area a stage control gets on a phone, through a transparent `::after` (WCAG 2.2 SC 2.5.8, #033) |
| `shadow.stage.*` | text-sm, text-outline-ink, text-outline-ink-thin, text-outline-money-edge, text-outline-energy-edge, text-md, text-lg, text-xl, frame-bevel, frame-glow, knob-bevel |
| `shadow.page.*` | card |
| `shadow.tutorial.*` | ring (`0 0 6px 2px` glow + inset `2px` ring edge), ring-pulse (`0 0 18px 8px` glow + inset `2px` ring edge, the pulse keyframe) (§7.21) |
| `z.tutorial.*` | backdrop (`1000`), ring (`1001`), top (`1002`) (§7.21) |
| `breakpoint.*` | page.mobile (`480px`), stage.portrait (`700px`) |
| `motion.*` | scene-fps (`3`, a number: scene frames or pan steps a second), duration.{fast,normal,slow,none,drive,epilogue-char,reel-spin-up,reel-spin,reel-stop,tutorial-pulse}, delay.{swipe-settle,reel-hold,reel-stagger}, rate-reel, timeout.move, lift.{card,option}, scale.{hover,pop-start,rest}, backdrop-grid.{flicker,tick} (§7.24) |
| `opacity.*` | disabled, visible, tutorial-faded, backdrop-grid.{max,max-edge,min-edge} (§7.24) |
| `size.backdrop-grid.*`, `space.backdrop-grid.*` | square, vignette; gap: unitless wireframe units read by `src/backdrop.ts` (§7.24) |
| Scene (#025, §7.2) | `size.stage.scene-wall`, `size.stage.scene-rim`, `opacity.scene-rim.{outer,inner}`, `shadow.on-scene.drop`, `size.on-scene.halo`, `opacity.on-scene-halo.{inner,outer}`, `size.scene-plate.step`, `pad.scene-plate.{x,y}`, `pad.stats-plate.x`, `fill.scene-plate` |
| `layout.*` | scene-art.h (`768`), scene-open.h (`440`), screen.{x,y,w,h}, panel-col.x, panel-row-top.y, stat-bar.{x,w}, stat-money.y, stat-energy.y, stat-life.y, btn.h, turn-content.x |
<!-- /generated:token-names -->

## 4. Tokens: other

Radius, border, shadow, breakpoint (`700px` portrait; `480px` mobile), opacity, and shared `layout.*` tokens appear in §3. One-off stage coordinates live in [`layout-map.md`](design-system/layout-map.md) without tokens; stacking uses DOM order (except the tutorial guide's `z.tutorial.*` tokens). The other exceptions: the backdrop grid's canvas (`z-index: 0`) with the content pages' columns above it (`z-index: 1`), §7.24; and on the scene (§7.2), the edge rim (`z-index: 1` inside the picture), the plates (`z-index: -1` inside their text's box, which sets `isolation: isolate` so they stay above the scene) and the ride pill above its stats plate (`z-index: 1`).

The tutorial guide (§7.21) sits outside `.stage` in three fixed layers above the rest of the page: `z.tutorial.backdrop` (`1000`) for the dimming scrim (`.tut-dim`) on explanation steps; `z.tutorial.ring` (`1001`) for the pulsing highlight ring (`.tut-ring`), above the scrim so the target stands out; and `z.tutorial.top` (`1002`) for the guide bubble (`.tut-bubble`) and its collapsed tab (`.tut-tab`), so text and controls are never covered by the ring or its glow.

## 5. Themes

**Rule:** Themes override semantic tokens only and carry their own WCAG AA contrast checks.
- **Stage default:** `base.css` + `DEFAULT_THEME` (`src/theme.ts:16-23`), holding `id`, `name`, `energyBarStyle`, and `moneyDisplayStyle` (colour overrides live in the `stage.css:11-32` `[data-character]` blocks).
- **Plain UI:** Light (`style.css:1-3`) and `@media (prefers-color-scheme: dark)` (`style.css:5-13`) using `color.plain.*` tokens.
- **Student, Worker, PWD (#007, from the team's Canva mockups):** each theme overrides three tokens on `.stage[data-character]` and `body[data-character]` (`stage.css:11-32`): `color.surface.panel`, `color.surface.panel-hover` and `color.accent.primary`. Everything drawn with them follows (panel, ride pills, frames, life icons, tooltip, speech bubble, reaction strip, result box, placeholder labels, scrollbar thumb). The console frame, sky, knobs, track and meters stay shared. Meter styles and badges stay at `DEFAULT_THEME` (`src/theme.ts:25-41`).

  | Theme | Fill | Hover | Edge |
  |---|---|---|---|
  | Student | `color.surface.panel` (`#a783c5`, the default) | `#b898d3` | `color.accent.primary` (`#6500b6`) |
  | Worker | `color.theme.worker-panel` (`#c39b6a`) | `#cfaf88` | `color.theme.worker-edge` (`#6b6247`) |
  | PWD | `color.theme.pwd-panel` (`#fb6070`) | `#fc808d` | `color.theme.pwd-edge` (`#c2095a`) |

  The select cards (`.card-1`, `.card-2`) use the same theme tokens. Hover shades are the fill mixed with about 20% white.
- **`CharacterTheme` (`src/theme.ts:8-14`):** `id`, `name`, `energyBarStyle` (`segmented`/`continuous`), `moneyDisplayStyle` (`bar`/`digital`), `badgeLabel?`.

**Adding a theme:** (1) add `CHARACTERS` entry (`src/data.ts`); (2) register in `CHARACTER_THEMES` (`src/theme.ts`); (3) add `.stage[data-character="<slug>"]` overrides in `stage.css`; (4) supply `assets/characters/character-<slug>.png`.

## 6. Motion

| What moves | Tokens | Where |
|---|---|---|
| Hover & focus lift / scale | `motion.duration.fast`, `motion.lift.{card,option}`, `motion.scale.hover` | `stage.css:441,551,830` |
| Layer fade & modal pop | `motion.duration.normal`, `motion.scale.{pop-start,rest}`, `opacity.visible` | `stage.css:1892-1916` |
| Flag, money, energy bars | `motion.duration.slow` | `stage.css:790,1095,1117` |
| Vehicle drive & fallback | `motion.duration.drive`, `motion.timeout.move` | `stage.css:1903-1905`, `src/ui-stage.ts:22` |
| Portrait swipe settle | `motion.delay.swipe-settle` | `src/ui-stage.ts:23` |
| Backdrop grid flicker | `motion.backdrop-grid.{tick,flicker}` | `src/backdrop.ts` (§7.24); still under reduced motion |
| Scene clips and pans | `motion.scene-fps` | `stage.css` `scene-step` (§7.2); still under reduced motion |

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` sets `transition-duration: var(--motion-duration-none) !important` and `animation-duration: var(--motion-duration-none) !important` (`stage.css:1379-1384`).

## 7. Components

82 built components (`C1`–`C82`, 0 planned; see [`COMPONENTS.md`](COMPONENTS.md) for current match/drift status). Button states: `hover` and `focus` (`:focus-visible` shares the button's hover effect with `outline: none` at `stage.css:86-88`; portrait `.option:not(:disabled):focus-visible` keeps its lift), `disabled` (`not-allowed`, `stage.css:82-84`).

| § | Spec | `C` IDs |
|---|---|---|
| 7.1 | [Console shell](design-system/components/console-shell.md) | C1–C3 |
| 7.2 | [Scene & weather](design-system/components/scene.md) | C4–C6, C20 |
| 7.3 | [Title screen](design-system/components/title-screen.md) | C8–C10 |
| 7.4 | [Select & cards](design-system/components/select-screen-and-character-card.md) | C12–C14 |
| 7.5 | [Turn screen](design-system/components/turn-screen.md) | C15 |
| 7.6 | [Distance track](design-system/components/distance-track.md) | C16–C19 |
| 7.7 | [Transit options](design-system/components/transit-option-card.md) | C21, C22 |
| 7.8 | [Result boxes](design-system/components/result-boxes.md) | C23, C24 |
| 7.9 | [Speech bubble](design-system/components/speech-bubble.md) | C25 |
| 7.10 | [Bottom panel](design-system/components/bottom-panel.md) | C26–C30 |
| 7.11 | [Meters](design-system/components/meters.md) | C31–C34 |
| 7.12 | [Stage buttons](design-system/components/stage-buttons.md) | C11, C35, C36, C40 |
| 7.13 | [Ending screen](design-system/components/ending-screen.md) | C37–C39 |
| 7.14 | [Footnote](design-system/components/footnote.md) | C7, C58 |
| 7.15 | [Plain UI](design-system/components/plain-ui.md) | C41–C47, C57 |
| 7.16 | [Changelog page](design-system/components/changelog-page.md) | C48–C56 |
| 7.17 | [Conditions screen](design-system/components/conditions-screen.md) | C62, C76, C79 (built) |
| 7.18 | [Life row & tooltip](design-system/components/life-row.md) | C63, C78 (built) |
| 7.19 | [Stage scroll area](design-system/components/stage-scroll.md) | C64 (built) |
| 7.20 | [Game Information page](design-system/components/info-page.md) | C59, C70–C73 (built), C75 `info-btn` |
| 7.21 | [Tutorial guide](design-system/components/tutorial-guide.md) | C65, C80 (built), C74 `tutorial-btn` |
| 7.22 | [Reaction strip](design-system/components/reaction-strip.md) | C61 (built) |
| 7.23 | [Epilogue screen](design-system/components/epilogue-screen.md) | C66–C68, C77 (built) |
| 7.24 | [Backdrop grid](design-system/components/backdrop-grid.md) | C69 (built, #024) |

## 8. Patterns

- [`layout-map.md`](design-system/layout-map.md): stage boxes (`a161d07`), layout tokens, resolved near-misses (`U4 = 0`).
- [`patterns.md`](design-system/patterns.md): `--px` scaling, safe areas, flow, swipe row, `.imgbox`, adding components.
- [`asset-slots.md`](design-system/asset-slots.md): 49 art slots in folders by kind (13 of them pixel-filtered scenes), 2× PNG sizes, transparency, scene safe area (approved 2026-11-21; scenes #025).

## 9. Accessibility

WCAG 2.2 AA: 4.5:1 text (3:1 headings `font.size.stage >= 48` or `font.size.page >= 24px`); 3:1 UI edges; 2.4.7 focus visible via hover effect (no outline box); reduced motion honored; color never alone. Outlined text uses its halo as ground (`contrast.md`, including each theme's own pairs). Every pair on the backdrop is also checked on the backdrop grid's darkest square near content (§7.24).

**Remaining failing pairs (16 of 157 in `contrast.md`; all accepted or exempt):**

| Group | Failing pairs (`ratio` / `needs`) | Status |
|---|---|---|
| `panel-text` (5) | `color.text.inverse` on `.card-0` (`3.14`), `.card-1` (`2.56`), `.card-2` (`3.00`), `.option-pill` (`3.14`), `.unreleased-badge` (`3.14` vs `4.5`) | Accepted by owner 2026-11-21 (`.card-1` was `2.48` before #007) |
| `themes` (4) | `.option-pill` label in white on the Worker (`2.56`) and PWD (`3.00` vs `4.5`) fills; theme edge on its own panel fill (portrait, panel buttons, life icons, badge, speech borders): Worker (`2.37`), PWD (`2.01` vs `3.0`) | Accepted by owner 2026-11-30 (#007): the first matches the accepted panel-text gap, the second is drawn that way in the mockups. (The Worker `.imgbox-label` gap closed when the Worker edge went to `#766d51`, 2026-12-07; it is `#6b6247` since #024, which also raises its own-panel ratio to `2.37`.) |
| `meters` (5) | `.money-bar` border (`1.04`), `.money-fill` (`2.14`), `.energy-seg` border (`1.53`), `.energy-seg` fill (`2.26`), continuous `.energy-bar` border (`1.53` vs `3.0`) | Accepted by owner 2026-11-21 |
| `disabled` (2) | `.option:disabled .option-pill` (`2.60`), `.option:disabled .option-line` (`4.22` vs `4.5`) | WCAG 1.4.3 disabled-control exempt |

## 10. Changes and decision log

Owner approves changes; retired tokens are deleted or `deprecated`. Log: [`decisions.md`](design-system/decisions.md). Exceptions: one-off coords (`layout-map.md`), viewport bounds (`100dvh`, `177.78vh`).
