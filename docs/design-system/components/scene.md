# 7.2 Scene, Image Placeholder, Vehicle & Weather Box

> Spec 7.2 of the [Commuter Game design system](../../DESIGN_SYSTEM.md). Layout boxes: [`layout-map.md`](../layout-map.md). Scene files: [`asset-slots.md`](../asset-slots.md).

1. **Purpose:** Renders the stage's screen as a hole in the console (`scene`) showing a pixel-filtered place that changes every turn (#025), reusable asset placeholder boxes (`imgbox`), the animated transit vehicle (`vehicle`), and the current weather indicator (`weather-box`).
2. **When to use:** Use `scene` as the shared stage viewport across all screens; use `imgbox` whenever displaying optional `assets/**/*.png` art with text fallback; use `vehicle` during move animation and `weather-box` on turn screens.
3. **Anatomy:**
   - **Scene (`.scene`): the hole's mouth.** The screen box (`layout.screen.{x,y,w,h}`) grown up and left by `size.stage.scene-wall` (12 px), corner radius `radius.stage.34`. Light comes from the top left, so the two walls you can see face away from it and are dark:
     - left wall: the box's own fill, `color.scene.wall-left`;
     - top wall: `::before`, `color.scene.wall-top`, mitred into the left wall at the corner.
   - **Scene picture (`.scene > .imgbox`): the hole's floor.** Sits one wall in, at the screen's size, with the sky gradient (`color.scene.sky-top` to `color.scene.sky-bottom`) until its art loads. Its top-left corner follows the mouth's (`radius.stage.34` minus the wall) and its bottom left matches the panel's; its right corners are square and run on under the frame.
   - **Edge rim (`.scene > .imgbox::after`):** one layer of inset shadows, two bands of `size.stage.scene-rim` per edge (`opacity.scene-rim.outer`, then `opacity.scene-rim.inner`). Each edge takes the colour of what it touches:
     - top and left: `color.scene.wall-top`;
     - right: `color.console.frame-light`;
     - bottom: the frame's bottom (a mix of `color.console.frame` and `color.console.frame-light`) on title, select and conditions, and the panel border (`color.accent.primary`, so the theme's colour) on the play screens.
     
     On the play screens the rim stops at `layout.scene-open.h` (440 px), the part above the panel. Plain alpha only, no blend modes: blending over the moving picture cost about a sixth of the frame rate.
   - **Scene art (`img.scene-art`):** the scene's PNG at one pixel per 12 px block, scaled up with `image-rendering: pixelated` and as wide as `--scene-width` blocks (a clip's frames side by side, or a pan's strip). It is `layout.scene-art.h` (768 px) tall, so 8 px fall under the panel.
     - On the play screens (`turn`, `moving`, `result`, `epilogue`, `ending`) it slides up so its `focusY` row (`src/scenes.ts`, 0 top to 1 bottom, middle by default) sits in the 440 px opening.
     - Title, select and conditions show the whole picture.
   - **Items on the scene:** solid items get `shadow.on-scene.drop` (a hard shadow down and right) plus a halo of two `size.on-scene.halo` bands in their own colour (`--on-scene-colour`, at `opacity.on-scene-halo.{inner,outer}`). This covers `.character-card`, `.cond-card`, `.begin-btn`, `.option-pill`, `.weather-box`, `.result-box` and `.distance-track`. `.flag` and `.reaction` take the drop shadow only, as a `drop-shadow` filter.
   - **Plates:** text that stands loose on the scene sits on a borderless patch of see-through black.
     - Each plate (`fill.scene-plate`) is five rectangles of `color.scene.plate` (15% black each) stacked in the middle. Each one is a scene block (`size.scene-plate.step`, 12 px) smaller than the last on some side, so the plate darkens toward the text in hard pixel steps, to about 55% under the text.
     - Title menu words (`.menu-btn::before`) reach `pad.scene-plate.x` (5 blocks) past the word and `pad.scene-plate.y` (2 blocks) above and below its letters. They are centred on the word's visual middle, 0.07 em below its box's middle.
     - Ride stats (`.option-stats::before`, 7.7) reach `pad.stats-plate.x` (3 blocks) sideways.
   - **Image box (`.imgbox`):** Container with inherited radius and sky gradient; fallback `.imgbox-label` in `color.accent.primary` on `color.surface.placeholder`, dashed border `border.width.stage.3`, radius `radius.stage.10`, padding `space.stage.4` × `space.stage.10`, `font.size.stage.34` (`font.line-height.tight`). In the scene the label reads `scene: <id>`.
   - **Vehicle (`.vehicle`):** Positioned inside `.scene` (`layout-map.md`). While it shows the placeholder: border `border.width.stage.7` in `color.accent.primary`, radius `radius.stage.30`, sky gradient. Once the ride's art loads, the border and the sky box drop away and the art stands on the scene by itself (#019).
   - **Weather box (`.weather-box`):** Positioned in upper-right scene (`layout-map.md`), border `border.width.stage.8` in `color.accent.primary`, radius `radius.stage.30`, label in `font.size.stage.30`.
4. **Variants:**
   - `C5` `.imgbox` owners: full `.scene` (label offset `space.stage.20`), `.card-art` (`C14`), `.weather-box` (`C20`), `.portrait` (`C27`), `.vehicle` (`C6`), `.event-art` (`C24`, label `font.size.stage.24`).
   - Scene kinds (`src/scenes.ts`):
     - **clip:** frames side by side, 123 blocks each. It steps one frame at a time, ping-pong or straight.
     - **pan:** one strip wider than the screen. It steps one block at a time, then back.
5. **States:**
   - `C5` `default`: shows `.imgbox-label`; `loaded`: hides `.imgbox-label` when `<img>` loads.
   - `C4` `is-moving` (scene art with more than one step): runs `scene-step`, a `transform: translateX(--scene-shift)` in `steps(--scene-steps, jump-none)` at `motion.scene-fps` (3) steps a second, `alternate` for ping-pong clips and pans, `normal` for straight clips. Under reduced motion it holds still on its first frame, or a pan's left end.
   - `C6` `default`: hidden; `moving`: visible and runs `drive` keyframe (`motion.duration.drive`); `loaded` (its `.imgbox` is `.loaded`): no border, no sky box.
   - Pixel art: `.card-art`, `.portrait`, `.vehicle` and the scene art use `image-rendering: pixelated`, so the art keeps hard edges when the stage scales it.
6. **Behaviour:**
   - **Which scene shows (`src/scenes.ts`):**
     - **Before a run:** title, select and conditions show one of the title scenes, picked with `Math.random` once per page load. It stays the same across those screens and comes back on Play again.
     - **During a run:** `sceneFor(seed, weather, turn)` shuffles the weather's pool once per run with the stateless `seededRoll` (purposes from 100000), and turn *t* shows the *t*-th scene, wrapping round. The same seed always shows the same scenes, and the game's own rolls never change.
     - **After a run:** the epilogue and ending keep the last turn's scene.
   - **Showing a scene (`setScene`):**
     - It is skipped if the scene is already showing, so its loop doesn't restart.
     - Otherwise it swaps in a new `<img>` and sets `--scene-width`, `--scene-steps`, `--scene-shift`, `--scene-direction` and `--scene-focus` on it.
     - Only the image on screen can mark the box `loaded`. A failed image is removed and the box forgets the scene, so showing it again retries.
     - When a turn shows, the next turn's file is preloaded.
   - **Other images:** `setImage` removes broken `<img>` elements on error so placeholder text remains visible.
   - **Vehicle:** `vehicle` drives left-to-right across `.scene` on `moving` and triggers `finishMove` on `animationend` (with `motion.timeout.move` fallback).
7. **Accessibility:**
   - The scene art is decorative (`alt=""`).
   - Every other `<img>` sets `alt` to the placeholder label.
   - `.imgbox-label` (`color.accent.primary` on `color.surface.placeholder`) meets 4.5:1 over the sky gradient (`color.scene.sky-top`..`color.scene.sky-bottom`), covering scene, weather, card-art, portrait, vehicle, and event-art placeholders (`contrast.md`).
   - Text over the moving scene is kept readable by its outline and its plate, since the ground under it changes.
8. **Status:** `matches` (`C4`, `C5`, `C6`, `C20`)

**Copies today:**
- `C4` (`scene`): `src/ui-stage.ts` (`setScene`, stage build), `src/scenes.ts`, `stage.css` (`.scene`, `.scene > .imgbox`, `img.scene-art`, "on the scene", "plates")
- `C5` (`imgbox`): `src/ui-stage.ts` (`placeholderImage`, `setImage`), `stage.css` (`.imgbox`)
- `C6` (`vehicle`): `src/ui-stage.ts`, `stage.css` (`.vehicle`)
- `C20` (`weather-box`): `src/ui-stage.ts`, `stage.css` (`.weather-box`)
