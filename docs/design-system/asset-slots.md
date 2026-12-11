# Asset Slots

> Part of the [Biyahe design system](../DESIGN_SYSTEM.md) (§8). Generated table built from `src/data.ts`, `src/scenes.ts`, `src/ui-stage.ts`, `base.css`, and `stage.css` by a local script (not published) — edit the code or this hand-written guide, not the table between markers.

## Folders

Art is grouped by kind. Inside each folder, files keep their full prefixed names, so no two files share a name and a file still makes sense on its own.

```text
assets/
  scenes/       scene-<pool>-<n>.png          pixel-filtered backdrops: a pool per weather, plus title
  characters/   character-<character>.png     select card and bottom-panel portrait
  transport/    transport-<ride>.png          the vehicle on the turn screen
  events/       event-<event>.png, event.png  random events, plus the fallback
  conditions/
    weather/    cond-weather-<option>.png     also the weather box during a run
    work/       cond-work-<option>.png        "school" for the Student, same file
    living/     cond-living-<option>.png
    family/     cond-family-<option>.png
    personal/   cond-personal-<option>.png
```

Every starting condition follows one pattern: `assets/conditions/<category>/cond-<category>-<option>.png`, all lowercase with hyphens.

## Slots (49 files)

A slot shows **placeholder** until its file is in `assets/`. The State column says which files are in.

<!-- generated:asset-slots -->
| File path | Shows | Slot (`C` id, class) | Box (wireframe px) | Export 2× (px) | Aspect ratio | Portrait differs | Code line | State |
|---|---|---|---|---|---|---|---|---|
| `assets/scenes/scene-title-1.png` | Scene (Title: sleeping cat, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 3690 × 64 (1 px per block) | 30 frames of 123:64 | — | `src/scenes.ts:25`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-title-2.png` | Scene (Title: cat under red leaves, pan) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 185 × 64 (1 px per block) | 185:64 strip, pans 62 blocks | — | `src/scenes.ts:26`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-normal-1.png` | Scene (Normal weather: mountain view, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 3690 × 64 (1 px per block) | 30 frames of 123:64 | — | `src/scenes.ts:32`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-normal-2.png` | Scene (Normal weather: pavilion, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 2214 × 64 (1 px per block) | 18 frames of 123:64 | — | `src/scenes.ts:33`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-normal-3.png` | Scene (Normal weather: forest picnic area, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 1722 × 64 (1 px per block) | 14 frames of 123:64 | — | `src/scenes.ts:34`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-normal-4.png` | Scene (Normal weather: street at dusk, pan) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 185 × 64 (1 px per block) | 185:64 strip, pans 62 blocks | — | `src/scenes.ts:35`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-rainy-1.png` | Scene (Rainy weather: waiting shed in the rain, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 3690 × 64 (1 px per block) | 30 frames of 123:64 | — | `src/scenes.ts:38`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-rainy-2.png` | Scene (Rainy weather: wet road with traffic, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 2952 × 64 (1 px per block) | 24 frames of 123:64 | — | `src/scenes.ts:39`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-rainy-3.png` | Scene (Rainy weather: traffic, from a tricycle, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 3690 × 64 (1 px per block) | 30 frames of 123:64 | — | `src/scenes.ts:40`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-sunny-1.png` | Scene (Sunny weather: storefront in harsh sun, pan) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 185 × 64 (1 px per block) | 185:64 strip, pans 62 blocks | — | `src/scenes.ts:43`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-sunny-2.png` | Scene (Sunny weather: park amphitheatre, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 1476 × 64 (1 px per block) | 12 frames of 123:64 | — | `src/scenes.ts:44`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-sunny-3.png` | Scene (Sunny weather: mountains under blue sky, pan) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 185 × 64 (1 px per block) | 185:64 strip, pans 62 blocks | — | `src/scenes.ts:45`, `src/ui-stage.ts:78` | present |
| `assets/scenes/scene-sunny-4.png` | Scene (Sunny weather: cat under red leaves, clip) | `C4` (`.scene` > `.imgbox`) | 1476 × 760 | 2337 × 64 (1 px per block) | 19 frames of 123:64 | — | `src/scenes.ts:46`, `src/ui-stage.ts:78` | present |
| `assets/conditions/weather/cond-weather-normal.png` | Condition icon (weather: Normal) | `C20` (`.weather-box`), `.cond-reel` > `.cond-face` | 185 × 185 (weather box), 180 × 180 (card) | 370 × 370 | 1:1 | yes | `src/ui-stage.ts:136,292,843,563` | present |
| `assets/conditions/weather/cond-weather-rainy.png` | Condition icon (weather: Rainy) | `C20` (`.weather-box`), `.cond-reel` > `.cond-face` | 185 × 185 (weather box), 180 × 180 (card) | 370 × 370 | 1:1 | yes | `src/ui-stage.ts:136,292,843,563` | present |
| `assets/conditions/weather/cond-weather-sunny.png` | Condition icon (weather: Sunny) | `C20` (`.weather-box`), `.cond-reel` > `.cond-face` | 185 × 185 (weather box), 180 × 180 (card) | 370 × 370 | 1:1 | yes | `src/ui-stage.ts:136,292,843,563` | present |
| `assets/transport/transport-jeep.png` | Transit vehicle (Jeepney) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | present |
| `assets/transport/transport-train.png` | Transit vehicle (Train (LRT/MRT)) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | present |
| `assets/transport/transport-motor.png` | Transit vehicle (Motorcycle) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | present |
| `assets/transport/transport-car.png` | Transit vehicle (Private Car / Ride-Hail) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | present |
| `assets/transport/transport-walk.png` | Transit vehicle (Walk) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,230,862` | present |
| `assets/transport/transport-tricycle.png` | Transit vehicle (Tricycle) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | present |
| `assets/transport/transport-bus.png` | Transit vehicle (Bus) | `C6` (`.vehicle`) | 300 × 190 | 600 × 380 | 30:19 (1.58:1) | — | `src/ui-stage.ts:140,862` | placeholder |
| `assets/characters/character-student.png` | Commuter (Student) | `C14` (`.card-art`), `C27` (`.portrait`) | 254 × 254 (card), 260 × 260 (portrait) | 520 × 520 | 1:1 | — | `src/ui-stage.ts:131,261,261,844` | present |
| `assets/characters/character-worker.png` | Commuter (Worker) | `C14` (`.card-art`), `C27` (`.portrait`) | 254 × 254 (card), 260 × 260 (portrait) | 520 × 520 | 1:1 | — | `src/ui-stage.ts:131,261,844` | present |
| `assets/characters/character-pwd.png` | Commuter (PWD) | `C14` (`.card-art`), `C27` (`.portrait`) | 254 × 254 (card), 260 × 260 (portrait) | 520 × 520 | 1:1 | — | `src/ui-stage.ts:131,261,844` | present |
| `assets/events/event-traffic.png` | Random event (Traffic Congestion) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event-queue.png` | Random event (Station Queue) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event-flood.png` | Random event (Road Obstruction / Flood) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event-track-fault.png` | Random event (Track Fault / Station Power Outage) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event-clear-traffic.png` | Random event (Clear Traffic Flow) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event-surcharge.png` | Random event (Fare Surcharge) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/events/event.png` | Random event fallback (unmapped event) | `C24` (`.event-art`) | 160 × 160 | 320 × 320 | 1:1 | — | `src/ui-stage.ts:895` | placeholder |
| `assets/conditions/work/cond-work-average.png` | Condition icon (work: Average) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/work/cond-work-stressful.png` | Condition icon (work: Stressful) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/work/cond-work-fulfilling.png` | Condition icon (work: Fulfilling) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/work/cond-work-shorter-free-days.png` | Condition icon (work: Shorter Free Days) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/work/cond-work-star-performer.png` | Condition icon (work: Star Performer) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/living/cond-living-rich.png` | Condition icon (living: Rich) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/living/cond-living-comfortable.png` | Condition icon (living: Comfortable) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/living/cond-living-poor.png` | Condition icon (living: Poor) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/family/cond-family-happy.png` | Condition icon (family: Happy) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/family/cond-family-strained.png` | Condition icon (family: Strained) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/family/cond-family-ordinary.png` | Condition icon (family: Ordinary) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/family/cond-family-provider.png` | Condition icon (family: Provider) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/family/cond-family-golden-child.png` | Condition icon (family: Golden Child) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/personal/cond-personal-nothing-outstanding.png` | Condition icon (personal: Nothing Outstanding) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/personal/cond-personal-fear-of-motorcycles.png` | Condition icon (personal: Fear of Motorcycles) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
| `assets/conditions/personal/cond-personal-motion-sickness.png` | Condition icon (personal: Motion Sickness) | `.cond-reel` > `.cond-face`, `.life-icon` | 180 × 180 (card), 62 × 62 (panel) | 360 × 360 | 1:1 | yes | `src/ui-stage.ts:136,563,677` | present |
<!-- /generated:asset-slots -->

## Export Rules

- **Format:** PNG (`.png`).
- **Resolution:** Export at **2× the wireframe box size** (listed in the table's `Export 2×` column) so artwork stays crisp on high-DPI displays. Scenes are the exception (below).
- **Scenes (#025):** made from the owner's photos and clips by a local filter tool, not drawn. Each file is stored at **1 px per 12 px block** (123 blocks wide, 64 tall) and the stage scales it up with `image-rendering: pixelated`, so blocks stay exact at every size. A **clip** is its frames side by side (`frames × 123` wide, at most 30 frames, captured at 6 fps and played at 3); a **pan** is one wider strip that glides one block at a time and back. Files stay under 200 KB and 4096 px wide. Adding a scene means adding its file and one line to its pool in `src/scenes.ts`.
- **Fit & letterboxing:** Every `<img>` uses `object-fit: contain` (`stage.css:345`). Artwork whose aspect ratio does not match its slot is scaled to fit inside the box without cropping, leaving empty letterbox space around the shorter dimension. Match the table's aspect ratio.

- **Pixel art (characters and rides):** The team draws these as pixel art. Each file is cut to the drawing, shrunk with nearest-neighbour scaling (never smoothed), and placed on its slot's canvas at **one whole-number scale per group**, so the rides keep their real sizes next to each other and the characters stand at the same height. Each group shares a ground line. Characters are centred on their lower half, so a ponytail or bag on one side doesn't push them off centre. In batch 1 that is ×10 per art pixel for characters and ×5 for rides. The game draws these images with `image-rendering: pixelated`.

## Transparency & Layering

- **What shows behind loaded art today:** `.imgbox` renders a sky gradient (`linear-gradient(var(--color-scene-sky-top), var(--color-scene-sky-bottom))`, `stage.css:337`), which `.scene > .imgbox` inherits (`stage.css:174`) inside `.scene`'s wall background (`stage.css:160`).
- **Transparent vs opaque PNGs:**
  - **Vehicles (`C6`), characters (`C14`/`C27`), and condition icons (weather `C20`, `.cond-reel`, `.life-icon`):** Use **transparent PNGs** so the sky gradient (or card/slot background) shows cleanly around silhouettes. A vehicle has no frame or sky box once its art loads, so a ride's art sits straight on the scene.
  - **Scenes (`C4`):** **Opaque PNGs**, so the picture replaces the sky gradient across the `1476 × 760` screen. Items on the scene get a drop shadow and a faint halo, and text on it sits on a dark plate (`scene.md`), so scenes need no clear areas for the HUD.
  - **Events (`C24`):** Either transparent (lets the sky-tinted `.imgbox` show behind the icon) or opaque square illustrations (`320 × 320` at 2×) work inside the `160 × 160` card slot.

## Scene Safe Area & Reuse Notes

- **Bottom panel overlap on scenes:** the screen spans `y = 155..915` (`1476 × 760`), and `.panel` covers `y = 595..915` on the play screens (`turn`, `moving`, `result`, `epilogue`, `ending`), the **lower `320` wireframe px**. On those screens the picture (`768` px tall at full size) is shifted up so its chosen band shows in the **upper `440` px**: the middle by default, or the scene's `focusY` in `src/scenes.ts` (0 top, 1 bottom). Title, select and conditions show the whole picture.
- **Character art reuse:** Each character file (`assets/characters/character-{student,worker,pwd}.png`) is reused in two square slots: `254 × 254` on the select screen card (`C14` `.card-art`, `stage.css:563-568`) and `260 × 260` in the bottom panel (`C27` `.portrait`, `stage.css:997-1005`). Export at `520 × 520` (2× the larger `260 × 260` slot). The Game Information page reuses the same files on its Characters & Lore hub (`96 × 96` CSS px, `size.page.portrait-hub`) and each profile (`160 × 160`, `size.page.portrait-profile`; `info.css`), so no extra export is needed.

## Placeholder-Only Styles & Dropping Art In

- **Placeholder-only styles:** The `.imgbox-label` pill (`color.surface.placeholder` translucent fill, dashed `border.width.stage.3` border in `color.accent.primary`, text label; `stage.css:355-371`) is strictly a placeholder fallback. When an image loads, `.imgbox.loaded .imgbox-label` hides it (`display: none !important;`, `stage.css:373-375`).
- **Condition icon reuse:** Each condition icon shows at `180 × 180` on the conditions card and, except weather, at `62 × 62` in the bottom panel's life row, so keep the drawing bold enough to read small. Weather icons also fill the `185 × 185` weather box during a run. A larger square export (for example `512 × 512`) is fine: every image is scaled down to fit its box.
- **Adding art needs no code change:** Drop the `.png` files into the folders above using the exact paths in the table. While a file is missing, `setImage` (`src/ui-stage.ts:61-73`) removes the broken `<img>` on `error` so the placeholder label stays readable without a browser broken-image icon.
