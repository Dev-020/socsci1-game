# Contrast Pairs

> Part of the [Commuter Game design system](../DESIGN_SYSTEM.md) (§9).
> Generated from [`base.css`](../../base.css) (`:root`) and a list of foreground/background pairs by a local script (not published). Don't edit the table by hand: change `base.css` and regenerate it.
> Text shadows and outlines are ignored in WCAG contrast ratios. Translucent fills (`rgba(...)`) are composited over their adjacent opaque ground. Failing pairs are listed in `DESIGN_SYSTEM.md` §9 as proposed findings for P3.

<!-- generated:contrast -->
| Foreground | Background | Source | Ratio | Needs | Pass | Where |
|---|---|---|---|---|---|---|
| `--color-stat-money` | `--color-ink-primary` | base.css | 9.05:1 | 3.0:1 | yes | `stage.css:253` (.game-title (halo as ground)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:265` (.tagline (halo as ground)) |
| `--color-console-frame` | `--color-scene-sky-bottom` | base.css | 4.73:1 | 4.5:1 | yes | `stage.css:275` (.menu-btn (button; shadow ignored)) |
| `--color-console-frame` | `--color-scene-sky-bottom` | base.css | 4.73:1 | 4.5:1 | yes | `stage.css:293` (.tutorial-btn tutorial button (menu-btn style; shadow ignored)) |
| `--color-console-frame` | `--color-scene-sky-bottom` | base.css | 4.73:1 | 4.5:1 | yes | `stage.css:299` (.info-btn game info link (menu-btn style; shadow ignored)) |
| `--color-text-footnote` | `--color-surface-backdrop` | base.css | 5.31:1 | 4.5:1 | yes | `stage.css:307` (.footnote and changelog link on backdrop) |
| `--color-stat-money` | `--color-ink-primary` | base.css | 9.05:1 | 4.5:1 | yes | `stage.css:323` (.select-heading (halo as ground)) |
| `--color-text-inverse` | `--color-surface-panel` | base.css | 3.14:1 | 4.5:1 | **no** | `stage.css:335` (.card-0 (Student) text) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:331` (.card-0 (Student) border on sky) |
| `--color-text-inverse` | `--color-theme-worker-panel` | base.css | 2.56:1 | 4.5:1 | **no** | `stage.css:375` (.card-1 (Worker) text) |
| `--color-theme-worker-edge` | `--color-scene-sky-bottom` | base.css | 5.59:1 | 3.0:1 | yes | `stage.css:375` (.card-1 (Worker) border on sky) |
| `--color-text-inverse` | `--color-theme-pwd-panel` | base.css | 3.00:1 | 4.5:1 | **no** | `stage.css:381` (.card-2 (PWD) text) |
| `--color-theme-pwd-edge` | `--color-scene-sky-bottom` | base.css | 5.57:1 | 3.0:1 | yes | `stage.css:381` (.card-2 (PWD) border on sky) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:527` (.distance-label (halo as ground)) |
| `--color-console-frame-dark` | `--color-scene-sky-top` | base.css | 4.61:1 | 3.0:1 | yes | `stage.css:537` (.distance-track border on sky) |
| `--color-track-bar` | `--color-scene-sky-top` | base.css | 3.01:1 | 3.0:1 | yes | `stage.css:536` (.distance-track fill on sky) |
| `--color-accent-primary` | `--color-scene-sky-top` | base.css | 7.39:1 | 3.0:1 | yes | `stage.css:580` (.weather-box border on sky) |
| `--color-accent-primary` | `--color-surface-placeholder over --color-scene-sky-top` | base.css | 8.45:1 | 4.5:1 | yes | `stage.css:208` (.imgbox-label on sky-top (scene, weather, card-art, portrait, vehicle, event-art)) |
| `--color-accent-primary` | `--color-surface-placeholder over --color-scene-sky-bottom` | base.css | 9.10:1 | 4.5:1 | yes | `stage.css:208` (.imgbox-label on sky-bottom (scene, weather, card-art, portrait, vehicle, event-art)) |
| `--color-accent-primary` | `--color-surface-placeholder over --color-scene-sky-top` | base.css | 8.45:1 | 3.0:1 | yes | `stage.css:205` (.imgbox-label dashed border on sky-top) |
| `--color-accent-primary` | `--color-surface-placeholder over --color-scene-sky-bottom` | base.css | 9.10:1 | 3.0:1 | yes | `stage.css:205` (.imgbox-label dashed border on sky-bottom) |
| `--color-track-pole` | `--color-scene-sky-top` | base.css | 3.01:1 | 3.0:1 | yes | `stage.css:553` (.flag::before pole on sky) |
| `--color-status-danger` | `--color-scene-sky-top` | base.css | 3.55:1 | 3.0:1 | yes | `stage.css:561` (.flag::after pennant on sky) |
| `--color-text-inverse` | `--color-surface-panel` | base.css | 3.14:1 | 4.5:1 | **no** | `stage.css:622` (.option-pill label) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:619` (.option-pill border on sky) |
| `--color-stat-money` | `--color-ink-primary` | base.css | 9.05:1 | 4.5:1 | yes | `stage.css:638` (.option-pesos (halo as ground)) |
| `--color-stat-energy` | `--color-stat-energy-edge-deep` | base.css | 4.55:1 | 4.5:1 | yes | `stage.css:648` (.option-energy (halo as ground, deep shade)) |
| `--color-ink-primary` | `--color-scene-sky-bottom` | base.css | 14.19:1 | 4.5:1 | yes | `stage.css:652` (.option-km on sky) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 4.5:1 | yes | `stage.css:657` (.option-uses on sky) |
| `--color-text-disabled` | `--color-surface-disabled` | base.css | 2.60:1 | 4.5:1 | **no** | `stage.css:670` (.option:disabled .option-pill text (WCAG disabled exempt)) |
| `--color-border-disabled` | `--color-scene-sky-bottom` | base.css | 3.54:1 | 3.0:1 | yes | `stage.css:669` (.option:disabled .option-pill border (WCAG disabled exempt)) |
| `--color-text-disabled` | `--color-scene-sky-bottom` | base.css | 4.22:1 | 4.5:1 | **no** | `stage.css:674` (.option:disabled .option-line on sky (WCAG disabled exempt)) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 4.5:1 | yes | `stage.css:687` (.speech text) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:684` (.speech border on panel) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 4.5:1 | yes | `stage.css:729` (.reaction text and .chatter-source learn more... tag text) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 3.0:1 | yes | `stage.css:727` (.chatter-source tag border on the bubble) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:687` (.reaction border and tail on sky) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:704` (.panel top border against sky-bottom) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:704` (.panel top border against panel) |
| `--color-text-inverse` | `--color-surface-panel` | base.css | 3.14:1 | 3.0:1 | yes | `stage.css:724` (.player-name (h2 >= 48*--px)) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:734` (.commuter-badge border on panel) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:740` (.commuter-badge text (halo as ground)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:754` (.stat-label (halo as ground)) |
| `--color-stat-money` | `--color-stat-money-edge-deep` | base.css | 4.50:1 | 4.5:1 | yes | `stage.css:785` (.money-value readout (halo as ground)) |
| `--color-stat-energy` | `--color-stat-energy-edge-deep` | base.css | 4.55:1 | 4.5:1 | yes | `stage.css:790` (.energy-value readout (halo as ground)) |
| `--color-stat-money-edge` | `--color-surface-panel` | base.css | 1.04:1 | 3.0:1 | **no** | `stage.css:797` (.money-bar border on panel) |
| `--color-stat-money` | `--color-fill-meter-track over --color-surface-panel` | base.css | 2.14:1 | 3.0:1 | **no** | `stage.css:805` (.money-fill on meter track) |
| `--color-stat-energy-edge` | `--color-surface-panel` | base.css | 1.53:1 | 3.0:1 | **no** | `stage.css:819` (.energy-seg border on panel) |
| `--color-stat-energy` | `--color-fill-meter-track over --color-surface-panel` | base.css | 2.26:1 | 3.0:1 | **no** | `stage.css:827` (.energy-seg fill on meter track) |
| `--color-stat-energy-edge` | `--color-surface-panel` | base.css | 1.53:1 | 3.0:1 | **no** | `stage.css:834` (continuous .energy-bar outer border on panel) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:922` (.panel-btn label (halo as ground)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:937` (.panel-btn:hover label (halo as ground)) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:916` (.panel-btn and .portrait border on panel) |
| `--color-accent-primary` | `--color-scene-sky-top` | base.css | 7.39:1 | 3.0:1 | yes | `stage.css:1012` (.vehicle border on sky-top (placeholder only; no border once the ride's art loads)) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:1012` (.vehicle border on sky-bottom (placeholder only; no border once the ride's art loads)) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 3.0:1 | yes | `stage.css:1079` (.event-art border on result-event card) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 3.0:1 | yes | `stage.css:1053` (.result-move .result-title (h3 >= 48*--px)) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 4.5:1 | yes | `stage.css:1061` (.result-event .result-title (h3 < 48*--px)) |
| `--color-ink-primary` | `--color-surface-card` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1071` (.result-line and .event-desc) |
| `--color-console-frame-dark` | `--color-surface-card` | base.css | 5.88:1 | 4.5:1 | yes | `stage.css:1099` (.event-effects) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:1015` (.result-box border on sky) |
| `--color-status-win` | `--color-surface-card` | base.css | 4.52:1 | 4.5:1 | yes | `stage.css:1137` (.ending-title win (h2 < 48*--px)) |
| `--color-status-danger` | `--color-surface-card` | base.css | 4.53:1 | 4.5:1 | yes | `stage.css:1142` (.ending-title lose (h2 < 48*--px)) |
| `--color-ink-primary` | `--color-surface-card` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1149` (.ending-text and .ending-stats) |
| `--color-accent-primary` | `--color-surface-scrim over --color-scene-sky-bottom` | base.css | 3.19:1 | 3.0:1 | yes | `stage.css:1119` (.ending-box border on scrim) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1181` (.ending-btn label (halo as ground)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1186` (.ending-btn:hover label (halo as ground)) |
| `--color-ink-primary` | `--color-surface-card` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1068` (.epilogue-text (#017)) |
| `--color-status-win` | `--color-surface-card` | base.css | 4.52:1 | 3.0:1 | yes | `stage.css:1055` (.epilogue-box win border against the white box) |
| `--color-status-danger` | `--color-surface-card` | base.css | 4.53:1 | 3.0:1 | yes | `stage.css:1059` (.epilogue-box lose border against the white box) |
| `--color-ink-primary` | `--color-surface-scrim-soft over --color-scene-sky-bottom` | base.css | 7.58:1 | 3.0:1 | yes | `stage.css:1063` (.epilogue-box focus outline on its scrim) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 3.0:1 | yes | `stage.css:1077` (.epilogue-cursor and .epilogue-btn border on the white box) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:1088` (.epilogue-btn label (halo as ground)) |
| `--color-ink-primary` | `--color-surface-panel` | base.css | 4.91:1 | 4.5:1 | yes | `stage.css:422` (.cond-category on condition card (#009)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:463` (.cond-name (halo as ground) (#009)) |
| `--color-ink-primary` | `--color-surface-panel` | base.css | 4.91:1 | 4.5:1 | yes | `stage.css:472` (.cond-desc and .cond-effects on condition card (#009)) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:407` (.cond-card border on sky (#009)) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:429` (.cond-reel border on condition card (#009)) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:864` (.life-icon border on panel (#009)) |
| `--color-accent-primary` | `--color-scene-sky-bottom` | base.css | 8.69:1 | 3.0:1 | yes | `stage.css:886` (.cond-tip border on sky (#009)) |
| `--color-ink-primary` | `--color-surface-panel` | base.css | 4.91:1 | 4.5:1 | yes | `stage.css:889` (.cond-tip text (#009)) |
| `--color-text-inverse` | `--color-ink-primary` | base.css | 15.38:1 | 4.5:1 | yes | `stage.css:901` (.cond-tip-title (halo as ground) (#009)) |
| `--color-accent-primary` | `--color-surface-panel` | base.css | 3.00:1 | 3.0:1 | yes | `stage.css:510` (.stage-scroll thumb on condition card (#009)) |
| `--color-plain-text` | `--color-plain-bg` | base.css | 16.33:1 | 4.5:1 | yes | `style.css:27` (plain light body and h1/h2 text) |
| `--color-plain-muted` | `--color-plain-bg` | base.css | 5.11:1 | 4.5:1 | yes | `style.css:52` (plain light .muted and button small text) |
| `--color-plain-line` | `--color-plain-bg` | base.css | 3.02:1 | 3.0:1 | yes | `style.css:93` (plain light button and .report border) |
| `--color-plain-text` | `--color-plain-bg` | base.css | 16.33:1 | 3.0:1 | yes | `style.css:103` (plain light button:hover:enabled border) |
| `--color-plain-fill` | `--color-plain-line` | base.css | 5.41:1 | 3.0:1 | yes | `style.css:74` (plain light .bar fill on track) |
| `--color-plain-text-dark` | `--color-plain-bg-dark` | base.css | 15.32:1 | 4.5:1 | yes | `style.css:12` (plain dark body and h1/h2 text) |
| `--color-plain-muted-dark` | `--color-plain-bg-dark` | base.css | 6.43:1 | 4.5:1 | yes | `style.css:13` (plain dark .muted and button small text) |
| `--color-plain-line-dark` | `--color-plain-bg-dark` | base.css | 3.01:1 | 3.0:1 | yes | `style.css:14` (plain dark button and .report border) |
| `--color-plain-text-dark` | `--color-plain-bg-dark` | base.css | 15.32:1 | 3.0:1 | yes | `style.css:103` (plain dark button:hover:enabled border) |
| `--color-plain-fill-dark` | `--color-plain-line-dark` | base.css | 5.09:1 | 3.0:1 | yes | `style.css:16` (plain dark .bar fill on track) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 3.0:1 | yes | `changelog.css:54` (.page-title (h1 >= 24px)) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 4.5:1 | yes | `changelog.css:11` (changelog body, .back-link, .page-intro, .loading-text) |
| `--color-accent-primary` | `--color-surface-backdrop` | base.css | 5.54:1 | 4.5:1 | yes | `changelog.css:42` (.back-link:hover and focus-visible) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 3.0:1 | yes | `changelog.css:75` (.version-card border on backdrop) |
| `--color-ink-primary` | `--color-surface-card` | base.css | 15.38:1 | 4.5:1 | yes | `changelog.css:104` (.version-number (h2 < 24px) and .item text) |
| `--color-text-muted` | `--color-surface-card` | base.css | 6.31:1 | 4.5:1 | yes | `changelog.css:110` (.version-date text) |
| `--color-link-subtle` | `--color-surface-card` | base.css | 7.74:1 | 4.5:1 | yes | `changelog.css:116` (.compare-link resting) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 4.5:1 | yes | `changelog.css:260` (.item-link resting and .compare-link:hover) |
| `--color-link-hover` | `--color-surface-card` | base.css | 12.37:1 | 4.5:1 | yes | `changelog.css:267` (.item-link:hover and focus-visible) |
| `--color-ink-primary` | `--color-surface-subtle` | base.css | 14.54:1 | 4.5:1 | yes | `changelog.css:143` (.unreleased-summary text) |
| `--color-ink-primary` | `--color-surface-subtle-hover` | base.css | 13.51:1 | 4.5:1 | yes | `changelog.css:147` (.unreleased-summary:hover text) |
| `--color-text-inverse` | `--color-surface-panel` | base.css | 3.14:1 | 4.5:1 | **no** | `changelog.css:164` (.unreleased-badge text) |
| `--color-status-added-text` | `--color-status-added-bg` | base.css | 7.23:1 | 4.5:1 | yes | `changelog.css:211` (.tag-added text) |
| `--color-status-changed-text` | `--color-status-changed-bg` | base.css | 5.57:1 | 4.5:1 | yes | `changelog.css:217` (.tag-changed text) |
| `--color-status-fixed-text` | `--color-status-fixed-bg` | base.css | 9.13:1 | 4.5:1 | yes | `changelog.css:223` (.tag-fixed text) |
| `--color-status-removed-text` | `--color-status-removed-bg` | base.css | 7.45:1 | 4.5:1 | yes | `changelog.css:229` (.tag-removed text) |
| `--color-ink-primary` | `--color-surface-code` | base.css | 13.31:1 | 4.5:1 | yes | `changelog.css:256` (.code-inline text) |
| `--color-console-frame-dark` | `--color-surface-card` | base.css | 5.88:1 | 4.5:1 | yes | `changelog.css:289` (.error-title (h2 < 24px)) |
| `--color-border-error` | `--color-surface-backdrop` | base.css | 3.54:1 | 3.0:1 | yes | `changelog.css:282` (.error-card border on backdrop) |
| `--color-theme-worker-edge` | `--color-scene-sky-top` | base.css | 4.75:1 | 3.0:1 | yes | `stage.css:580` (Worker theme: .weather-box, .vehicle borders on sky-top) |
| `--color-theme-worker-edge` | `--color-scene-sky-bottom` | base.css | 5.59:1 | 3.0:1 | yes | `stage.css:620` (Worker theme: .option-pill, .cond-card, .result-box, .reaction, .cond-tip borders on sky-bottom) |
| `--color-theme-worker-edge` | `--color-scene-sky-bottom` | base.css | 5.59:1 | 4.5:1 | yes | `stage.css:661` (Worker theme: .option-uses on sky) |
| `--color-theme-worker-edge` | `--color-surface-placeholder over --color-scene-sky-top` | base.css | 5.44:1 | 4.5:1 | yes | `stage.css:202` (Worker theme: .imgbox-label on sky-top) |
| `--color-theme-worker-edge` | `--color-surface-placeholder over --color-scene-sky-bottom` | base.css | 5.86:1 | 4.5:1 | yes | `stage.css:202` (Worker theme: .imgbox-label on sky-bottom) |
| `--color-theme-worker-edge` | `--color-surface-card` | base.css | 6.06:1 | 4.5:1 | yes | `stage.css:684` (Worker theme: .speech, .reaction and .chatter-source text; .epilogue-btn border and .epilogue-cursor) |
| `--color-theme-worker-edge` | `--color-theme-worker-panel` | base.css | 2.37:1 | 3.0:1 | **no** | `stage.css:713` (Worker theme: .portrait, .panel-btn, .life-icon, .commuter-badge, .speech borders on panel) |
| `--color-ink-primary` | `--color-theme-worker-panel` | base.css | 6.02:1 | 4.5:1 | yes | `stage.css:886` (Worker theme: .cond-tip text) |
| `--color-text-inverse` | `--color-theme-worker-panel` | base.css | 2.56:1 | 4.5:1 | **no** | `stage.css:620` (Worker theme: .option-pill label) |
| `--color-theme-pwd-edge` | `--color-scene-sky-top` | base.css | 4.73:1 | 3.0:1 | yes | `stage.css:580` (PWD theme: .weather-box, .vehicle borders on sky-top) |
| `--color-theme-pwd-edge` | `--color-scene-sky-bottom` | base.css | 5.57:1 | 3.0:1 | yes | `stage.css:620` (PWD theme: .option-pill, .cond-card, .result-box, .reaction, .cond-tip borders on sky-bottom) |
| `--color-theme-pwd-edge` | `--color-scene-sky-bottom` | base.css | 5.57:1 | 4.5:1 | yes | `stage.css:661` (PWD theme: .option-uses on sky) |
| `--color-theme-pwd-edge` | `--color-surface-placeholder over --color-scene-sky-top` | base.css | 5.41:1 | 4.5:1 | yes | `stage.css:202` (PWD theme: .imgbox-label on sky-top) |
| `--color-theme-pwd-edge` | `--color-surface-placeholder over --color-scene-sky-bottom` | base.css | 5.83:1 | 4.5:1 | yes | `stage.css:202` (PWD theme: .imgbox-label on sky-bottom) |
| `--color-theme-pwd-edge` | `--color-surface-card` | base.css | 6.03:1 | 4.5:1 | yes | `stage.css:684` (PWD theme: .speech, .reaction and .chatter-source text; .epilogue-btn border and .epilogue-cursor) |
| `--color-theme-pwd-edge` | `--color-theme-pwd-panel` | base.css | 2.01:1 | 3.0:1 | **no** | `stage.css:713` (PWD theme: .portrait, .panel-btn, .life-icon, .commuter-badge, .speech borders on panel) |
| `--color-ink-primary` | `--color-theme-pwd-panel` | base.css | 5.13:1 | 4.5:1 | yes | `stage.css:886` (PWD theme: .cond-tip text) |
| `--color-text-inverse` | `--color-theme-pwd-panel` | base.css | 3.00:1 | 4.5:1 | **no** | `stage.css:620` (PWD theme: .option-pill label) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 4.5:1 | yes | `info.css:11` (info body, .back-link, .page-intro, .screen-back) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 3.0:1 | yes | `info.css:158` (.section-title (display font)) |
| `--color-accent-primary` | `--color-surface-backdrop` | base.css | 5.54:1 | 4.5:1 | yes | `info.css:134` (.jump-links and .back-link/.screen-back hover) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 3.0:1 | yes | `info.css:169` (.info-card and .menu-card border on backdrop) |
| `--color-accent-primary` | `--color-surface-backdrop` | base.css | 5.54:1 | 3.0:1 | yes | `info.css:96` (.menu-card:hover border on backdrop) |
| `--color-ink-primary` | `--color-surface-card` | base.css | 15.38:1 | 4.5:1 | yes | `info.css:278` (.card-text, .menu-card text, .stats dd) |
| `--color-text-muted` | `--color-surface-card` | base.css | 6.31:1 | 4.5:1 | yes | `info.css:260` (.muted, .stats dt, .option-effects) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 4.5:1 | yes | `info.css:317` (.item-link (lore sources)) |
| `--color-ink-primary` | `--color-surface-card-band` | base.css | 11.80:1 | 4.5:1 | yes | `info.css:187` (.card-title on the default (orange) band) |
| `--color-ink-primary` | `--color-surface-panel` | base.css | 4.91:1 | 4.5:1 | yes | `info.css:187` (.character-student title on band) |
| `--color-ink-primary` | `--color-theme-worker-panel` | base.css | 6.02:1 | 4.5:1 | yes | `info.css:187` (.character-worker title on band) |
| `--color-ink-primary` | `--color-theme-pwd-panel` | base.css | 5.13:1 | 4.5:1 | yes | `info.css:187` (.character-pwd title on band) |
| `--color-effect-positive-text` | `--color-effect-positive-bg` | base.css | 7.23:1 | 4.5:1 | yes | `info.css:231` (.option-name.effect-positive tag text) |
| `--color-effect-negative-text` | `--color-effect-negative-bg` | base.css | 7.45:1 | 4.5:1 | yes | `info.css:237` (.option-name.effect-negative tag text) |
| `--color-effect-mixed-text` | `--color-effect-mixed-bg` | base.css | 5.57:1 | 4.5:1 | yes | `info.css:243` (.option-name.effect-mixed tag text) |
| `--color-effect-neutral-text` | `--color-effect-neutral-bg` | base.css | 7.87:1 | 4.5:1 | yes | `info.css:249` (.option-name.effect-neutral tag text) |
| `--color-ink-primary` | `--color-tutorial-bubble over --color-ink-primary` | base.css | 11.62:1 | 4.5:1 | yes | `stage.css:1256` (.tut-text on the bubble over navy) |
| `--color-ink-primary` | `--color-tutorial-bubble over --color-scene-sky-bottom` | base.css | 15.21:1 | 4.5:1 | yes | `stage.css:1256` (.tut-text on the bubble over sky) |
| `--color-text-muted` | `--color-tutorial-bubble over --color-ink-primary` | base.css | 4.76:1 | 4.5:1 | yes | `stage.css:1251` (.tut-count, .tut-hide, .tut-skip on the bubble over navy) |
| `--color-accent-primary` | `--color-tutorial-bubble over --color-ink-primary` | base.css | 7.11:1 | 4.5:1 | yes | `stage.css:1315` (.tut-hint on the bubble over navy) |
| `--color-accent-primary` | `--color-tutorial-bubble over --color-ink-primary` | base.css | 7.11:1 | 3.0:1 | yes | `stage.css:1231` (.tut-bubble border on the bubble over navy) |
| `--color-text-inverse` | `--color-accent-primary` | base.css | 9.42:1 | 4.5:1 | yes | `stage.css:1278` (.tut-next and .tut-tab labels) |
| `--color-tutorial-ring-edge` | `--color-tutorial-ring` | base.css | 9.05:1 | 3.0:1 | yes | `stage.css:1217` (.tut-ring dark inner edge against its orange ring) |
| `--color-tutorial-ring-edge` | `--color-scene-sky-bottom` | base.css | 14.19:1 | 3.0:1 | yes | `stage.css:1217` (.tut-ring dark inner edge against the sky inside it) |
| `--color-tutorial-ring-edge` | `--color-surface-panel` | base.css | 4.91:1 | 3.0:1 | yes | `stage.css:1217` (.tut-ring dark inner edge against the panel inside it) |
| `--color-ink-primary` | `--color-surface-backdrop` | base.css | 9.05:1 | 4.5:1 | yes | `info.css` (.screen-intro, .profile-nickname, .profile-quote (incl. its "Coming soon.") on backdrop) |
| `--color-accent-primary` | `--color-surface-backdrop` | base.css | 5.54:1 | 3.0:1 | yes | `info.css` (Student .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop) |
| `--color-theme-worker-edge` | `--color-surface-backdrop` | base.css | 3.57:1 | 3.0:1 | yes | `info.css` (Worker .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop) |
| `--color-theme-pwd-edge` | `--color-surface-backdrop` | base.css | 3.55:1 | 3.0:1 | yes | `info.css` (PWD .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop) |
| `--color-accent-primary` | `--color-surface-card` | base.css | 9.42:1 | 3.0:1 | yes | `info.css` (Student .hub-portrait frame on card) |
| `--color-theme-worker-edge` | `--color-surface-card` | base.css | 6.06:1 | 3.0:1 | yes | `info.css` (Worker .hub-portrait frame on card) |
| `--color-theme-pwd-edge` | `--color-surface-card` | base.css | 6.03:1 | 3.0:1 | yes | `info.css` (PWD .hub-portrait frame on card) |
| `--color-accent-primary` | `--color-surface-backdrop` | base.css | 5.54:1 | 4.5:1 | yes | `info.css` (.card-link ("See their stats") on backdrop) |
| `--color-text-footnote` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.50:1 | 4.5:1 | yes | `stage.css:307` (.footnote and changelog link on backdrop, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 3.0:1 | yes | `changelog.css:54` (.page-title (h1 >= 24px), on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 4.5:1 | yes | `changelog.css:11` (changelog body, .back-link, .page-intro, .loading-text, on the grid's darkest square) |
| `--color-accent-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.70:1 | 4.5:1 | yes | `changelog.css:42` (.back-link:hover and focus-visible, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 3.0:1 | yes | `changelog.css:75` (.version-card border on backdrop, on the grid's darkest square) |
| `--color-border-error` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 3.01:1 | 3.0:1 | yes | `changelog.css:282` (.error-card border on backdrop, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 4.5:1 | yes | `info.css:11` (info body, .back-link, .page-intro, .screen-back, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 3.0:1 | yes | `info.css:158` (.section-title (display font), on the grid's darkest square) |
| `--color-accent-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.70:1 | 4.5:1 | yes | `info.css:134` (.jump-links and .back-link/.screen-back hover, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 3.0:1 | yes | `info.css:169` (.info-card and .menu-card border on backdrop, on the grid's darkest square) |
| `--color-accent-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.70:1 | 3.0:1 | yes | `info.css:96` (.menu-card:hover border on backdrop, on the grid's darkest square) |
| `--color-ink-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 7.68:1 | 4.5:1 | yes | `info.css` (.screen-intro, .profile-nickname, .profile-quote (incl. its "Coming soon.") on backdrop, on the grid's darkest square) |
| `--color-accent-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.70:1 | 3.0:1 | yes | `info.css` (Student .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop, on the grid's darkest square) |
| `--color-theme-worker-edge` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 3.03:1 | 3.0:1 | yes | `info.css` (Worker .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop, on the grid's darkest square) |
| `--color-theme-pwd-edge` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 3.01:1 | 3.0:1 | yes | `info.css` (PWD .char-portrait frame, .profile-quote rule, .hub-card:hover border on backdrop, on the grid's darkest square) |
| `--color-accent-primary` | `--color-surface-backdrop-grid@--opacity-backdrop-grid-max over --color-surface-backdrop` | base.css | 4.70:1 | 4.5:1 | yes | `info.css` (.card-link ("See their stats") on backdrop, on the grid's darkest square) |
<!-- /generated:contrast -->

## Excluded as decorative

The following `changelog.css` dividers and tinted borders are excluded from the table because WCAG 1.4.11 does not require 3:1 contrast for decorative dividers or borders where background fills and text already identify the component:
- `changelog.css:87, 175` (`#d5d3e0` / `color.border.subtle` dashed `.card-header` and `.unreleased-card[open]` dividers)
- `changelog.css:212, 218, 224, 230` (`#c2e8a6`, `#fedba5`, `#d3cfee`, `#fec1c7` category tag borders; tags carry filled backgrounds)
- `changelog.css:251` (`#dcd7ed` / `color.border.subtle` `.code-inline` border; carries `color.surface.code` fill)
