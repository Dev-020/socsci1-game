---
type: component-list
audit-id: 2026-12-11-e4d976a
commit: e4d976a
record: "local only (docs/audits/2026-12-11-e4d976a/), not published"
date: 2026-12-11
design-system: { path: "docs/DESIGN_SYSTEM.md", last-reviewed: 2026-12-11 }
built-by: "a local generator script (not published)"
---

# socsci1-game components

Built from audit `2026-12-11-e4d976a` at commit `e4d976a` (82 built components across `stage.css`, `style.css`, `changelog.css`, and `info.css`, 0 planned). Full structured fields (`uses`, `variants`, `states`, `props`, `raw-values`) live in [`docs/components.json`](components.json).

**How to look one up:**
```sh
grep -n '"id": "C12"' docs/components.json
```

**To check freshness:**
```sh
git diff --name-only e4d976a..HEAD -- src/ index.html info.html changelog.html stage.css style.css changelog.css info.css base.css
```

**Raw values:** 11 distinct raw values outside `base.css` tokens in audit `2026-12-11-e4d976a` at `e4d976a` (see `raw-values` on entries in `docs/components.json`).

## Built

<!-- generated:index -->
| Id | Name | Kind | Path | Status | Spec |
|---|---|---|---|---|---|
| C48 | `changelog-page` | screen | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C62 | `conditions-screen` | screen | `src/ui-stage.ts` | matches | [conditions-screen.md](design-system/components/conditions-screen.md) |
| C37 | `ending-screen` | screen | `src/ui-stage.ts` | matches | [ending-screen.md](design-system/components/ending-screen.md) |
| C66 | `epilogue-screen` | screen | `src/ui-stage.ts` | matches | [epilogue-screen.md](design-system/components/epilogue-screen.md) |
| C59 | `game-info-page` | screen | `info.html` | drifts | [info-page.md](design-system/components/info-page.md) |
| C43 | `plain-outcome-screen` | screen | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C42 | `plain-play-screen` | screen | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C41 | `plain-select-screen` | screen | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C71 | `profile-screen` | screen | `src/info.ts` | matches | [info-page.md](design-system/components/info-page.md) |
| C12 | `select-screen` | screen | `src/ui-stage.ts` | matches | [select-screen-and-character-card.md](design-system/components/select-screen-and-character-card.md) |
| C8 | `title-screen` | screen | `src/ui-stage.ts` | matches | [title-screen.md](design-system/components/title-screen.md) |
| C15 | `turn-screen` | screen | `src/ui-stage.ts` | matches | [turn-screen.md](design-system/components/turn-screen.md) |
| C52 | `category-block` | composite | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C14 | `character-card` | composite | `src/ui-stage.ts` | matches | [select-screen-and-character-card.md](design-system/components/select-screen-and-character-card.md) |
| C60 | `character-theme-variants` | composite | `src/theme.ts` | matches | [DESIGN_SYSTEM.md#5-themes](DESIGN_SYSTEM.md#5-themes) |
| C78 | `cond-tip` | composite | `src/ui-stage.ts` | matches | [life-row.md](design-system/components/life-row.md) |
| C79 | `condition-card` | composite | `src/ui-stage.ts` | matches | [conditions-screen.md](design-system/components/conditions-screen.md) |
| C39 | `ending-box` | composite | `src/ui-stage.ts` | matches | [ending-screen.md](design-system/components/ending-screen.md) |
| C68 | `epilogue-box` | composite | `src/ui-stage.ts` | matches | [epilogue-screen.md](design-system/components/epilogue-screen.md) |
| C55 | `error-card` | composite | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C70 | `hub-card` | composite | `src/info.ts` | drifts | [info-page.md](design-system/components/info-page.md) |
| C72 | `info-card` | composite | `src/info.ts` | matches | [info-page.md](design-system/components/info-page.md) |
| C63 | `life-row` | composite | `src/ui-stage.ts` | drifts | [life-row.md](design-system/components/life-row.md) |
| C22 | `option` | composite | `src/ui-stage.ts` | matches | [transit-option-card.md](design-system/components/transit-option-card.md) |
| C21 | `options` | composite | `src/ui-stage.ts` | matches | [transit-option-card.md](design-system/components/transit-option-card.md) |
| C81 | `plain-conditions` | composite | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C82 | `plain-epilogue` | composite | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C27 | `portrait` | composite | `src/ui-stage.ts` | matches | [bottom-panel.md](design-system/components/bottom-panel.md) |
| C61 | `reaction` | composite | `src/ui-stage.ts` | matches | [reaction-strip.md](design-system/components/reaction-strip.md) |
| C24 | `result-event` | composite | `src/ui-stage.ts` | matches | [result-boxes.md](design-system/components/result-boxes.md) |
| C23 | `result-move` | composite | `src/ui-stage.ts` | matches | [result-boxes.md](design-system/components/result-boxes.md) |
| C4 | `scene` | composite | `src/ui-stage.ts` | drifts | [scene.md](design-system/components/scene.md) |
| C1 | `stage` | composite | `src/ui-stage.ts` | matches | [console-shell.md](design-system/components/console-shell.md) |
| C65 | `tutorial-guide` | composite | `src/tutorial.ts` | drifts | [tutorial-guide.md](design-system/components/tutorial-guide.md) |
| C51 | `unreleased-card` | composite | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C6 | `vehicle` | composite | `src/ui-stage.ts` | matches | [scene.md](design-system/components/scene.md) |
| C50 | `version-card` | composite | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C20 | `weather-box` | composite | `src/ui-stage.ts` | matches | [scene.md](design-system/components/scene.md) |
| C49 | `back-link` | primitive | `changelog.html` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C69 | `backdrop-grid` | primitive | `src/backdrop.ts` | matches | [backdrop-grid.md](design-system/components/backdrop-grid.md) |
| C76 | `begin-btn` | primitive | `src/ui-stage.ts` | matches | [conditions-screen.md](design-system/components/conditions-screen.md) |
| C58 | `Browser <a> (stage footnote)` | primitive | — | matches | [footnote.md](design-system/components/footnote.md) |
| C46 | `Browser <button> (plain offer)` | primitive | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C47 | `Browser HTML elements (button, a, h1, h2, p — plain UI)` | primitive | — | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C73 | `char-portrait` | primitive | `src/info.ts` | matches | [info-page.md](design-system/components/info-page.md) |
| C53 | `code-inline` | primitive | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C29 | `commuter-badge` | primitive | `src/ui-stage.ts` | matches | [bottom-panel.md](design-system/components/bottom-panel.md) |
| C56 | `compare-link` | primitive | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C35 | `continue-btn` | primitive | `src/ui-stage.ts` | matches | [stage-buttons.md](design-system/components/stage-buttons.md) |
| C16 | `distance-label` | primitive | `src/ui-stage.ts` | matches | [distance-track.md](design-system/components/distance-track.md) |
| C17 | `distance-track` | primitive | `src/ui-stage.ts` | matches | [distance-track.md](design-system/components/distance-track.md) |
| C40 | `ending-btn` | primitive | `src/ui-stage.ts` | matches | [stage-buttons.md](design-system/components/stage-buttons.md) |
| C38 | `ending-scrim` | primitive | `src/ui-stage.ts` | matches | [ending-screen.md](design-system/components/ending-screen.md) |
| C34 | `energy-bar` | primitive | `src/ui-stage.ts` | matches | [meters.md](design-system/components/meters.md) |
| C32 | `energy-value` | primitive | `src/ui-stage.ts` | matches | [meters.md](design-system/components/meters.md) |
| C77 | `epilogue-btn` | primitive | `src/ui-stage.ts` | matches | [epilogue-screen.md](design-system/components/epilogue-screen.md) |
| C67 | `epilogue-scrim` | primitive | `src/ui-stage.ts` | matches | [epilogue-screen.md](design-system/components/epilogue-screen.md) |
| C18 | `flag-end` | primitive | `src/ui-stage.ts` | matches | [distance-track.md](design-system/components/distance-track.md) |
| C19 | `flag-now` | primitive | `src/ui-stage.ts` | matches | [distance-track.md](design-system/components/distance-track.md) |
| C7 | `footnote` | primitive | `src/ui-stage.ts` | matches | [footnote.md](design-system/components/footnote.md) |
| C2 | `frame` | primitive | `src/ui-stage.ts` | matches | [console-shell.md](design-system/components/console-shell.md) |
| C9 | `game-title` | primitive | `src/ui-stage.ts` | matches | [title-screen.md](design-system/components/title-screen.md) |
| C5 | `imgbox` | primitive | `src/ui-stage.ts` | matches | [scene.md](design-system/components/scene.md) |
| C75 | `info-btn` | primitive | `src/ui-stage.ts` | matches | [title-screen.md](design-system/components/title-screen.md) |
| C54 | `item-link` | primitive | `src/changelog.ts` | matches | [changelog-page.md](design-system/components/changelog-page.md) |
| C3 | `knob` | primitive | `src/ui-stage.ts` | matches | [console-shell.md](design-system/components/console-shell.md) |
| C11 | `menu-btn` | primitive | `src/ui-stage.ts` | matches | [stage-buttons.md](design-system/components/stage-buttons.md) |
| C33 | `money-bar` | primitive | `src/ui-stage.ts` | matches | [meters.md](design-system/components/meters.md) |
| C31 | `money-value` | primitive | `src/ui-stage.ts` | matches | [meters.md](design-system/components/meters.md) |
| C26 | `panel` | primitive | `src/ui-stage.ts` | matches | [bottom-panel.md](design-system/components/bottom-panel.md) |
| C44 | `plain-bar` | primitive | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C45 | `plain-report` | primitive | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C28 | `player-name` | primitive | `src/ui-stage.ts` | matches | [bottom-panel.md](design-system/components/bottom-panel.md) |
| C57 | `restart` | primitive | `src/ui-plain.ts` | matches | [plain-ui.md](design-system/components/plain-ui.md) |
| C36 | `return-btn` | primitive | `src/ui-stage.ts` | matches | [stage-buttons.md](design-system/components/stage-buttons.md) |
| C13 | `select-heading` | primitive | `src/ui-stage.ts` | matches | [select-screen-and-character-card.md](design-system/components/select-screen-and-character-card.md) |
| C25 | `speech` | primitive | `src/ui-stage.ts` | matches | [speech-bubble.md](design-system/components/speech-bubble.md) |
| C64 | `stage-scroll` | primitive | `src/ui-stage.ts` | matches | [stage-scroll.md](design-system/components/stage-scroll.md) |
| C30 | `stat-label` | primitive | `src/ui-stage.ts` | matches | [bottom-panel.md](design-system/components/bottom-panel.md) |
| C10 | `tagline` | primitive | `src/ui-stage.ts` | matches | [title-screen.md](design-system/components/title-screen.md) |
| C80 | `title-btn` | primitive | `src/ui-stage.ts` | matches | [tutorial-guide.md](design-system/components/tutorial-guide.md) |
| C74 | `tutorial-btn` | primitive | `src/ui-stage.ts` | matches | [title-screen.md](design-system/components/title-screen.md) |
<!-- /generated:index -->

## Planned

None.

## Removed

None.

## Not shown

- **G4 (`src/ui-stage.ts` and `src/tutorial.ts` runtime style mutations):** Dynamic runtime `style` mutations (`flagNow.style.left`, `moneyFill.style.width`, `energySegs[i].style.width`, scene CSS vars, reel strip transform, tutorial bubble/dim coordinates) compute layout percentages and positions at runtime; not tokenizable CSS values.
- **G5 (`style.css` dark-mode token overrides):** Runtime media query `@media (prefers-color-scheme: dark)` (`style.css:5-13`) switches `--color-plain-*` aliases at browser paint time.
- **G6 (Compiled `js/` directory):** `js/` is `tsc` build output from `src/` and excluded from unit analysis per scope.
- **G7 (CSS `linear-gradient` angle literals):** `90deg` gradient direction in `stage.css:93,105` is geometric angle syntax rather than a design token.
