# Biyahe

**Biyahe** is a Metro Manila commuting game built with raw HTML, CSS, and TypeScript (no frameworks, no npm packages) for a SOCSCI1 capstone. You pick one of three characters — the **Student**, the **Worker**, or the **PWD student** — and try to travel 20 km without running out of energy or money. Each run rolls starting conditions (such as weather and daily factors), offers one ride per turn from up to three available choices, and can trigger random events after a ride.

## About

This game is for academic purposes only. It was developed by a group of college students as the final capstone project for their course.

## Play it

Live site: <https://dev-020.github.io/socsci1-game/>

## Run it locally

Start a static file server from the repo root:

```sh
python -m http.server
```

Then open <http://localhost:8000>. Opening `index.html` directly from disk (`file://`) does not work because the game loads its scripts as ES modules (`<script type="module">`), which browsers block over `file://`.

## Change the code

Edit the TypeScript files in `src/`, then compile them into `js/` (configured in [tsconfig.json](tsconfig.json)):

```sh
npx -p typescript tsc
```

The compiled `js/` folder is committed to the repository because GitHub Pages serves it directly, so always compile before committing.

## Where things live

| Path | What it is |
|---|---|
| [src/game.ts](src/game.ts) | Game rules, fare and energy math, seeded rolls, and 1-turn undo |
| [src/data.ts](src/data.ts) | Balance values, characters, rides, starting conditions, events, and tutorial script |
| [src/ui-stage.ts](src/ui-stage.ts) | Arcade-style stage UI controller and screens |
| [src/ui-plain.ts](src/ui-plain.ts) | Minimal wireframe UI controller for `?ui=plain` |
| [src/ui.ts](src/ui.ts) | Game page entry router (`stage` vs `?ui=plain`) |
| [src/backdrop.ts](src/backdrop.ts) | Flickering-grid page backdrop canvas |
| [src/scenes.ts](src/scenes.ts) | Pixel-art scene backdrop catalogue and picker |
| [src/chatter.ts](src/chatter.ts) | Commuter thoughts, reactions, and end-of-run epilogues |
| [src/tutorial.ts](src/tutorial.ts) | Guided tutorial overlay over the stage screens |
| [src/format.ts](src/format.ts) | URL seed parsing and peso, event, and condition text helpers |
| [src/theme.ts](src/theme.ts) | Character theme contracts and lookup |
| [src/info.ts](src/info.ts) | Game Information page script (stats, Characters & Lore, profiles) |
| [src/lore.ts](src/lore.ts) | Character profiles and background text |
| [src/changelog.ts](src/changelog.ts) | Fetches and renders [CHANGELOG.md](CHANGELOG.md) |
| [index.html](index.html), [info.html](info.html), [changelog.html](changelog.html) | Game, Game Information, and Changelog pages |
| [base.css](base.css) | Shared `@font-face` rules and design tokens |
| [stage.css](stage.css), [style.css](style.css), [info.css](info.css), [changelog.css](changelog.css) | Page stylesheets (stage, `?ui=plain`, Game Information, Changelog) |
| [assets/](assets/) | Pixel art for condition icons, characters, rides, and scene backdrops |

## Useful links for testing

- `?ui=plain` — opens the minimal wireframe UI for rules testing
- `?seed=<number>` — replays a run with a specific seed
- `?tutorial` — starts the guided tutorial run
- `info.html#student`, `info.html#worker`, `info.html#pwd` — opens a character's profile on the Game Information page

## Releasing

Follow [docs/conventions/versioning.md](docs/conventions/versioning.md) (update `VERSION` in `src/data.ts`, compile `js/`, and tag `game@<version>`) and [docs/conventions/changelog.md](docs/conventions/changelog.md) (move `[Unreleased]` entries in [CHANGELOG.md](CHANGELOG.md) under a dated version heading). Pushing to `master` publishes the live site.

## Docs

- [docs/DEV_GUIDE.md](docs/DEV_GUIDE.md) — runtime lifecycle, game rules reference, data models, and build/release workflow
- [docs/CODEMAP.md](docs/CODEMAP.md) — structural map of subsystems, files, and dependencies
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — design principles, token roles, and visual rules
- [docs/COMPONENTS.md](docs/COMPONENTS.md) — index of built UI components and links to their specs
- [docs/conventions/](docs/conventions/) — project conventions for versioning, changelog format, and pages/screens
- [CHANGELOG.md](CHANGELOG.md) — release history of notable changes to the game
