# 7.20 Game Information Page

> Spec 7.20 of the [Commuter Game design system](../../DESIGN_SYSTEM.md).

1. **Purpose:** Responsive reference page (`info.html`) listing every character, ride, random event and starting condition with its stats, plus the characters' background and lore. It never shows odds or counts of combinations, and it doesn't explain how to play beyond its Terms section.
2. **When to use:** Opened from the title screen's game info button (`info-btn`, see [`title-screen.md`](title-screen.md)) and the plain view's link. Uses `base.css` + `info.css` only.
3. **Anatomy:**
   - **Shell:** the changelog page's shell (`space.page.changelog-max`, padding, body type, `.back-link`, `.page-title`, `.page-intro`; see [`changelog-page.md`](changelog-page.md)).
   - **Menu screen:** two `.menu-card` links (Game Data, Characters & Lore): `color.surface.card`, `border.width.page.3` `color.ink.primary`, `radius.page.12`, `shadow.page.card`; title in `font.family.display` `font.size.page.18`.
   - **Game Data screen (`#data`):** `.screen-back`, `.screen-title` (`font.family.display`, `font.size.page.22`), `.jump-links` (`color.accent.primary`), then five `.info-section`s (`#terms`, `#characters`, `#rides`, `#events`, `#conditions`) with `.section-title` (`font.family.display`, `font.size.page.20`).
   - **Cards:** `.info-card` (same surface, border, radius and shadow as the menu cards); `.card-title` (`font.family.display`, `font.size.page.16`); `.stats` label/value grid (`color.text.muted` labels, `color.ink.primary` values); condition options in `.option-list` with dashed `color.border.subtle` dividers and `.option-effects` in `color.text.muted`.
   - **Character cards:** the name sits on a band in the character's theme fill (`color.surface.panel`, `color.theme.worker.panel`, `color.theme.pwd.panel`).
   - **Characters & Lore screen (`#lore`):** `.screen-back`, `.screen-title`, then one character card each with Background, Commuting in Metro Manila and Sources (`.item-link`), or "Coming soon." while `src/lore.ts` is empty.
4. **Variants:** `character-{student,worker,pwd}`. Below `breakpoint.page.mobile` (`480px`) the stats stack label over value and type scales down (`font.size.page.18–20`).
5. **States:** one screen visible at a time, chosen by the URL hash (none = menu; `#lore`; `#data` or any of its section ids = Game Data scrolled to that section); `hover`/`focus` on links and menu cards (`color.accent.primary`); the menu cards' hover lift is off under `prefers-reduced-motion`.
6. **Behaviour:** Rides marked `offered: false` in `src/data.ts` (Bus) appear nowhere on the page. `src/info.ts` builds the cards from `src/data.ts` (fares through `fare()` in `src/game.ts`, effect lines through `src/format.ts`) and `src/lore.ts`, so the page always matches the game. On a hash change, focus moves to the new screen or section (`tabindex="-1"`), so keyboard and screen-reader users aren't left on a hidden link. Display only.
7. **Accessibility:** All pairs pass (`contrast.md`, `info.css` rows), including ink on each character band (`4.91:1`, `6.02:1`, `5.13:1` vs `4.5:1`).
8. **Status:** built in #006 (`C59`, planned until the next audit).
