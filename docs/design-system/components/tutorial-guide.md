# 7.21 Tutorial Guide

> Spec 7.21 of the [Biyahe design system](../../DESIGN_SYSTEM.md).

1. **Purpose:** Walks a new player through a scripted run on the real game screens, one thing at a time: a guide bubble explains, and a highlight ring shows what it's talking about. It names objects and stats only, never odds.
2. **When to use:** Only in the tutorial mode of `index.html` (`index.html?tutorial`), opened by the title screen's tutorial button ([`title-screen.md`](title-screen.md)). `?ui=plain` has no tutorial.
3. **Anatomy:** These parts sit over the whole window, outside the stage, so the bubble can use the room around the stage on a phone. `src/tutorial.ts` measures and places them.
   - **Highlight ring (`.tut-ring`):**
     - From the outside in: a soft glow in `color.tutorial.glow` that pulses (`motion.duration.tutorial-pulse`), a `4px` ring in `color.tutorial.ring` (`color.stat.money`), and a thin `2px` edge in `color.tutorial.ring-edge` (`color.ink.primary`) inside it.
     - Things that sit close together and belong together share one ring: the distance label, track and flags; a meter's label, bar and number; both meters together.
     - Separate rings are used only when the step needs to point at separate things, such as the meters and continue >>.
   - **Dim layer (`.tut-dim`):** `color.tutorial.dim` over the whole window, with a hole cut around each ring.
   - **Guide bubble (`.tut-bubble`):**
     - The speech-bubble look (`7.9`) made see-through: `color.tutorial.bubble`, a `color.accent.primary` border.
     - `.tut-head` holds the counter `.tut-count` ("tutorial N / 20", `font.family.display`) and a **hide** button (`.tut-hide`).
     - `.tut-text` (`font.family.body`, `color.ink.primary`).
     - `.tut-foot` holds **skip tutorial** (`.tut-skip`), then either **next >>** (`.tut-next`) or the step's instruction (`.tut-hint`, e.g. "▶ pick a ride").
     - Sizes follow the stage width (`36/1920` of it), with a `15px` floor so phones stay readable.
   - **Show-tutorial tab (`.tut-tab`):** the collapsed bubble, a small pill where the bubble was. It sits on the bubble's edge nearest the highlight and lines up with the highlight, so it's found right next to what's highlighted.
   - **Faded things (`.tut-faded`):** things that can't be chosen during a step, such as the Worker and PWD cards on step 1, at `opacity.tutorial-faded` in grey.
   - **Status line (`.tut-status`):** hidden from sight. Screen readers read each step's text from it.
4. **Variants:**
   - **Explanation step:** has next >>, and the dim layer is on.
   - **Action step:** has an instruction instead of next >>, and there's no dimming, so the player can read the whole screen first. Examples: pick the Student, press start >>, pick a ride, continue, return.
   - **Last step (the ending):** has no skip button, because the ending box's own buttons end the tutorial.
5. **States:**
   - `waiting`: nothing shows while the screen fades in, or while the condition reels spin.
   - `shown`.
   - `collapsed`: only the tab and the rings show, with no dimming. The bubble is still placed but invisible (`.tut-collapsed`), so the tab can take its spot.
   - The ring's pulse stops under `prefers-reduced-motion`.
6. **Behaviour:**
   - **The run:**
     - Turns 1 and 2 are scripted by `TUTORIAL` in `src/data.ts`, and `Game` plays them. From turn 3 the player plays alone and the guide is quiet until the ending.
     - The numbers in the text are read from the live game, so they follow balance changes.
   - **Clicks:**
     - Each step lets through only its own target. That is next >> on explanation steps, the highlighted thing on action steps, and the life icons on the life-row step.
     - All other clicks and key presses on the stage do nothing.
     - The bubble and the tab always work, and skip tutorial goes straight to the title.
   - **Where the bubble goes:** it never covers a ring, nor anything the step needs seen, such as the meters while picking a ride. It tries these places in order:
     1. below or above the stage;
     2. beside a target;
     3. a corner of the stage, each narrower if needed;
     4. the bottom of the window.
   - **Return:** it is hidden on turn 1's result. The guide teaches it on turn 2.
   - **Ending:** the ending box shows **start new game** (a normal run, to character select) and **back to title**.
   - **Leaving:** every way out drops `?tutorial` from the link and keeps any other parameters.
7. **Accessibility:**
   - **Focus:** next >> takes the focus on explanation steps and the bubble takes it on action steps. hide, skip, the tab and the bubble have a `color.accent.primary` focus outline.
   - **Contrast:**
     - The bubble text passes even over the darkest ground behind the see-through bubble (`contrast.md`): ink `11.62:1`, muted `4.76:1`, accent `7.11:1`, button labels `9.42:1`, all against `4.5:1`.
     - The ring's light orange alone is below `3:1` on the sky and the panel, so its thin dark inner edge carries the contrast: `9.05:1` against the orange, `14.19:1` against the sky and `4.91:1` against the panel, all against `3:1`.
8. **Status:** `matches` (`C80`), `drifts` (`C65`; see [`COMPONENTS.md`](../../COMPONENTS.md))
