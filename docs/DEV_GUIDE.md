# Biyahe: Developer Guide

Runtime lifecycle diagrams, game rules reference, core data models, quick-lookup recipes, and build/release workflow for the **Metro Manila Commuting Game** (SOCSCI1 Capstone).

For the audit-backed structural map of subsystems, files, and dependencies, see [docs/CODEMAP.md](CODEMAP.md).

---

## 1. Core Separation of Concerns

The project adheres to a strict division of responsibilities:

1. **Pages and Screens Architecture ([`docs/conventions/pages-and-screens.md`](conventions/pages-and-screens.md)):**
   - Distinct documents (`index.html`, `info.html`, `changelog.html`) represent standalone pages with their own URLs and layouts.
   - In-page states (`title`, `select`, `conditions`, `turn`, `moving`, `result`, `epilogue`, `ending`) are screens swapped in place by the page controller.
   - Pages share visual tokens (`base.css`), not unnecessary runtime abstractions.

2. **Game Engine ([`src/game.ts`](../src/game.ts)):**
   - Pure TypeScript with zero DOM/browser dependencies.
   - Manages all calculations: resource deductions, random rolls, distance capping, event probabilities, and win/loss states.
   - Fully deterministic through a custom Taylor-series seeded RNG (`seededRoll`).
   - Supports 1-turn undo via `TurnSnapshot`.
   - Takes an optional `TutorialScript` (`TUTORIAL` in `src/data.ts`) that sets the conditions and the first turns' rides and events for the tutorial. Without one, nothing changes.

3. **Data & Balance ([`src/data.ts`](../src/data.ts)):**
   - Contains all numerical constants, persona definitions, transit mode stats, starting conditions (`CONDITIONS`, weather included), and event tables.
   - Modifying game balance only touches this file; changing values here does not require code refactoring.

4. **Themes & Design System ([`src/theme.ts`](../src/theme.ts) & [`docs/DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)):**
   - Defines character visual profiles, meter rendering styles (`segmented` vs `continuous`), and accent palettes.
   - Follows a template pattern where new characters copy from `DEFAULT_THEME`.

5. **Presentation ([`src/ui-stage.ts`](../src/ui-stage.ts), [`src/ui-plain.ts`](../src/ui-plain.ts), [`src/chatter.ts`](../src/chatter.ts), [`src/tutorial.ts`](../src/tutorial.ts), [`src/backdrop.ts`](../src/backdrop.ts), [`src/scenes.ts`](../src/scenes.ts), [`src/info.ts`](../src/info.ts), [`src/changelog.ts`](../src/changelog.ts)):**
   - Renders interactive screens and standalone pages, and binds user input.
   - `src/chatter.ts` holds what the commuter says (the line bank) and picks a line (thoughts, reactions, and epilogues). It is display only: it reads the game's state but never changes it and never uses the game's random rolls.
   - Changelog DOM is assembled safely via `textContent` and node building without `innerHTML`.
   - Does **not** compute game rules or balance math.

### HTML Pages & `src/` Modules

| File | Role |
|---|---|
| [`index.html`](../index.html) | Main game page hosting the stage UI (or plain debug UI with `?ui=plain`). |
| [`info.html`](../info.html) | Game Information page listing characters, lore, rides, events, and starting conditions. |
| [`changelog.html`](../changelog.html) | Changelog page rendering `CHANGELOG.md` version cards. |
| [`src/game.ts`](../src/game.ts) | Pure game engine: fare/drain math, seeded RNG, offers, events, undo, and win/loss checks. |
| [`src/data.ts`](../src/data.ts) | Game balance constants, characters, transit options, starting conditions, events, and tutorial script. |
| [`src/theme.ts`](../src/theme.ts) | Character visual profiles (`CharacterTheme`), meter modes, and badge labels. |
| [`src/lore.ts`](../src/lore.ts) | Character profiles, backgrounds, and reference sources for the Game Information page. |
| [`src/format.ts`](../src/format.ts) | Shared text, currency, seed-parsing, and condition/event formatting helpers. |
| [`src/ui.ts`](../src/ui.ts) | Entry point on `index.html` that starts the backdrop grid and mounts stage or plain UI. |
| [`src/ui-stage.ts`](../src/ui-stage.ts) | Arcade stage controller managing the 8 screens, animations, and click handling. |
| [`src/ui-plain.ts`](../src/ui-plain.ts) | Minimal plain-HTML debug UI (`?ui=plain`) sharing `game.ts` rules. |
| [`src/chatter.ts`](../src/chatter.ts) | Commuter thought, reaction, and epilogue line banks and seeded selection. |
| [`src/tutorial.ts`](../src/tutorial.ts) | Guided tutorial overlay (bubble, highlight rings, and click gating) over the stage screens. |
| [`src/backdrop.ts`](../src/backdrop.ts) | Flickering vignette pixel grid behind non-plain pages. |
| [`src/scenes.ts`](../src/scenes.ts) | Pixel-filtered scene backdrop clips and pans for the stage window. |
| [`src/info.ts`](../src/info.ts) | Game Information page controller rendering stats from `data.ts`/`game.ts` and character lore. |
| [`src/changelog.ts`](../src/changelog.ts) | Changelog page controller parsing `CHANGELOG.md` safely into version cards. |

---

## 2. Game Lifecycle & The Turn Flow

### 2.1 Stage Screen State Machine
The stage UI is governed by a state machine tracking the active screen:

```mermaid
stateDiagram-v2
    [*] --> title: Boot (Default theme)
    title --> select: Click START
    select --> conditions: Pick Persona (Student / Worker / PWD) -> Bind Character Theme
    conditions --> turn: Click START once the condition reels stop
    turn --> moving: Choose Transit Offer
    moving --> result: Vehicle drive animation ends
    result --> turn: Click CONTINUE (if outcome is null)
    result --> turn: Click RETURN (Undo last move)
    result --> epilogue: Click CONTINUE (if WIN / BURNOUT / STRANDED)
    epilogue --> ending: Click CONTINUE
    ending --> select: Click PLAY AGAIN -> Clear Theme back to Default
    ending --> title: Click TITLE -> Clear Theme back to Default
```

The tutorial (`?tutorial`, or the title's tutorial button) runs through the same screens: `title --> select` with only the Student allowed, then a scripted run (`result` skips `epilogue` straight to `ending`), with the guide in `src/tutorial.ts` told about every render and deciding which clicks get through. Its ending's buttons leave the tutorial (start new game to `select`, back to title to `title`).

### 2.2 Lifecycle of a Single Turn
Every commuter turn follows an explicit data exchange between the UI and Engine:

```mermaid
sequenceDiagram
    autonumber
    actor Player
    participant UI as ui-stage.ts
    participant Engine as game.ts

    Note over Engine: Session initialized - advance() creates initial offers
    UI->>Engine: Read game.offers, player stats, distanceLeft
    UI->>Player: Display offers (cards / carousel) and stats bars (according to character theme)

    Player->>UI: Tap transit option button
    UI->>Engine: game.choose(selectedOffer)
    
    activate Engine
    Note over Engine: Save snapshot for Undo<br/>Deduct money and energy<br/>Subtract distanceLeft<br/>Increment option usage<br/>Roll random event (if distance left)<br/>Evaluate win/loss (checkOutcome)<br/>Generate next offers (buildOffers)
    Engine-->>UI: Return TurnReport (cost, drain, km, event)
    deactivate Engine

    UI->>UI: Trigger vehicle driving animation (moving state)
    Note over UI: Slide energy/money bars and distance flag
    UI->>Player: Show Result Screen (TurnReport stats + event popup)
    
    alt Player clicks RETURN
        Player->>UI: Tap Return Button
        UI->>Engine: game.undo()
        UI->>Player: Restore previous turn state and offers
    else Player clicks CONTINUE
        Player->>UI: Tap Continue Button
        alt Outcome reached
            UI->>Player: Show Epilogue Screen (run story; skipped in tutorial)
            Player->>UI: Tap Continue Button
            UI->>Player: Show Ending Screen (WIN / BURNOUT / STRANDED)
        else Game ongoing
            UI->>Player: Transition to next Turn Screen
        end
    end
```

---

## 3. Calculations & Rules Reference

| Logic | Function | Location | Implementation Details |
|---|---|---|---|
| **Fare Cost** | `fare()` | [`src/game.ts:122`](../src/game.ts#L122) | - **Motorcycle:** ₱50 (1st km), +₱10/km (up to 10th km), +₱20/km thereafter.<br/>- **Car:** ₱60 (1st km), +₱15/km thereafter.<br/>- **Others:** Flat fare (`costDiscount` or `costRegular` based on persona). |
| **Starting Conditions** | `Game` constructor, `combinations()` | [`src/game.ts:105`](../src/game.ts#L105) | One seeded roll (purpose 1, turn 1) picks one of the 675 combinations of `CONDITIONS` (weather first, so each seed keeps its weather). Start values: `money = max(0, base + Σ money)`, `maxEnergy = max(1, base + Σ maxEnergy)`, energy starts full. Removed rides are gone for the whole run. |
| **Energy Drain** | `energyDrain()` | [`src/game.ts:141`](../src/game.ts#L141) | `Math.trunc(baseDrain × (100 + Σ drainPercent) / 100) + pwdPenalty + Σ drainFlat`, never below 0. Percentages add, and only conditions whose `appliesTo` includes the ride count (`ridesInclude()`, [`src/game.ts:115`](../src/game.ts#L115)). PWD receives +8 drain on `walk` and `jeep`. |
| **Deterministic RNG** | `seededRoll()` | [`src/game.ts:73`](../src/game.ts#L73) | Taylor-series sine hash based on `seed`, `turn`, and `purpose` ID. Guarantees cross-browser identical rolls. |
| **Offer Filtering** | `availableOptions()` | [`src/game.ts:300`](../src/game.ts#L300) | Filters options based on: distance remaining (e.g. Train > 6km, Car > 2km, Tricycle ≤ 4km), rides removed by the starting conditions (e.g. no Motor in Rain), usage limits, and event mode blocks. |
| **Win/Loss Check** | `checkOutcome()` | [`src/game.ts:380`](../src/game.ts#L380) | - `WIN`: `distanceLeft <= 0`<br/>- `BURNOUT`: `player.energy <= 0`<br/>- `STRANDED`: Cannot afford cheapest ride and lack energy to walk the remaining distance. |

---

## 4. Core Data Models

Defined in [`src/data.ts`](../src/data.ts), [`src/theme.ts`](../src/theme.ts), and [`src/game.ts`](../src/game.ts):

- **`Character`**: Persona configuration (`money`, `maxEnergy`, `energy`, `discount`, `pwdPenalty`).
- **`CharacterTheme`**: Persona visual and layout profile (`id`, `name`, `energyBarStyle`, `moneyDisplayStyle`, `badgeLabel`). Colours aren't part of it: each character's palette is a `[data-character]` block in `stage.css`.
- **`TransitOption`**: Transit profile (`key`, `name`, `description`, `distanceKm`, `energyDrain`, `costDiscount`, `costRegular`, `maxUses`, optional `offered: false` for a ride runs never offer, such as Bus, which the Game Information page hides).
- **`Offer`**: Specific choice presented to player for that turn (`option`, `km`, `cost`, `drain`, `affordable`, `usesLeft`).
- **`TurnReport`**: Outcome summary returned by `choose()` (`optionName`, `km`, `cost`, `drain`, `event`).
- **`RandomEvent`**: Event trigger definition (`name`, `description`, `energyMod`, `moneyMod`, `distanceMod`, `applicableModes`, `disabledModes`).
- **`ConditionCategory`** / **`ConditionOption`**: A starting-condition category (`key`, `name`, `studentName?`, `options`) and one option (`key`, `name`, `description`, `money?`, `maxEnergy?`, `drainPercent?`, `drainFlat?`, `appliesTo?`, `removes?`). Weather is the first category.
- **`PickedCondition`**: One rolled condition for a run (`category`, `option`), listed in `game.conditions`; `game.weather` is the first one's option.
- **`RideList`**: A list of ride keys; empty or missing means every ride. Used by `appliesTo`, `removes` and the events' ride lists.

---

## 5. Developer Quick-Lookup Recipe

| When you want to... | Look at file | Search for / inspect |
|---|---|---|
| **Add or edit transit vehicle stats** (costs, energy, max uses) | [`src/data.ts`](../src/data.ts) | `export const TRANSIT` |
| **Change character starting money or energy** | [`src/data.ts`](../src/data.ts) | `export const CHARACTERS` |
| **Write a ride's description, or a character's profile, background and lore** (Game Information page) | [`src/data.ts`](../src/data.ts) & [`src/lore.ts`](../src/lore.ts) | `description` in `TRANSIT`; `profile`, `background` and `sources` in `export const LORE` |
| **Add or edit starting conditions** (weather included) | [`src/data.ts`](../src/data.ts) | `export const CONDITIONS` |
| **Add or replace art** (conditions, characters, rides, events, scenes) | [`docs/design-system/asset-slots.md`](design-system/asset-slots.md) | The folder map and the slot table |
| **Add or edit character themes, meter styles & palettes** | [`src/theme.ts`](../src/theme.ts) & [`stage.css`](../stage.css) | `export const CHARACTER_THEMES`, `.stage[data-character="..."]` |
| **Inspect design tokens, typography, and component blueprints** | [`docs/DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Whole document |
| **Review pages vs screens rules for adding new content** | [`docs/conventions/pages-and-screens.md`](conventions/pages-and-screens.md) | Whole document |
| **Report a bug or suggest a change** | [GitHub Issues](https://github.com/Dev-020/socsci1-game/issues) | Open a new issue |
| **Add or tune random events** | [`src/data.ts`](../src/data.ts) | `export const EVENTS` |
| **Change event trigger probability or distance goal** | [`src/data.ts`](../src/data.ts) | `EVENT_PROBABILITY`, `TOTAL_DISTANCE_KM` |
| **Adjust fare formulas or PWD penalties** | [`src/game.ts`](../src/game.ts) | `function fare()`, `function energyDrain()` |
| **Change transit option availability rules** | [`src/game.ts`](../src/game.ts) | `private availableOptions()` |
| **Tune vehicle drive animation duration** | [`src/ui-stage.ts`](../src/ui-stage.ts) & [`stage.css`](../stage.css) | `MOVE_TIMEOUT_MS`, `.vehicle.moving` |
| **Modify mobile swipe carousel behavior** | [`src/ui-stage.ts`](../src/ui-stage.ts) | `setupOptionLoop()`, `PORTRAIT_PHONE` |
| **Add or edit what the commuter says** (thoughts and reactions) | [`src/chatter.ts`](../src/chatter.ts) | `export const CHATTER`; see [Adding a line](#adding-a-line) |
| **Change the tutorial's scripted run** (conditions, rides, events) | [`src/data.ts`](../src/data.ts) | `export const TUTORIAL` |
| **Change the tutorial's steps or wording** | [`src/tutorial.ts`](../src/tutorial.ts) | `const STEPS` |
| **Modify colors, pixel fonts, or card layouts** | [`base.css`](../base.css) & [`stage.css`](../stage.css) | Root CSS variables, `.stage[data-character="..."]`, `.stage-screen` |

### Adding a line

The commuter talks in two places: a **thought** in the speech bubble on the turn screen, and a **reaction** in the strip under the result boxes. Both come from `CHATTER` in [`src/chatter.ts`](../src/chatter.ts), which has one list per character (`Student`, `Worker`, `PWD`), written in that character's voice. A run reads only its own character's list.

Each entry is a group of lines that share the same "when":

```ts
{ type: "reaction", chosen: "jeep", conditions: ["rainy"], lines: ["the jeep's tarp is doing nothing."] },
{ type: "thought", offered: "train", lines: ["did you know...?"], source: "https://..." },
```

| Field | Means the line fits when... |
|---|---|
| `type` | `"thought"` (turn screen) or `"reaction"` (result screen). Required. |
| `offered` | that ride is one of this turn's choices. |
| `conditions` | the run has **all** of these starting conditions (weather is a condition). Use the option keys from `CONDITIONS` in `src/data.ts`. |
| `low` | `"energy"` or `"money"` is at or under a quarter of the run's maximum energy or starting money. |
| `turn` | it is exactly that turn. Turn 1's thought is always the opener *"saan kaya ako sasakay..?"*. |
| `chosen` | (reactions only) the player took that ride. |
| `event` | (reactions only) that event fired; a list matches any of them. Use the names from `EVENTS`. |
| `lines` | the lines themselves. Every line is **lowercase** and should fit two rows; longer ones are cut and open on hover. |
| `source` | a link (https) for a fact. The bubble then shows a **learn more...** tag. |

A field left out matches anything. **Which line shows:** all fitting thoughts are pooled. For reactions, an event line wins; then a ride-with-conditions, `low` or `turn` line; then the ride's own lines and general lines (no `chosen`, no `event`) together. One line is picked from that pool, seeded by the run and turn, so returning and replaying a turn gives the same line. If nothing fits, the opener shows.

Keep every character covered: a reaction for each event, for each ride the game offers, and at least one general reaction. A condition that removes a ride (for example a fear of motorcycles) means a group pairing them can never show.

### Adding an epilogue

The **epilogue** is the short story shown when a run ends, before the run results. Its lines live in the same `CHATTER` lists, as groups with `type: "epilogue"`, after each character's thoughts. They are sorted by outcome (win, burnout, stranded), then by how much was left, then by what happened during the run. Groups for the rare "kept 90% or more" bands sit under a `special` heading.

```ts
{ type: "epilogue", outcome: "WIN", energy: "zero", lines: ["you made it, but there's nothing left in you."] },
{ type: "epilogue", outcome: "BURNOUT", money: "plenty", distance: ["half", "far"], lines: ["..."] },
```

| Field | Means the line fits when... |
|---|---|
| `type` | `"epilogue"`. Required. |
| `outcome` | the run ended this way: `"WIN"`, `"BURNOUT"` or `"STRANDED"`. Required. |
| `energy` | the energy left is in this band, out of the run's maximum: `zero` (none), `low` (25% or less), `some` (26–60%), `plenty` (61–89%), `barely` (90–99%, barely touched) or `untouched` (100%). A burnout always has `zero`. |
| `money` | the money left is in this band, out of the run's starting money. The same bands as `energy`. A stranded run always has little money. |
| `distance` | (losses only) the distance left is `near` (a quarter of the trip or less), `half` (up to 60%) or `far` (more). A win has none. |
| `turns` | the run took `quick` (1–2), `usual` (3–4) or `long` (5 or more) turns. |
| `rode` | the player took this ride at least once. |
| `mostly` | the player took this ride 2 or more times, in at least half the turns. |
| `last` | this ride ended the run. |
| `hit` | this event happened at least once. Use the names from `EVENTS`. |
| `bad` | the run hit `none` (0), `some` (1–2) or `many` (3 or more) bad events (every event but Clear Traffic Flow). |
| `conditions` | the run has **all** of these starting conditions, as for thoughts and reactions. |
| `lines` | the lines themselves. Every line is **lowercase** and at most about 220 characters (four rows of the box). Epilogues have no `source`. |

Every field but `type`, `outcome` and `lines` takes one value or a list (`energy: ["zero", "low"]`), and a list matches any of them. A field left out matches anything.

**Which line shows:** every group that fits the run scores one point per field it sets (besides `outcome`), and one per condition it lists. The groups with the top score win, and their lines are pooled; one is picked, seeded by the run, so the same seed played the same way gives the same line. The "special" bands score the same as any other. Each character keeps one group per outcome with no other fields: that's the fallback, shown when nothing more specific fits.

Some groups can never show because of the rules: a burnout with energy left, a win with distance left, a stranded run with plenty of money, or a win that kept all its money (walking all the way burns out first).

---

## 6. Build, Test & Release Workflow

### TypeScript Compilation
The compiled JavaScript is kept in `js/` because GitHub Pages serves the repository statically.
```bash
npx -p typescript tsc
```

### Local Development Server
The game uses native ES modules (`import`/`export`), which browser security prohibits loading via `file://`. Test via a local HTTP server:
```bash
python -m http.server
```
Visit:
- Arcade Stage UI: `http://localhost:8000`
- Plain Debug UI: `http://localhost:8000/?ui=plain`
- Game Information: `http://localhost:8000/info.html`
- Changelog: `http://localhost:8000/changelog.html`
- Custom RNG Seed: `http://localhost:8000/?seed=12345`
- Tutorial: `http://localhost:8000/?tutorial`

After a balance change, play the tutorial once: its first two turns are scripted, and its guide promises that no pick there ends the run and that the Train is the best value on turn 2.

### Release & Deployment Policy
- Pushes to the `master` branch immediately publish to the live site at `https://dev-020.github.io/socsci1-game/`.
- Only push when explicitly requested by the user.
- Version bumps follow [`docs/conventions/versioning.md`](conventions/versioning.md) and are recorded in [`CHANGELOG.md`](../CHANGELOG.md).
