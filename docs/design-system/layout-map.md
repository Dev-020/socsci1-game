# Stage Layout Map

> Coordinate map of `stage.css` (lines cited at `68cb0a9`); check against `stage.css` when layout rules move.
> Part of the [Biyahe design system](../DESIGN_SYSTEM.md) (§8). Coordinates are in wireframe pixels (`N * var(--px)`) on the `1920 × 1080` reference canvas.

## 1. Component Placement by Region

### Console Hardware

| Component | Box (`x, y, w × h`) | Counts from | Description | Portrait differs | `stage.css` lines |
|---|---|---|---|---|---|
| `C2` (`frame`) | `187, 120, 1536 × 820` | `stage` | Outer console bezel framing the screen with a 3D bevel shadow. | — | `:93–96` |
| `C3` (`knob`: left, right) | `28` / `1772, 470, 120 × 120` | `stage` | Left and right circular hardware dials flanking the console frame. | — | `:106–108, :138, :142` |
| `C7` (`footnote`) | `0, 985, 100% × auto` | `stage` | Centered footer line below the console frame showing changelog link or seed. | — | `:503–505` |

### Screen

| Component | Box (`x, y, w × h`) | Counts from | Description | Portrait differs | `stage.css` lines |
|---|---|---|---|---|---|
| `C4` (`scene`) | `222, 155, 1476 × 760` (the picture); the hole's mouth starts one wall (12) further up and left: `210, 143, 1488 × 772` | `stage` | The screen as a hole in the console: dark top and left walls, the scene picture (#025) as its floor, and the vehicle. | — | `:154–157, :176–179` |
| `C5` (`imgbox-label` in `C4`) | `left 20, bottom 20`; turn/moving/result `right 20, bottom 345` | `C4` (`scene`) | Placeholder asset tag tucked in a corner of the scene, lifted clear of the bottom panel during gameplay. | — | `:241–243, :287–289` |
| `C6` (`vehicle`) | `80, 190, 300 × 190` | `C4` (`scene`) | Transit vehicle card driven horizontally across the scene during the moving state. | — | `:1439–1442` |
| `C9` (`game-title`) | `0, 300, 100% × auto` | `stage` | Full-width centered title heading on the title screen. | — | `:407–409` |
| `C10` (`tagline`) | `0, 440, 100% × auto` | `stage` | Full-width centered subtitle under the game title. | — | `:419–421` |
| `C11` (`menu-btn`) | `660, 540, 600 × auto` | `stage` | Centered Start button below the tagline on the title screen. | — | `:430–433` |
| `C11` copy (`tutorial-btn`) | `660, 675, 600 × auto`; `font.size.stage.74` | `stage` | Tutorial button right under Start, about two-thirds its size, starting the guided run. | — | `:469–470` |
| `C11` copy (`info-btn`) | `660, 780, 600 × auto`; `font.size.stage.74` | `stage` | Game info link under tutorial, the same size, opening `info.html`. | — | `:484–488` |
| `C13` (`select-heading`) | `280, 235, auto × auto` | `stage` | Upper-left heading prompting character choice on the select screen. | — | `:529–530` |
| `C14` (`character-card`, `.card-0`–`2`, `.card-art`) | `365` / `805` / `1245, 352, 310 × 483`; hover `translateY(-10)`; `.card-art` `254 × 254` | `stage` (`.card-art` in `C14`) | Three evenly spaced commuter selection cards holding a square portrait box and starting stats. | — | `:538–540, :556, :564–565, :575, :581, :587` |
| `C16` (`distance-label`) | `410, 150, auto × auto` | `stage` | Remaining-distance text centered above the distance progress track. | — | `:741–742` |
| `C17` (`distance-track`) | `270, 246, 545 × 20` | `stage` | Horizontal progress bar representing the route from start to destination. | — | `:750–753` |
| `C18` (`flag-end`) | `811, 192, 70 × 74` (pole `w 8`; pennant `8, 2`) | `stage` (parts in `C18`) | Destination flag anchored with its pole centered on the track's right end. | — | `:759–761, :769, :777–778, :785` |
| `C19` (`flag-now`) | `266` (initial; slides `+0..545`), `192, 70 × 74` (pole `w 8`; pennant `8, 2`) | `stage` (parts in `C19`) | Animated commuter progress flag sliding along the distance track. | — | `:759–761, :769, :777–778, :789` |
| `C20` (`weather-box`) | `1480, 182, 185 × 185` | `stage` | Square upper-right frame displaying the current weather artwork. | — | `:794–797` |
| `C21` (`options`) | `240, 280, 1220 × 300` | `stage` | Horizontal container holding up to five transit choice columns on the turn screen. | Becomes horizontal scroll-snap carousel; box unchanged. | `:808–811` |
| `C22` (`option`, `.option-pill`) | `flex 0 0 calc((100% - 64)/5) × 100%`; hover `translateY(-8)`; `.option-pill` `100% × 76` | `C21` (`.option-pill` in `C22`) | Individual transit option column with pill button and stat readout stack. | `flex 0 0 50%` (`610` wide), hover lift disabled, `.option-pill` `h 130`. | `:818–820, :836–837, :1958, :1974` |

### Bottom Panel

| Component | Box (`x, y, w × h`) | Counts from | Description | Portrait differs | `stage.css` lines |
|---|---|---|---|---|---|
| `C26` (`panel`) | `222, 595, 1476 × 320` | `stage` | Lower HUD dashboard occupying the bottom third of the viewport. | — | `:988–991` |
| `C27` (`portrait`) | `252, 625, 260 × 260` | `stage` | Square active commuter portrait frame on the left side of the bottom panel. | — | `:998–1001` |
| `C28` (`player-name`) | `542, 625, auto × auto` | `stage` | Active character name heading aligned with the top of the portrait. | — | `:1008–1009` |
| `C29` (`commuter-badge`) | `542, 680, auto × auto` | `stage` | Optional pass/discount badge tucked directly beneath the player name. | — | `:1020–1021` |
| `C30` (`stat-label`: money, energy) | `542, 723` / `785, 165 × auto` | `stage` | Left-aligned money and energy labels flanking their progress bars. | — | `:1038–1039, :1056, :1062` |
| `C33` (`money-bar`) | `710, 723, 330 × 53` | `stage` | Horizontal remaining-pesos gauge aligned with the money row. | — | `:1056, :1083–1085` |
| `C31` (`money-value`) | `1070, 723, auto × auto` | `stage` | Numeric money readout to the right of the money bar. | — | `:1047, :1056` |
| `C34` (`energy-bar`) | `710, 785, 330 × 53` | `stage` | Horizontal stamina gauge (10 segments or continuous) aligned with the energy row. | — | `:1062, :1099–1101` |
| `C32` (`energy-value`) | `1070, 785, auto × auto` | `stage` | Numeric energy readout to the right of the energy bar. | — | `:1047, :1062` |
| `C35` (`continue-btn`) | `1375, 657, 260 × 96` | `stage` | Upper right-column panel button advancing from the result state. | — | `:1221–1223, :1235` |
| `C36` (`return-btn`) | `1375, 772, 260 × 96` | `stage` | Lower right-column panel button undoing the last turn when allowed. | — | `:1222–1223, :1239–1240` |
| `C25` (`speech`) | `1290, 640, 390 × 160` | `stage` | Commuter thought bubble occupying the panel's right slot during the turn state; anchored at its top edge, it grows downward into the panel when a long line opens. | — | `:970–973` |

### Overlays

| Component | Box (`x, y, w × h`) | Counts from | Description | Portrait differs | `stage.css` lines |
|---|---|---|---|---|---|
| `C23` (`result-move`, `.with-event`) | `520, 280, 660 × 215`; `.with-event` `240, 280, 350 × 215` | `stage` | Turn movement summary card centered in the scene, shifting left when an event fires. | — | `:1465–1466, :1479–1480, :1485–1486` |
| `C24` (`result-event`, `.event-art`) | `620, 280, 840 × 215`; `.event-art` `160 × 160` | `stage` (`.event-art` in `C24`) | Random event popup paired beside `.result-move.with-event` with a square art slot. | — | `:1465–1466, :1490–1491, :1524–1526` |
| `C61` (`reaction`) | `240, 509, 300–1220 × 106` (width fits the line) | `stage` | The commuter's reaction to the turn, under the result boxes, resting on the panel's top edge with its tail pointing at the portrait; anchored at its bottom edge (`bottom 465`), it grows upward when a long line opens. | — | `:1555–1560` |
| `C67` (`epilogue-scrim`) | `222, 155, 1476 × 760` | `stage` | A lighter scrim over the whole screen behind the epilogue box. | — | `:1291–1294` |
| `C68` (`epilogue-box`) | `300, 160, 1320 × 330+` (grows with its line) | `stage` | The epilogue's white box with the line and **continue >>** at its bottom right; green border on a win, red on a loss. | — | `:1300–1303` |
| `C38` (`ending-scrim`) | `222, 155, 1476 × 760` | `stage` | Translucent scrim covering the full scene viewport behind the ending modal. | — | `:1600–1603` |
| `C39` (`ending-box`) | `500, 190, 920 × 690` | `stage` | Centered ending summary modal displaying win/loss title, outcome copy, and stats. | — | `:1609–1612` |
| `C40` (`ending-btn`) | `auto, flow, 400 × 96` | `C39` (`ending-box`) | Play-again pill button centered in flow at the bottom of the ending modal. | — | `:1670–1671` |

---

## 2. Shared Boxes & Edges (Layout Tokens)

Every box or edge shared by more than one component uses a `layout.*` token in `base.css` `.stage` (approved 2026-11-19). One-off coordinates remain documented in §1 without tokens.

| Token | Value (`* var(--px)`) | Shared by |
|---|---|---|
| `layout.screen.x` | `222` | `C4` (`scene`), `C38` (`ending-scrim`), `C67` (`epilogue-scrim`), `C26` (`panel`) |
| `layout.screen.y` | `155` | `C4` (`scene`), `C38` (`ending-scrim`), `C67` (`epilogue-scrim`) |
| `layout.screen.w` | `1476` | `C4` (`scene`), `C38` (`ending-scrim`), `C67` (`epilogue-scrim`), `C26` (`panel`) |
| `layout.screen.h` | `760` | `C4` (`scene`), `C38` (`ending-scrim`), `C67` (`epilogue-scrim`) |
| `layout.panel-col.x` | `542` | `C28` (`player-name`), `C29` (`commuter-badge`), `C30` (`stat-label`) |
| `layout.panel-row-top.y` | `625` | `C27` (`portrait`), `C28` (`player-name`) |
| `layout.stat-bar.x` | `710` | `C33` (`money-bar`), `C34` (`energy-bar`) |
| `layout.stat-bar.w` | `330` | `C33` (`money-bar`), `C34` (`energy-bar`) |
| `layout.stat-money.y` | `723` | `C30` (`.money-label`), `C33` (`money-bar`), `C31` (`money-value`) |
| `layout.stat-energy.y` | `785` | `C30` (`.energy-label`), `C34` (`energy-bar`), `C32` (`energy-value`) |
| `layout.stat-life.y` | `847` | `C63` (`.life-row`) |
| `layout.btn.h` | `96` | `C35`/`C36` (`.panel-btn`), `C40` (`ending-btn`) |
| `layout.turn-content.x` | `240` | `C21` (`options`), `C23` (`.result-move.with-event`) |

*(Note: `260` appears on both `C27` `.portrait` `w × h` and `C35`/`C36` `.panel-btn` `w`; these are unrelated dimensions rather than a shared layout edge, so no shared token is proposed.)*

---

## 3. Near-Misses (Resolved in #013; `U4 = 0`)

All 6 wireframe-pixel near-misses from the `bb9df24` audit were aligned in #013 (`U4 = 0`):

1. **`continue-btn` vs `return-btn` left edge:** `.return-btn` aligned to `left: calc(1375 * var(--px))` (`stage.css:1240`), matching `.panel-btn` (`stage.css:1221`).
2. **`money-bar` vs `energy-bar` height:** `.money-bar` aligned to `height: calc(53 * var(--px))` (`stage.css:1085`), and `.money-label, .money-value` aligned to `line-height: var(--font-line-height-stage-53)` (`stage.css:1065–1070`).
3. **`weather-box` aspect ratio:** `.weather-box` aligned to `185 × 185` (`stage.css:796–797`).
4. **`options` vs `result-box` vertical bounds:** `.result-box` aligned to `top: calc(280 * var(--px))` (`stage.css:1465`, matching `.options` at `stage.css:809`) and `height: calc(215 * var(--px))` (`stage.css:1466`, later shortened from `300` to leave room for the reaction strip below).
5. **`knob` vs `frame` vertical center:** `.knob` aligned to `top: calc(470 * var(--px))` (`stage.css:106`), centering it at `y = 530` with `.frame` (`stage.css:94,96`).
6. **`portrait` left vs top/bottom panel margin:** `.portrait` aligned to `left: calc(252 * var(--px))` (`stage.css:998`), giving a uniform `30 * var(--px)` margin on left, top, and bottom inside `.panel`.
