# 7.23 Epilogue Screen

> Spec 7.23 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Layout boxes: [`layout-map.md`](../layout-map.md). Comes before the [ending screen](ending-screen.md) (`7.13`).

1. **Purpose:** Tells the story of how the run ended, in one line from the character's `epilogue` lines in `src/chatter.ts`, before the run results.
2. **When to use:** `data-screen="epilogue"`, after **continue >>** on the last `result` screen of a run that ended (win, burnout or stranded). The tutorial run skips it and goes straight to the ending screen.
3. **Anatomy:**
   - **Scrim (`.epilogue-scrim`):** box at `layout.screen.{x,y,w,h}`, radius `radius.stage.34`, fill `color.surface.scrim-soft`: lighter than the ending's, so the panel and its final meters stay readable under it.
   - **Box (`.epilogue-box`):** `300, 160, 1320 ×` at least `330`, growing with its line; a four-row line and the button still end above the panel (top `595`). Surface `color.surface.card`, text `color.ink.primary`, border `border.width.stage.7`, radius `radius.stage.34`, padding `space.stage.34` × `space.stage.40`. A flex column with gap `space.stage.18`: the text takes the space, the button sits at the bottom right. Focusable (`tabindex="0"`); keyboard focus shows a `border.width.stage.4` `color.ink.primary` outline (offset `space.stage.6`), because the box has no hover effect to reuse.
   - **Text (`.epilogue-text`):** `font.size.stage.52`, `font.line-height.snug`, left-aligned. Up to four rows (about 220 characters). The typed part (`.epilogue-typed`) and the cursor are `aria-hidden`; a visually hidden copy of the whole line (`.visually-hidden`) is what screen readers read.
   - **Cursor (`.epilogue-cursor`):** a block `▌` in `color.accent.primary`, blinking (`motion.duration.slow`, stepped) while the line types.
   - **Button (`.epilogue-btn`):** **continue >>**, a `panel-btn` (`7.12`, `C35` look) placed in flow at the box's bottom right. Hover and focus fill `color.surface.panel-hover`, because the panel buttons' light hover doesn't show on white.
4. **Variants:**
   - `win` (`data-result="win"`): border `color.status.win`.
   - `lose` (`data-result="lose"`, burnout and stranded): border `color.status.danger`.
5. **States:**
   - `hidden`: on every other screen (`display: none` on `.layer-epilogue`).
   - `typing` (`.is-typing`): the line appears one character every `motion.duration.epilogue-char`, with the cursor showing.
   - `done`: the whole line shows; the cursor is hidden.
   - The layer fades in (`fade`, `motion.duration.normal`) and the box plays `pop`.
6. **Behaviour:** A click or tap anywhere on the stage while the line types, or Space / Enter on the box, shows the whole line at once (like skipping the condition reels). **continue >>** works at any time and opens the ending screen, which is unchanged. The box takes focus when the screen opens; Tab reaches **continue >>**. Under reduced motion the whole line shows at once. The turn layer behind it is `inert`, and its options, speech bubble, result boxes, reaction strip and panel buttons are hidden.
7. **Accessibility:** `color.ink.primary` on `color.surface.card` (`15.38:1`). The win and lose borders are measured against the white box (`4.52:1`, `4.53:1`); against the pale sky under the light scrim they're about `2.2:1`, and so is the white box itself (`2.03:1`). That edge isn't required by WCAG 1.4.11, because the box is a text container, not a control: what the player acts on passes (the **continue >>** border `9.42:1` on white, its label `15.38:1` on its halo, the focus outline `7.58:1` on the scrim). A darker scrim would close the gap but the owner asked for a light one. The line is read once, whole, from the visually hidden copy.
8. **Status:** `planned` (`C66`, `C67`, `C68`); built in #017.

**Copies today:**
- `C66` (`epilogue-screen`): `src/ui-stage.ts`, `stage.css` (`.layer-epilogue`)
- `C67` (`epilogue-scrim`): `src/ui-stage.ts`, `stage.css` (`.epilogue-scrim`)
- `C68` (`epilogue-box`): `src/ui-stage.ts`, `stage.css` (`.epilogue-box`, `.epilogue-text`, `.epilogue-cursor`, `.epilogue-btn`)
