# 7.13 Ending Screen

> Spec 7.13 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Layout boxes: [`layout-map.md`](../layout-map.md).

1. **Purpose:** Displays the run outcome (`WIN`, `BURNOUT`, or `STRANDED`) in a centered modal over a dimmed scene scrim with final stats and a restart trigger.
2. **When to use:** Shown when `game.outcome` is set, after **continue >>** on the [epilogue screen](epilogue-screen.md) (`data-screen="ending"`). The tutorial run has no epilogue and comes here straight from its final result screen.
3. **Anatomy:**
   - **Scrim (`.ending-scrim`):** Box at `layout.screen.{x,y,w,h}`, radius `radius.stage.34`, fill `color.surface.scrim`.
   - **Modal box (`.ending-box`):** Surface `color.surface.card`, text `color.accent.primary`, border `border.width.stage.9` in `color.accent.primary`, radius `radius.stage.44`, padding `space.stage.34` × `space.stage.40`. A flex column: title, text and button keep their size, and the stats take the space left.
   - **Parts:** `.ending-title` (`font.family.display`, `font.size.stage.40`, `font.weight.regular`, `font.line-height.body`, margin `space.stage.18`, `color.status.win`, `shadow.stage.text-md`), `.ending-text` (`color.ink.primary`, `font.size.stage.52`, `font.line-height.tight`, margin `space.stage.18`), `.ending-stats` (a stage scroll area, `7.19`, that scrolls when the stats are taller than the space left) with `.result-line` rows (`color.ink.primary`, `font.size.stage.50`; the last row lists the run's starting conditions), and the buttons in `.ending-actions` (a centred row, gap `space.stage.24`): `ending-btn` (`7.12`), plus a second `ending-btn`, **back to title**, in the tutorial only.
4. **Variants:**
   - `win` (`data-result="win"`): `.ending-title` uses `color.status.win`.
   - `lose` (`data-result="lose"`, `BURNOUT` / `STRANDED`): `.ending-title` uses `color.status.danger`.
5. **States:**
   - `default`: hidden (`display: none` on `.layer-ending`).
   - `selected` (`data-screen="ending"`): layer fades in and `.ending-box` plays `pop` (`motion.duration.normal`, `motion.scale.pop-start` → `motion.scale.rest`).
6. **Behaviour:** Clicking `ending-btn` resets the run and returns to `select-screen`. In the tutorial ([`tutorial-guide.md`](tutorial-guide.md)) it reads **start new game** and starts a normal run, and **back to title** returns to the title; both leave the tutorial. While the ending shows, the turn layer behind it is `inert`, so nothing under the scrim can be focused or clicked.
7. **Accessibility:** `color.ink.primary` body text (`15.38:1`), `ending-title` `win` (`4.52:1`) and `lose` (`4.53:1`), and `ending-btn` (`15.38:1` halo) all pass WCAG AA (`contrast.md`).
8. **Status:** `matches` (`C37`, `C38`, `C39`)

**Copies today:**
- `C37` (`ending-screen`): `src/ui-stage.ts:219`, `stage.css:234`
- `C38` (`ending-scrim`): `src/ui-stage.ts:227`, `stage.css:883`
- `C39` (`ending-box`): `src/ui-stage.ts:220`, `stage.css:892`
