# 7.22 Reaction Strip

> Spec 7.22 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Layout boxes: [`layout-map.md`](../layout-map.md). Shares its shell, clamp and **learn more...** tag with the speech bubble ([`7.9`](speech-bubble.md)).

1. **Purpose:** Shows the commuter's reaction to the ride just taken and to any event, from the character's `reaction` lines in `src/chatter.ts`, or the default line *"saan kaya ako sasakay..?"* when none fits.
2. **When to use:** `data-screen="result"` only, under the result boxes (`7.8`).
3. **Anatomy:**
   - **Strip box (`.reaction`):** the shared `.chatter` shell. Left edge `layout.turn-content.x`, bottom edge 465 above the stage bottom (resting on the panel's top edge), as wide as its line (`max-content`), from `300` (room for the tail and the tag) up to `1220`, minimum height `106`; anchored at its bottom edge so it grows upward when opened. Padding `space.stage.6` × `space.stage.24`; `font.size.stage.40`, `font.line-height.tight`, left-aligned.
   - **Tail (`.reaction::before` / `::after`):** a downward triangle on the bottom edge pointing at the portrait. The outer triangle is `color.accent.primary`; an inner `color.surface.card` triangle covers the border above it, so the outline runs unbroken into the tail.
   - **Text (`.chatter-text`):** clamped to two rows with an ellipsis.
   - **Learn more tag (`.chatter-source`):** the same pill as `7.9`, on the strip's top border, right-aligned, when the line has a source.
4. **Variants:**
   - `.is-small`: `font.size.stage.34`, when the line doesn't fit two rows at 40.
   - `.has-source`: as `7.9`.
5. **States:** `default`, `clamped` and `expanded` as in `7.9` (it opens upward over the result boxes); `hidden` on every other screen. It enters with the result boxes' `pop` animation (`motion.duration.normal`).
6. **Behaviour:** As `7.9`. It doesn't cover **continue >>** or **<< return**. Which line shows: an event line if an event fired; otherwise lines for the chosen ride in these conditions, for low energy or money, or for this exact turn; otherwise the ride's own lines and general lines together. The pick is seeded by the run and turn, so a replayed turn says the same thing.
7. **Accessibility:** As `7.9`. In page order it follows the result boxes, so a screen reader reads the numbers first.
8. **Status:** `matches` (`C61`)

**Copies today:**
- `C61` (`reaction`): `src/ui-stage.ts`, `stage.css:1184`
