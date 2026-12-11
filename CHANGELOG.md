# Changelog

All notable changes to the game. The format follows
[Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning 2.0.0](https://semver.org).

## [Unreleased]

## [0.21.5] - 2026-12-11
### Fixed
- The car's description no longer promises you'll arrive on time (its distance still varies).
- The Comfortable living condition now says "allowance" for the students instead of "income" (and "income or allowance" on the Game Information page).
- Fixed typos and missing apostrophes in the Walk and Tricycle descriptions and a few of the commuter's lines.

## [0.21.4] - 2026-12-11
### Added
- A **source code** link on the title screen, the Game Information page and the plain version now opens the game's GitHub repository, so anyone can find the code.

## [0.21.3] - 2026-12-11
### Changed
- Behind the scenes, the tutorial guide, the edge of the scene and the Game Information cards now take their colours, borders, corners, shadows and layering from the game's shared style settings instead of typed-in numbers, so later style changes stay consistent. Nothing looks or works differently.

## [0.21.2] - 2026-12-11
### Fixed
- On phones, the game's buttons, condition icons, tutorial buttons, "learn more" links and the changelog link are easier to tap: each now reacts to a tap at least 24 px across. Nothing looks different. The condition icons and the title's tutorial button sit close to their neighbours, so on the smallest phones they grow as far as the space allows.
- The plain version now calls the PWD student "PWD student" on the character select and turn screens, like the main game.

## [0.21.1] - 2026-12-11
### Changed
- The game is now called Biyahe. The title screen, the plain version and the page titles all show the new name.
### Fixed
- Playing the PWD student, today's conditions now say "school" instead of "workplace" and "work", like the Student's. The Game Information page names both students.
- A ride's picture now shows from the start of its first trip, even on a slow connection. Before, a ride you hadn't taken yet (often the tricycle) could show as a box with its name instead.

## [0.21.0] - 2026-12-09
### Changed
- The character profiles on the Game Information page are now written: Bea the student, Mateo the worker and Dawn the PWD student each have their own quote, age, school or work, home, what they carry, a typical day, likes, dislikes, worries and background. Each card in Characters & Lore shows the character's quote. Their daily route and sources still say "Coming soon."

## [0.20.0] - 2026-12-08
### Added
- The screen now shows real places, turned into pixel art to match the game, and the place changes every turn. Each kind of weather has its own set of places: some move like short clips and some slowly pan across. The title screens show one of two scenes. The same seed always shows the same places. If your device is set to reduce motion, the scenes stay still. The plain version has no scenes.
### Changed
- The screen now looks set into the console, with a shadowed edge all round.
- The cards, ride buttons, boxes and flags on the screen cast a shadow, so they sit on the scene instead of looking pasted on.
- The title menu and each ride's stats sit on a soft dark patch, so they stay easy to read over any scene. The distance, km and "left" lines are lighter or more strongly outlined for the same reason, and the "start >>" button on the starting conditions has a solid fill.

## [0.19.1] - 2026-12-08
### Removed
- Character profiles on the Game Information page no longer have a "Commuting in Metro Manila" part. A character's commute may be told in their background instead.

## [0.19.0] - 2026-12-08
### Added
- The orange background around the game, the Game Information page and the changelog now has a grid of small squares that slowly flicker. The squares are faint next to the console and the text, and get darker towards the edges of the screen. If your device is set to reduce motion, the grid stays still. The plain version has no grid.
### Changed
- The version and seed line under the console, the Worker's outline colour and the changelog's error box border are a shade darker, so they stay easy to read over the grid.

## [0.18.0] - 2026-12-07
### Added
- When a run ends, a short epilogue now tells the story of how it ended before the results. What it says depends on how the run went, so different runs end in different ways. Click or tap to show it all at once, and press continue to see the results.
- The plain version shows the epilogue too, under its result.

## [0.17.0] - 2026-12-07
### Added
- Characters & Lore on the Game Information page now opens on a card for each character, and each card opens their own profile page in their colours: who they are, their days, what they carry and worry about, and the research behind them. The team is still writing these, so most parts say "Coming soon." for now.
- Each character in Game Data links to their profile, and each profile links back to their stats.
### Changed
- The Worker's outline colour is a shade darker, so it stands out a little better.
- Game Data now calls the PWD character "PWD student", the same as the game.

## [0.16.0] - 2026-12-07
### Added
- The commuter now talks. On each turn the speech bubble shows what they're thinking: a passing thought, a bit of trivia, or a comment on the rides on offer. After each ride a new bubble under the results gives their reaction to the ride and to any event. Each character has their own lines in their own voice, and the lines change with the weather, the starting conditions and how low their money or energy is.
- Lines with a real-world fact show a "learn more..." link to the source.
- A line too long for its bubble is cut short. Hover over it, focus it or tap it to read the whole line.
- Art for the three characters (on the character select cards and in the bottom panel during a run) and for six rides: Jeepney, Train, Motorcycle, Car, Walk and Tricycle.

### Changed
- The result boxes are shorter, with slightly smaller text, to make room for the reaction bubble.
- The ride crossing the screen no longer sits in a framed box; it moves across the scene on its own.

## [0.15.0] - 2026-11-30
### Added
- A tutorial, started from the new "tutorial" button under Start on the title screen. It plays a short guided run as the Student: a guide explains the goal, the conditions, the money and energy meters, the rides, events and the return button, one thing at a time, with the part it's talking about highlighted.
- For the first two turns the tutorial waits for you to do each step; from the third turn you finish the run on your own. "Skip tutorial" leaves it at any time, and the guide's text can be hidden while you look at the screen.
- The tutorial's ending offers "start new game" and "back to title".
### Changed
- The title screen now lists start, tutorial and game info, a little closer together.

## [0.14.0] - 2026-11-30
### Added
- A new Game Information page, opened from the "game info" button under Start on the title screen (and a link in the plain version).
- Game Data lists every character, ride, random event and starting condition with its numbers: starting money and energy, fares, energy costs, distances, uses per run, what each event does and which rides it can follow, and what each condition changes. Each starting condition's name is coloured by its effect: green if it only helps, red if it only hurts, orange if it does both, gray if it does nothing.
- Each ride has a short description.
- A Terms section explains what a run and a turn are.
- A Characters & Lore section, where each character's background will appear once the research is in.
## [0.13.0] - 2026-11-30
### Changed
- Each character now has their own colours once a run starts. The Worker's panel, ride buttons and frames are brown, and the PWD's are red. The Student keeps the purple.
- The Worker and PWD cards on the character select screen use the same colours as their runs.

## [0.12.0] - 2026-11-24
### Added
- Every run now starts with five starting conditions: the weather, your school or workplace, your living situation, your family and something personal. A new "today's conditions" screen rolls them like a slot machine before your first turn.
- Conditions can change your starting money, your max energy and how much energy each ride costs, and some take a ride away for the whole run (for example, no motorcycle if you fear them).
- The bottom panel has a new "life" row with an icon for each condition. Hover, focus or tap an icon to see what it does.
- Hand-drawn icons for every condition.
- The plain version (`?ui=plain`) lists your conditions under the turn and on the ending screen.
- The ending screen lists the run's conditions. Long stats scroll inside the box.
### Changed
- Weather is now one of the starting conditions. Rain still makes every ride cost 30% more energy and takes the motorcycle away.
- A PWD walking or riding the jeep in the rain now loses 40 and 27 energy, instead of 42 and 29, because the PWD penalty is now added after the weather.
- Seed links keep the same weather as before, but the other conditions are new, so runs play out differently and earlier simulation results no longer match.

## [0.11.0] - 2026-11-23
### Changed
- Each turn now offers 3 rides, picked at random from the ones you can take. If you can't afford any of them, you can still walk.
- Seed links from before 0.11.0 now play out differently, and earlier simulation results no longer match.

## [0.10.0] - 2026-11-22
### Changed
- Titles, labels and the money and energy numbers now have outlines, so they are easier to read on the sky and the purple panel.
- The purple borders, the win and loss titles, the Start button and the page footnote are a little deeper in colour.
- When you move through the buttons with the Tab key, the selected button now pops up or lifts like it does under the mouse, instead of showing a white box.
- A few boxes and buttons moved by a few pixels so their edges line up.

## [0.9.1] - 2026-11-05
### Fixed
- Links inside changelog entries now only open web addresses.

## [0.9.0] - 2026-11-05
### Added
- A changelog page now shows what changed in each version. Open it from the version number on the title screen.

## [0.8.0] - 2026-11-04
### Added
- Each new game now gets its own seed from the moment you pick a character.
### Changed
- Seeds now go from 0 to 999,999. Links with a bigger seed start a new random game instead.
- The weather, ride distances and events on the same turn are now less linked to each other.
- Old seed links now play out differently, and earlier simulation results no longer match exactly.

## [0.7.0] - 2026-11-04
### Added
- Theme contracts and scaffolding for character-specific UI styles, meter modes, and commuter badges.

## [0.6.1] - 2026-11-02
### Changed
- Options now fade out at the edges of the swipe row.
### Fixed
- Long event text now stays inside its box.
- On an iPhone held sideways, Safari's toolbar no longer covers the game, and the orange background reaches the screen edges.

## [0.6.0] - 2026-11-02
### Added
- A vehicle now drives across the scene after each choice, and the bars and flag slide to their new values.
- On a phone held upright, the options become a row you can swipe forever in either direction.

## [0.5.0] - 2026-11-02
### Added
- Full games can now be played on the new screen, with a result screen after each move and an ending popup.
- Events now appear on the result screen.
- Return takes back your last choice, for testing. It may be removed in a later version.

## [0.4.1] - 2026-11-01
### Added
- Pixel fonts for the title and all other text.
### Changed
- The frame and side buttons now have 3D shading.
- Option cards now match the Canva design, with a short name in a pill and the costs below it.
- The speech bubble is now a plain rounded rectangle.
- The scene now shows as a labelled box until the group's backgrounds arrive.
### Fixed
- The energy bar now lines up with the money bar.

## [0.4.0] - 2026-11-01
### Added
- A new game screen with a console frame, scene and bottom panel, plus title and character select screens. Options can't be chosen on it yet in this version.
- Pictures from the group can be added by filename. Until then, each one shows as a labelled box.
- A link such as `?ui=plain` shows the original plain screens, and it works alongside `?seed=`.
### Changed
- The main link now opens the new game screen.

## [0.3.0] - 2026-11-01
### Added
- The game version now shows on the character select screen.
### Changed
- Runs are now counted in turns instead of segments.
- The Clear Traffic Flow event now says "along this stretch".

## [0.2.0] - 2026-11-01
### Added
- A link such as `?seed=123` plays that exact run.
- The seed now shows on the journey and ending screens.
- `SEED` setting for fixing the seed of every run.
### Changed
- Random rolls now come from a seeded `fixedSin` formula, with one fixed roll per turn and purpose.
- The original Python game moved into `python/`.

## [0.1.0] - 2026-11-01
### Added
- First web version of the game, ported from Python to HTML, CSS and TypeScript.
### Fixed
- The game no longer crashes when Walk is the only option left, a bug in the Python version.
