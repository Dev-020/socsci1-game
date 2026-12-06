# 7.9 Speech Bubble

> Spec 7.9 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Layout boxes: [`layout-map.md`](../layout-map.md). Shares its shell, clamp and **learn more...** tag with the reaction strip ([`7.22`](reaction-strip.md)).

1. **Purpose:** Shows the commuter's thought for this turn: a line from the character's line bank (`src/chatter.ts`), or the opener *"saan kaya ako sasakay..?"* on turn 1 and whenever no line fits.
2. **When to use:** `data-screen="turn"`. Hidden on `moving` and `result`, where `continue-btn` and `return-btn` take its slot.
3. **Anatomy:**
   - **Shared shell (`.chatter`):** surface `color.surface.card`, text `color.accent.primary`, border `border.width.stage.7` in `color.accent.primary`, radius `radius.stage.34`, flex box centring the text.
   - **Bubble box (`.speech`):** box `1290, 640, 390 × 160` (minimum height `space.stage.160`), anchored at its top edge so it grows downward into the empty panel slot when opened (the longest line still ends inside the panel); padding `space.stage.10` × `space.stage.20`; `font.size.stage.48`, `font.line-height.snug`, centred text.
   - **Text (`.chatter-text`):** clamped to two rows with an ellipsis.
   - **Learn more tag (`.chatter-source`):** a link pill sitting on the bubble's top border, right-aligned at `space.stage.24`. Text **learn more...** in `font.size.stage.30`, `font.line-height.tight`, `color.accent.primary` on `color.surface.card`; border `border.width.stage.4` in `color.accent.primary`, radius `radius.stage.16`, padding `space.stage.2` × `space.stage.12`. Underlined on hover and focus. Only on sourced lines.
4. **Variants:**
   - `.is-small`: `font.size.stage.40`, when the line doesn't fit two rows at 48.
   - `.has-source`: shows the tag and adds top padding `space.stage.18` so an opened bubble clears it.
5. **States:**
   - `default`: up to two rows, the whole line visible.
   - `clamped` (`.is-clamped`): the line still runs past two rows at the small size; it is cut with "…" and the cursor turns to `help`.
   - `expanded` (`.is-expanded`): the clamp lifts and the bubble grows downward over the panel to show the whole line (same width, `z-index` 6, under the condition tooltip).
   - `hidden` (`moving`, `result`): `display: none`.
6. **Behaviour:** Like the condition tooltips (`7.18`): hover or keyboard focus opens a clamped bubble, and moving away or blurring closes it; a tap or click (or Enter / Space) pins it open, and a second tap, a tap elsewhere or Escape closes it. A bubble whose line fits isn't interactive. The tag opens the source in a new tab (`target="_blank"`, `rel="noopener"`) without toggling the bubble. Changing screens closes it.
7. **Accessibility:** The full line is always in the page; the clamp is visual only, so screen readers read all of it. A clamped bubble is focusable (`tabindex="0"`) and reports `aria-expanded`. The tag is a real link named "learn more (opens in a new tab)". Text (`color.accent.primary` on `color.surface.card`, `9.42:1`), tag border on card and bubble border (`color.accent.primary` on `color.surface.panel`, `3.00:1`) pass WCAG AA (`contrast.md`).
8. **Status:** `matches` (`C25`)

**Copies today:**
- `C25` (`speech`): `src/ui-stage.ts`, `stage.css:752`
- Shared shell and tag (`.chatter`, `.chatter-source`): `stage.css:686`, `stage.css:720`
