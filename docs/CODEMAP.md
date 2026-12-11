---
type: codemap
audit-id: 2026-12-11-cebf27c
commit: cebf27c
record: "local only (docs/audits/2026-12-11-cebf27c/), not published"
date: 2026-12-11
depth: file
built-by: "Gemini 4 Hydrogen (Antigravity, medium) Orca worker, scoped re-audit"
---

# socsci1-game codemap

Built from audit `2026-12-11-cebf27c` at commit `cebf27c`. To check freshness:
`git diff --name-only cebf27c..HEAD`

> Built from a scoped re-audit (1st scoped record since the `2026-12-11-7cd2d47` full record).
>
> For runtime lifecycle diagrams, game formulas, data models, and build/test recipes, see [DEV_GUIDE.md](DEV_GUIDE.md). For UI component specs, variants, states, and raw values, see [COMPONENTS.md](COMPONENTS.md) and [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## L0 System

**socsci1-game**: Biyahe: Metro Manila commuting game web app (HTML/CSS/TypeScript) with pixel-art scene backdrops, a guided tutorial run, the commuter's thoughts and reactions, an epilogue that tells how each run ended, a Game Information page with character profiles, a changelog page and an archived Python CLI prototype. Entry: `index.html:1` (also `info.html:1`, `changelog.html:1`, `python/main.py:19`).

```mermaid
flowchart TD
  subgraph system["socsci1-game"]
    game-ui
    info-page
    changelog-page
    shared-styles
    engine
    python-prototype
  end
  X1["X1 CHANGELOG.md"]
  X2["X2 fonts/*.ttf"]
  X3["X3 assets/**/*.png"]
  X4["X4 tsconfig.json"]
  X5["X5 Browser APIs"]
  X6["X6 GitHub URLs"]
  X7["X7 Python stdlib"]
  X8["X8 Browser HTML elements"]
  X9["X9 Source pages for fact lines"]

  changelog-page -->|reads| X1
  shared-styles -->|reads| X2
  game-ui -->|reads| X3
  info-page -->|reads| X3
  engine -->|uses| X4
  game-ui -->|uses| X4
  changelog-page -->|uses| X4
  info-page -->|uses| X4
  game-ui -->|calls| X5
  changelog-page -->|calls| X5
  info-page -->|calls| X5
  engine -->|uses| X6
  game-ui -->|uses| X6
  info-page -->|uses| X6
  changelog-page -->|uses| X6
  python-prototype -->|imports| X7
  game-ui -->|renders| X8
  game-ui -->|uses| X9
```

| Outside | Kind | Used by | Type | Evidence | Confidence |
|---|---|---|---|---|---|
| `X1` CHANGELOG.md | file | `changelog-page` | `reads` | `src/changelog.ts:247` | CONFIRMED |
| `X2` fonts/PressStart2P-Regular.ttf & fonts/VT323-Regular.ttf | file | `shared-styles` | `reads` | `base.css:3-13` | CONFIRMED |
| `X3` assets/**/*.png (art in one folder per kind; the repo has 41 files: 19 condition icons, 3 characters, 6 rides and 13 scene backdrops; events still show placeholders) | file | `game-ui`, `info-page` | `reads` | `src/ui-stage.ts:136`, `src/info.ts:171` | CONFIRMED |
| `X4` tsconfig.json (TypeScript ES2020 build to js/) | config | `engine`, `game-ui`, `changelog-page`, `info-page` | `uses` | `tsconfig.json:8-9` | CONFIRMED |
| `X5` Browser DOM, Fetch, URLSearchParams, History, ResizeObserver, Canvas 2D, performance.now APIs | tool | `game-ui`, `changelog-page`, `info-page` | `calls` | `src/ui.ts:7-8`, `src/backdrop.ts:50` | CONFIRMED |
| `X6` GitHub repository and compare/tree URLs (github.com/Dev-020/socsci1-game) | service | `engine`, `game-ui`, `info-page`, `changelog-page` | `uses` | `src/data.ts:81`, `src/changelog.ts:151-159`, `src/ui-stage.ts:1011-1014`, `src/ui-plain.ts:99`, `src/info.ts:336-339` | CONFIRMED |
| `X7` Python standard library (os, sys, copy, random, math, dataclasses, typing) | library | `python-prototype` | `imports` | `python/main.py:6` | CONFIRMED |
| `X8` Browser HTML elements (button, a, h1-h3, p, img, canvas, …) | tool | `game-ui` | `renders` | `src/ui-stage.ts:1009-1015`, `src/backdrop.ts:87` | CONFIRMED |
| `X9` Real-world source pages for the commuter's fact lines (Senate legislative library, NCDA, Wikipedia, news sites, a government accessibility guide); shown as learn more links, never fetched | service | `game-ui` | `uses` | `src/chatter.ts:115-129` | CONFIRMED |

## L1 Subsystems

```mermaid
flowchart TD
  subgraph rank1["Pages & Presentation (rank 1)"]
    subgraph B1_top["B1 Static Web App"]
      game-ui["game-ui ★ ⟳"]
      info-page["info-page ★"]
      changelog-page["changelog-page ★"]
      shared-styles["shared-styles ★ ⟳"]
    end
    subgraph B2_top["B2 Archived Python CLI"]
      python-prototype["python-prototype"]
    end
  end
  subgraph rank2["Engine & Balance (rank 2)"]
    subgraph B1_bot["B1 Static Web App"]
      engine["engine ★"]
    end
  end

  game-ui -->|imports| engine
  game-ui -.->|reads ⟳ Y1| shared-styles
  shared-styles -.->|reads ⟳ Y1| game-ui
  changelog-page -->|imports| engine
  changelog-page -->|reads| shared-styles
  changelog-page -->|imports, renders, calls| game-ui
  info-page -->|imports| engine
  info-page -->|imports, renders, calls| game-ui
  info-page -->|reads| shared-styles
```

| Layer | Unit | Purpose | Marks |
|---|---|---|---|
| Pages & Presentation (rank 1) | `game-ui` | Main game page, UI router, flickering-grid page backdrop (`src/backdrop.ts`, shared across the stage, Game Information and changelog pages), stage and plain screen controllers (including pixel scene backdrops from `src/scenes.ts`, the starting-conditions screen, the title-screen link to the Game Information page and the tutorial run), the tutorial guide, the commuter's line bank and pickers (thoughts, reactions and the run's epilogue), screen text and seed helpers, theme contracts, and game styles | ★ 3/2, ⟳ Y1, ⧉ B1 |
| Pages & Presentation (rank 1) | `info-page` | Standalone Game Information page: a menu, a game data screen listing every character, ride (Bus hidden), random event and starting condition with its stats, read from the game data, and a Characters & Lore hub (one card with a portrait per character) that opens one profile screen per character (profile fields in groups, background and sources, from `src/lore.ts`); character stats cards and profiles link to each other | ★ 0/3, ⧉ B1 |
| Pages & Presentation (rank 1) | `changelog-page` | Standalone changelog page that fetches and renders CHANGELOG.md, using `REPO_URL` from `src/data.ts` for GitHub compare/tree links | ★ 0/3, ⧉ B1 |
| Pages & Presentation (rank 1) | `shared-styles` | Shared @font-face rules, design tokens (including the backdrop grid's tokens and the tutorial guide's layer and ring tokens) and the `.backdrop-grid` fixed canvas rule loaded by every page | ★ 3/1, ⟳ Y1, ⧉ B1 |
| Pages & Presentation (rank 1) | `python-prototype` | Archived CLI commuter simulation prototype | ⧉ B2 |
| Engine & Balance (rank 2) | `engine` | Game rules, balance data, shared app constants (`VERSION`, `REPO_URL`), starting conditions, the tutorial's scripted run and the deterministic seeded roll (`src/game.ts`, `src/data.ts`) | ★ 3/0, ⧉ B1 |

| From | To | Types | Count | Evidence | Confidence | Marks |
|---|---|---|---|---|---|---|
| `game-ui` | `engine` | `imports` | 10 | `src/ui-stage.ts:5` | CONFIRMED | |
| `game-ui` | `shared-styles` | `reads` | 6 | `index.html:8` | CONFIRMED | ⟳ Y1 |
| `changelog-page` | `engine` | `imports` | 1 | `src/changelog.ts:5` | CONFIRMED | |
| `changelog-page` | `shared-styles` | `reads` | 2 | `changelog.html:8` | CONFIRMED | |
| `changelog-page` | `game-ui` | `imports`, `renders`, `calls` | 3 | `src/changelog.ts:4` | CONFIRMED | |
| `info-page` | `engine` | `imports` | 2 | `src/info.ts:8-9` | CONFIRMED | |
| `info-page` | `game-ui` | `imports`, `renders`, `calls` | 4 | `src/info.ts:7` | CONFIRMED | |
| `info-page` | `shared-styles` | `reads` | 2 | `info.html:8` | CONFIRMED | |
| `shared-styles` | `game-ui` | `reads` | 1 | `base.css:246` | CONFIRMED | ⟳ Y1 |

**Boundaries:**

| Id | Kind | Name | Units | Evidence |
|---|---|---|---|---|
| `B1` | deployable | Static Web App (GitHub Pages / local HTTP server) | `game-ui`, `info-page`, `changelog-page`, `engine`, `shared-styles` | `index.html:1, info.html:1, changelog.html:1, tsconfig.json:8-9` |
| `B2` | process | Archived Python CLI Prototype | `python-prototype` | `python/main.py:19-20` |

**Cycles:**

- `Y1` (subsystem): `game-ui` ↔ `shared-styles`.
- `Y2` (file): `base.css` ↔ `stage.css`.
- `Y3` (file): `src/ui-stage.ts` ↔ `src/tutorial.ts`, inside `game-ui`.

`Y1` and `Y2` come from the same two relations. `stage.css` uses `base.css` tokens (`stage.css:38`), and the `.stage` token block in `base.css` is built on `--px`, which only `stage.css` defines (`base.css:244-392`, `stage.css:57`).

In `Y3`, the stage imports and renders the tutorial guide (`src/ui-stage.ts:11`), and the guide imports the stage's `Screen` type back (`src/tutorial.ts:10`). That import is type only, and it is erased from the compiled `js/`, so it makes no cycle at run time.

## L2 Modules

No module units in the record.

## L3 Files

| Unit | Parent | Purpose | Marks |
|---|---|---|---|
| `src/data.ts` | `engine` | Static game balance values and constants (including `VERSION`, `REPO_URL` and `OPTIONS_PER_TURN`), character presets (with `attends: 'school' \| 'work'`), transit options (each with a description for the Game Information page; `offered: false` hides Bus there), the five starting-condition categories (weather first) with their types, a load-time check that no condition removes Walk, events, and the tutorial's scripted run (`TUTORIAL`: character, seed, conditions and the first two turns' rides and events) with its types | ★ 7/0 |
| `src/game.ts` | `engine` | Display-free Game engine class, Taylor-series seededRoll, fare math, energyDrain with condition percentages and flat changes, the starting-condition pick (one seeded roll, purpose 1, over every combination of options), rides removed for the run, offer filtering, the 3-of-the-available offer draw (one seeded roll, purpose 7, over every set of 3; Walk added last when none is affordable), 1-turn undo, and an optional tutorial script that sets the conditions and, for the turns it covers, the rides shown (with fixed km) and the events in place of the rolls | ★ 7/1 |
| `index.html` | `game-ui` | Root HTML document hosting #app and loading base.css, stage.css, and compiled js/ui.js | ★ 0/3 |
| `src/ui.ts` | `game-ui` | Game page entry router switching between stage UI and ?ui=plain wireframe UI; sets the theme-color meta from the backdrop token and starts the flickering backdrop grid for stage mode with the console frame and footnote as its focus box | ★ 1/5 |
| `src/backdrop.ts` | `game-ui` | Flickering-grid page backdrop, display only: prepends a fixed aria-hidden canvas (`.backdrop-grid`) behind every page but `?ui=plain`, reads 9 colour, size, vignette-opacity and timing tokens from `base.css`, draws a vignette of crisp squares (faint inside and near the caller's focus boxes, darker towards the edges) using stateless `seededRoll` from `src/game.ts` (purpose >= 1000) and the URL or entropy seed from `src/format.ts`, flickers a share of squares per tick on `requestAnimationFrame` (paused when hidden or under `prefers-reduced-motion`), and rebuilds on resize, canvas `ResizeObserver` and `fonts.ready`; also exports `boxOf` and `columnOf` focus-box helpers | ★ 3/3 |
| `src/scenes.ts` | `game-ui` | Pixel scene backdrop catalogue and picker, display only: `Scene` contract and `SCENE_BLOCKS` (123), `TITLE_SCENES` (2 pre-run scenes, picked once per page load by `pickTitleScene` via `Math.random`), `SCENES` (weather-keyed pools for `normal`, `rainy` and `sunny`, 11 scenes total), `sceneFile` (`assets/scenes/scene-<id>.png`), `sceneSteps` (frame or pan step count), and `sceneFor` (shuffles the weather pool once per run using stateless `seededRoll` from `src/game.ts` with `SCENE_PURPOSE = 100000+` and steps one scene per turn) | |
| `src/ui-stage.ts` | `game-ui` | Arcade cabinet stage controller managing 8 in-page screens (including pixel scene backdrops picked from `src/scenes.ts` via `setScene` and preloaded via `preloadScene`, offerable ride art preloaded via `preloadRides` and `transportArt`, the starting-conditions reel reveal, a title-screen game info link to info.html, a tutorial button, a title footnote linking to changelog.html and `REPO_URL`, and the epilogue screen between the last result and the ending), animations, swipe loop, the life row with its condition tooltip, the commuter's thought bubble (turn screen) and reaction strip (result screen) with lines from `src/chatter.ts` that cut to two rows and open on hover, focus or tap, a run log of every turn's ride and event (kept by the screens, since the game doesn't keep it; undone with return) for the epilogue, the epilogue line from `src/chatter.ts` typed one character at a time (shown whole at once on a click, Space or Enter, or with reduced motion), theme binding, and the tutorial run (`?tutorial`: starts and ends the guide, plays `TUTORIAL`, skips the epilogue, tells the guide about every render, and gives the ending a back to title button) | ★ 2/9, ⟳ Y3 |
| `src/chatter.ts` | `game-ui` | What the commuter says and the epilogue, display only. The line bank (`CHATTER`) holds line groups for each character, for turn-screen thoughts, result-screen reactions and end-of-run epilogues. A thought or reaction group can be tied to a ride on offer, the ride taken, starting conditions, a low meter, a turn or an event, and some have a real-world source link. An epilogue group is tied to an outcome and can also ask for starting conditions, energy and money left, distance left, the number of turns, rides taken (any, mostly, last), events hit and the number of bad events. The line picker (`pickLine`) narrows reactions to the most specific level that fits, then picks one line by an FNV-1a hash of seed, turn and bubble, never the game's rolls. Turn 1's thought, and any bubble with no fitting line, says the default line. The epilogue picker (`pickEpilogue`) sorts the finished run into bands (`shareBand`, `distanceBand`, `turnsBand`, `badBand`), pools the fitting groups with the top `epilogueScore`, and picks one line by the same hash of seed and turns played; with no fitting line it says the outcome's `EPILOGUE_DEFAULTS` line. It imports only the `Outcome` type from `src/game.ts` | ★ 2/1 |
| `src/tutorial.ts` | `game-ui` | Tutorial guide over the real stage screens, display only: 20 steps (explain then next, or wait for the player to press the highlighted thing) with their wording, a see-through guide bubble that places itself clear of the highlights and collapses to a tab, highlight rings, a dim layer on explanation steps, faded locked cards, a click lock that lets through only what each step allows, and skip tutorial; the scripted run itself is `TUTORIAL` in src/data.ts | ★ 1/5, ⟳ Y3 |
| `src/ui-plain.ts` | `game-ui` | Minimal wireframe UI controller for ?ui=plain rules testing, including `plainName()` (`"PWD student"` for PWD), a starting-conditions list, Game info, changelog and `REPO_URL` source-code links on the select screen, and a run log with the run's epilogue line (the same line the stage shows) under the outcome heading | ★ 1/4 |
| `src/format.ts` | `game-ui` | URL seed parsing, entropySeed generator, peso/signed formatters, event effect formatter, and starting-condition text helpers (effects text, `[work]` and `[income]` wording, category names) | ★ 5/1 |
| `src/theme.ts` | `game-ui` | CharacterTheme contracts (meter styles, optional badge), DEFAULT_THEME, and per-character theme lookup; colours live in CSS, not here | |
| `stage.css` | `game-ui` | 16:9 arcade stage layout, --px scaling, the recessed scene frame and edge rim (`.scene`, `.scene > .imgbox::after`), GPU-stepped pixel scene sprite sheets (`img.scene-art`, `@keyframes scene-step`, frozen under `prefers-reduced-motion`), on-scene drop shadow and colour halo for items over the scene, stepped dark plates behind title menu buttons (`.menu-btn::before`) and ride stats (`.option-stats::before`), solid panel fill on `.panel-btn.begin-btn`, the title-screen tutorial button and game info link (`.tutorial-btn`, `.info-btn`), the ending buttons row, the epilogue layer (`.epilogue-scrim`, `.epilogue-box` with its win or lose border, the typed `.epilogue-text` with a blinking `.epilogue-cursor` while it types, the continue >> `.epilogue-btn` as `position: relative; left: auto`, and a `.visually-hidden` full line for screen readers), animations, the conditions screen reels, the life row and its tooltip (`.life-icon` clipping moved to `.life-icon > .imgbox`), transparent `::after` phone tap areas reading `--size-page-tap-target` on stage controls and links (with `.footnote a` as `inline-block`), the commuter's bubbles (a `.chatter` shell shared by the `.speech` thought bubble and the `.reaction` strip with its tail, the two-row cut and open state, and the `.chatter-source` learn more tag), shorter result boxes that leave room for the reaction strip, stage scroll areas, portrait swipe carousel, pixel-art rendering for the character and ride art (`.card-art`, `.portrait` and `.vehicle` images keep hard edges when scaled; a ride drops its frame and sky box once its art loads), the per-character colour themes (Worker and PWD override the panel, panel-hover and accent tokens on `[data-character]`), and the tutorial guide (`.tut-*` dim layer, rings, bubble and tab, placed over the whole window, styled with `base.css` tokens and sized from `--tut-font`) | ★ 4/1, ⟳ Y2 |
| `style.css` | `game-ui` | Minimal light/dark stylesheet for ?ui=plain mode | |
| `base.css` | `shared-styles` | Shared @font-face declarations, `:root` design tokens (colour including the Worker and PWD theme colours, `--color-surface-backdrop-grid`, `--color-border-error`, darkened `--color-text-footnote` and `--color-theme-worker-edge`, scene recess walls, stepped dark plate fill and on-scene stat/disabled colours, type, spacing, sizes including `--size-page-tap-target`, radii including `--radius-page-pill`, borders including `--border-width-page-4`, breakpoints, motion including the reel timings, `--motion-scene-fps`, the epilogue's typing speed and the backdrop grid's size, gap, vignette-opacity and flicker tokens, the lighter epilogue scrim, the Game Information card band and effect-tag colours, the Characters & Lore portrait sizes and hub card band width, the tutorial guide colours, ring shadows, fade, pulse and `z-index` layer tokens), `.stage`-scoped `--px` tokens (including scene recess/rim, on-scene drop shadow and halo, plate step/pad/fill and scene art/open heights) and the `.backdrop-grid` fixed canvas rule | ★ 10/1, ⟳ Y2 |
| `changelog.html` | `changelog-page` | Standalone scrolling changelog HTML document loading base.css, changelog.css, and compiled js/changelog.js | ★ 0/3 |
| `src/changelog.ts` | `changelog-page` | Fetches CHANGELOG.md, parses Keep a Changelog markdown (building GitHub compare/tree URLs from `REPO_URL` in `src/data.ts`), builds DOM cards safely, and starts the flickering backdrop grid with the `.changelog-page` column as its focus box | |
| `changelog.css` | `changelog-page` | Responsive scrolling document styles (with `.changelog-page` layered above the backdrop grid canvas), version cards, category tags, error card (`--color-border-error`), and collapsible Unreleased section | |
| `info.html` | `info-page` | Standalone Game Information HTML document with three in-page screens (menu, game data with its Terms section, the Characters & Lore hub with its intro line) loading base.css, info.css, and compiled js/info.js; `src/info.ts` adds one profile screen per character and a `.page-footer` after them | ★ 0/3 |
| `src/info.ts` | `info-page` | Game Information page script: builds the character, ride, event and starting-condition cards from src/data.ts (fares through fare() in src/game.ts, effect text through src/format.ts), colours each condition option by its effect kind, builds the Characters & Lore hub cards and one profile screen per character (`info.html#student`, `#worker`, `#pwd`) from `src/lore.ts` with the character's portrait, appends a `.page-footer` linking to `REPO_URL`, links each Game Data character card (id `stats-<slug>`, the PWD titled PWD student) to its profile and back, switches screens on the URL hash, and starts the flickering backdrop grid with the `.info-page` column as its focus box; display only | ★ 1/5 |
| `info.css` | `info-page` | Scrolling Game Information page styles matching the changelog page (with `.info-page` layered above the backdrop grid canvas): menu cards and hub cards (hover lift reading `--space-page-2`), card title bands (character theme colours on character cards), stat lists, effect-coloured option name tags, the Characters & Lore hub and profiles (per-character band and edge colours on `[data-character]`, hub cards with a colour band, framed pixel-art portraits, the profile header and quote, dashed group dividers, profile lists and the links between stats and profiles), and the `.page-footer` GitHub source-code link | |
| `src/lore.ts` | `info-page` | Character profiles and lore keyed by character name, display text only: a CharacterProfile per character (optional nickname, hook, quote, age, school or work, home, daily route, what they carry, a typical day, likes, dislikes, worries) plus background paragraphs and sources; profiles and backgrounds are filled for all three characters, while daily route and sources remain empty and show Coming soon. on the page | |
| `python/main.py` | `python-prototype` | CLI entry point starting GameEngine | |
| `python/engine.py` | `python-prototype` | Python CLI game loop, option selection, event rolls, and win/loss checks | |
| `python/models.py` | `python-prototype` | Python dataclasses and default balance constants for the CLI prototype | |

| From | To | Types | Count | Evidence | Confidence | Marks |
|---|---|---|---|---|---|---|
| `index.html` | `base.css` | `reads` | 1 | `index.html:8` | CONFIRMED | |
| `index.html` | `stage.css` | `reads` | 1 | `index.html:9` | CONFIRMED | |
| `index.html` | `src/ui.ts` | `calls` | 1 | `index.html:13` | CONFIRMED | |
| `src/ui.ts` | `src/ui-plain.ts` | `imports`, `renders` | 2 | `src/ui.ts:4` | CONFIRMED | |
| `src/ui.ts` | `src/ui-stage.ts` | `imports`, `renders` | 2 | `src/ui.ts:5` | CONFIRMED | |
| `src/ui.ts` | `src/backdrop.ts` | `imports`, `renders`, `calls` | 3 | `src/ui.ts:3` | CONFIRMED | |
| `src/ui.ts` | `style.css` | `configures` | 1 | `src/ui.ts:10` | CONFIRMED | |
| `src/ui.ts` | `base.css` | `reads` | 1 | `src/ui.ts:19` | CONFIRMED | |
| `src/backdrop.ts` | `src/game.ts` | `imports` | 1 | `src/backdrop.ts:10` | CONFIRMED | |
| `src/backdrop.ts` | `src/format.ts` | `imports` | 1 | `src/backdrop.ts:11` | CONFIRMED | |
| `src/backdrop.ts` | `base.css` | `reads` | 1 | `src/backdrop.ts:53-62` | CONFIRMED | |
| `src/scenes.ts` | `src/game.ts` | `imports` | 1 | `src/scenes.ts:8` | CONFIRMED | |
| `src/ui-stage.ts` | `src/data.ts` | `imports` | 1 | `src/ui-stage.ts:5` | CONFIRMED | |
| `src/ui-stage.ts` | `src/game.ts` | `imports` | 1 | `src/ui-stage.ts:7` | CONFIRMED | |
| `src/ui-stage.ts` | `src/format.ts` | `imports` | 1 | `src/ui-stage.ts:9` | CONFIRMED | |
| `src/ui-stage.ts` | `src/theme.ts` | `imports` | 1 | `src/ui-stage.ts:10` | CONFIRMED | |
| `src/ui-stage.ts` | `base.css` | `reads` | 1 | `src/ui-stage.ts:42` | CONFIRMED | |
| `src/ui-stage.ts` | `stage.css` | `reads`, `configures` | 3 | `src/ui-stage.ts:410` | CONFIRMED | |
| `src/ui-stage.ts` | `src/scenes.ts` | `imports`, `calls` | 6 | `src/ui-stage.ts:13` | CONFIRMED | |
| `src/ui-stage.ts` | `src/tutorial.ts` | `imports`, `renders` | 3 | `src/ui-stage.ts:11` | CONFIRMED | ⟳ Y3 |
| `src/ui-stage.ts` | `src/chatter.ts` | `imports`, `calls` | 4 | `src/ui-stage.ts:12` | CONFIRMED | |
| `src/tutorial.ts` | `src/data.ts` | `imports` | 1 | `src/tutorial.ts:6-7` | CONFIRMED | |
| `src/tutorial.ts` | `src/game.ts` | `imports` | 1 | `src/tutorial.ts:8` | CONFIRMED | |
| `src/tutorial.ts` | `src/format.ts` | `imports` | 1 | `src/tutorial.ts:9` | CONFIRMED | |
| `src/tutorial.ts` | `src/ui-stage.ts` | `imports` | 1 | `src/tutorial.ts:10` | CONFIRMED | ⟳ Y3 |
| `src/tutorial.ts` | `stage.css` | `configures` | 1 | `src/tutorial.ts:481-482` | CONFIRMED | |
| `src/ui-plain.ts` | `src/data.ts` | `imports` | 1 | `src/ui-plain.ts:3-4` | CONFIRMED | |
| `src/ui-plain.ts` | `src/game.ts` | `imports` | 1 | `src/ui-plain.ts:5-6` | CONFIRMED | |
| `src/ui-plain.ts` | `src/format.ts` | `imports` | 1 | `src/ui-plain.ts:7` | CONFIRMED | |
| `src/ui-plain.ts` | `src/chatter.ts` | `imports`, `calls` | 2 | `src/ui-plain.ts:8-9` | CONFIRMED | |
| `src/chatter.ts` | `src/game.ts` | `imports` | 1 | `src/chatter.ts:11` | CONFIRMED | |
| `src/game.ts` | `src/data.ts` | `imports` | 1 | `src/game.ts:4-25` | CONFIRMED | |
| `src/format.ts` | `src/data.ts` | `imports` | 1 | `src/format.ts:3-4` | CONFIRMED | |
| `stage.css` | `base.css` | `reads` | 1 | `stage.css:38` | CONFIRMED | ⟳ Y2 |
| `style.css` | `base.css` | `reads` | 1 | `style.css:7` | CONFIRMED | |
| `base.css` | `stage.css` | `reads` | 1 | `base.css:246` | CONFIRMED | ⟳ Y2 |
| `changelog.html` | `base.css` | `reads` | 1 | `changelog.html:8` | CONFIRMED | |
| `changelog.html` | `changelog.css` | `reads` | 1 | `changelog.html:9` | CONFIRMED | |
| `changelog.html` | `src/changelog.ts` | `calls` | 1 | `changelog.html:26` | CONFIRMED | |
| `src/changelog.ts` | `src/backdrop.ts` | `imports`, `renders`, `calls` | 3 | `src/changelog.ts:4` | CONFIRMED | |
| `src/changelog.ts` | `src/data.ts` | `imports` | 1 | `src/changelog.ts:5` | CONFIRMED | |
| `changelog.css` | `base.css` | `reads` | 1 | `changelog.css:10` | CONFIRMED | |
| `info.html` | `base.css` | `reads` | 1 | `info.html:8` | CONFIRMED | |
| `info.html` | `info.css` | `reads` | 1 | `info.html:9` | CONFIRMED | |
| `info.html` | `src/info.ts` | `calls` | 1 | `info.html:84` | CONFIRMED | |
| `src/info.ts` | `src/backdrop.ts` | `imports`, `renders`, `calls` | 3 | `src/info.ts:7` | CONFIRMED | |
| `src/info.ts` | `src/data.ts` | `imports` | 1 | `src/info.ts:8-9` | CONFIRMED | |
| `src/info.ts` | `src/format.ts` | `imports` | 1 | `src/info.ts:10` | CONFIRMED | |
| `src/info.ts` | `src/game.ts` | `imports` | 1 | `src/info.ts:11` | CONFIRMED | |
| `src/info.ts` | `src/lore.ts` | `imports` | 1 | `src/info.ts:12` | CONFIRMED | |
| `info.css` | `base.css` | `reads` | 1 | `info.css:10` | CONFIRMED | |
| `python/main.py` | `python/engine.py` | `imports` | 1 | `python/main.py:7` | CONFIRMED | |
| `python/engine.py` | `python/models.py` | `imports` | 1 | `python/engine.py:12-21` | CONFIRMED | |

## L4 Symbols

Omitted: the map's depth is `file`. The record also holds 120 `symbol` units (UI components including `plainName` on the plain page, the pixel scene backdrop catalogue and helpers, the ride art preloader and path helper, the flickering backdrop grid helpers, the epilogue screen, the Game Information page's cards, character profile screens and `pageFooter`, the tutorial's steps and guide, and the commuter's line bank, pickers and epilogue types); [COMPONENTS.md](COMPONENTS.md) lists the UI components they make up.

## Not shown

- **G1 (`js/`):** Compiled ES module output emitted by `tsc` from `src/`. It is left out so the `src/` units aren't listed twice. `index.html:13`, `changelog.html:26` and `info.html:84` map directly to `src/ui.ts`, `src/changelog.ts` and `src/info.ts`, `js/changelog.js` imports `js/data.js` for `REPO_URL`, `js/ui-stage.js` imports `js/scenes.js`, `js/tutorial.js` and `js/chatter.js`, `js/scenes.js` imports `js/game.js`, `js/ui-plain.js` imports `js/chatter.js`, and `js/ui.js`, `js/info.js` and `js/changelog.js` import `js/backdrop.js` the same way. The type-only imports (from `src/tutorial.ts` to `src/game.ts` and `src/ui-stage.ts`, the `Outcome` type `src/chatter.ts` takes from `src/game.ts`, the `ChatterContext`, `Line` and `RunStep` types the screens take from `src/chatter.ts`, the `Scene` type `src/ui-stage.ts` takes from `src/scenes.ts`, the `CharacterLore` type `src/info.ts` takes from `src/lore.ts`, and the `Character`, `Offer` and `TurnReport` types `src/ui-plain.ts` takes from `src/data.ts` and `src/game.ts`) are erased there, so `js/chatter.js` imports nothing.
- **G2 (page hyperlinks):** These HTML `<a href>` links are page navigation, not imports or calls:
  - between the game and the changelog (`src/ui-stage.ts:1009-1010`, `src/ui-plain.ts:99`, `changelog.html:14`);
  - between the game and the Game Information page (`src/ui-stage.ts:242-243`, `src/ui-plain.ts:98`, `info.html:14`);
  - between the Game Information screens: a hub card to its profile (`src/info.ts:201`), a profile back to the hub (`src/info.ts:284`) and to the character's stats (`src/info.ts:302`), and a stats card to the profile (`src/info.ts:72`).

  They are left out of the dependency edges, so the cycle checks show only module and style coupling. The source-code links go to GitHub (`X6`), and the commuter's learn more links go to outside pages (`X9`).
- **G3 (`module level`):** `src/` and `python/` are flat, with no `module` units, so central units and cycles were counted at `subsystem` and `file` level only.
- **G4 (UI lens):** The UI lens (component status, raw style values, UI findings) wasn't re-run in this scoped structure audit.
- **G5 (`assets/`):** The repository has 41 art files:
  - 19 condition icons in `assets/conditions/<category>/`, one for each starting-condition option, at the paths `src/ui-stage.ts:136` builds;
  - 3 characters in `assets/characters/` (Student, Worker and PWD), at the paths `src/ui-stage.ts:131` builds for the stage and `src/info.ts:171` builds for the Game Information portraits;
  - 6 rides in `assets/transport/` (Jeepney, Train, Motorcycle, Car, Walk and Tricycle), at the paths `src/ui-stage.ts:139,230,862` build;
  - 13 scene backdrops in `assets/scenes/` (2 title, 4 normal, 3 rainy and 4 sunny), matching every entry in `TITLE_SCENES` and `SCENES` via `sceneFile` (`src/scenes.ts:54`).

  `src/ui-stage.ts` also asks for event art (`:895`), which isn't in the repository yet, so event boxes still show placeholder labels. `transport-bus.png` is also absent, and `src/ui-stage.ts` does not ask for it (Bus is never offered, and `preloadRides()` skips it at `:147`). `X3` stands for the whole folder; no relation is drawn to single images.
- **G6 (class-name and data-attribute coupling):** Only custom-property references and imports are recorded as relations. But the TypeScript files also set class names and `data-*` attributes that the stylesheets select on (for example `src/ui-stage.ts:87,95,1027-1030`, `src/info.ts:59,147,335` for `.page-footer` styled at `info.css:488-506`, `data-character` at `src/info.ts:202,279`, which `info.css:329-342` selects for the character colours, and `.backdrop-grid` at `src/backdrop.ts:88`, which `base.css:396-404` styles), and query selectors to find DOM targets (`src/tutorial.ts:91-268` for highlight targets, and `src/ui.ts:30-31`, `src/info.ts:346`, `src/changelog.ts:277` for the backdrop grid's focus boxes). `stage.css:254` also repeats `SCENE_BLOCKS` (`src/scenes.ts:21`) as the literal `123`. So the fan-in of `base.css`, `stage.css`, `style.css`, `changelog.css` and `info.css` is understated, and so is how closely `src/tutorial.ts` follows the stage's markup.
- **G7 (`src/chatter.ts` and `src/scenes.ts` hand-kept keys):** `src/chatter.ts` names rides, starting-condition options, events and characters as plain strings (`src/chatter.ts:134-624`), not by import from `src/data.ts`, and `src/scenes.ts` keys its `SCENES` weather pools (`normal`, `rainy`, `sunny` at `src/scenes.ts:30-48`) by plain string the same way. So no edge is drawn from `src/chatter.ts` or `src/scenes.ts` to `src/data.ts`. Every string matches `src/data.ts` at this commit, and the bad-event list (`src/chatter.ts:106-112`) is every event but Clear Traffic Flow. The chatter wording, the low-meter share (`src/chatter.ts:104`), the epilogue's band edges (`src/chatter.ts:682-709`) and scene dimensions/focus are content or layout, not structure, so they were not judged.
- **L2 Modules** and **L4 Symbols** (beyond `file` depth).
