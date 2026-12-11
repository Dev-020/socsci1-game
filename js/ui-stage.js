// Stage screens: the console frame, scene, bottom panel and the screens inside.
// All game rules live in game.ts. Fixed elements are built once and updated,
// so CSS transitions can run.
import { CHARACTERS, REPO_URL, TOTAL_DISTANCE_KM, TRANSIT, TUTORIAL, VERSION } from "./data.js";
import { Game } from "./game.js";
import { categoryName, conditionEffects, eventEffects, fillWork, seedFromLink, entropySeed } from "./format.js";
import { getCharacterTheme } from "./theme.js";
import { Tutorial } from "./tutorial.js";
import { pickEpilogue, pickLine } from "./chatter.js";
import { pickTitleScene, sceneFile, sceneFor, sceneSteps, SCENE_BLOCKS } from "./scenes.js";
const ENERGY_SEGMENTS = 10;
// If the vehicle's animationend never fires, move on after this long.
const MOVE_TIMEOUT_MS = 2000; // motion.timeout.move
const SWIPE_SETTLE_MS = 120; // motion.delay.swipe-settle
const EVENT_ART = {
    "Traffic Congestion": "event-traffic",
    "Station Queue": "event-queue",
    "Road Obstruction / Flood": "event-flood",
    "Track Fault / Station Power Outage": "event-track-fault",
    "Clear Traffic Flow": "event-clear-traffic",
    "Fare Surcharge": "event-surcharge",
};
const ENDINGS = {
    WIN: { title: "destination reached", text: "you have reached your destination.", css: "win" },
    BURNOUT: { title: "burnout", text: "energy depleted. you are too tired to continue.", css: "lose" },
    STRANDED: { title: "stranded", text: "not enough energy and money to reach the destination.", css: "lose" },
};
// Phones held upright get the swipe row of options.
function portraitPhoneQuery() {
    const bp = getComputedStyle(document.documentElement).getPropertyValue("--breakpoint-stage-portrait").trim();
    return `(orientation: portrait) and (max-width: ${bp})`;
}
// ---------- small helpers ----------
function el(tag, className = "", text) {
    const node = document.createElement(tag);
    if (className)
        node.className = className;
    if (text !== undefined)
        node.textContent = text;
    return node;
}
// Points an image box at a picture. If the file is missing, the box keeps
// showing its label instead.
function setImage(box, src, label) {
    box.classList.remove("loaded");
    box.querySelector("img")?.remove();
    const text = box.querySelector(".imgbox-label");
    if (text)
        text.textContent = label;
    const img = document.createElement("img");
    img.alt = label;
    img.addEventListener("load", () => box.classList.add("loaded"));
    img.addEventListener("error", () => img.remove());
    img.src = src;
    box.append(img);
}
// Points the scene box at a scene (#025). The sprite sheet is an <img> stepped
// sideways by a GPU transform, which costs the page far less than stepping
// background-position. If the file is missing, the box keeps its label.
function setScene(box, scene) {
    if (box.dataset.scene === scene.id)
        return; // already showing; don't restart its loop
    box.dataset.scene = scene.id;
    box.classList.remove("loaded");
    box.querySelector("img")?.remove();
    const text = box.querySelector(".imgbox-label");
    if (text)
        text.textContent = `scene: ${scene.id}`;
    const img = document.createElement("img");
    img.className = "scene-art";
    img.alt = ""; // a backdrop: nothing for a screen reader to announce
    const steps = sceneSteps(scene);
    img.style.setProperty("--scene-width", String(scene.width));
    img.style.setProperty("--scene-steps", String(steps));
    img.style.setProperty("--scene-shift", `${((SCENE_BLOCKS - scene.width) / scene.width) * 100}%`);
    img.style.setProperty("--scene-direction", scene.kind === "clip" && scene.loop === "straight" ? "normal" : "alternate");
    img.style.setProperty("--scene-focus", String(scene.focusY ?? 0.5));
    if (steps > 1)
        img.classList.add("is-moving");
    // A replaced image can still finish loading later: only the one on screen counts.
    img.addEventListener("load", () => {
        if (img.isConnected)
            box.classList.add("loaded");
    });
    img.addEventListener("error", () => {
        if (img.isConnected)
            delete box.dataset.scene; // so showing this scene again retries it
        img.remove();
    });
    img.src = sceneFile(scene);
    box.append(img);
}
// Fetches a scene ahead of time, so switching to it doesn't flash the sky.
function preloadScene(scene) {
    new Image().src = sceneFile(scene);
}
// A box that shows the picture at src, or a labelled placeholder until the
// file exists.
function placeholderImage(src, label) {
    const box = el("div", "imgbox");
    box.append(el("span", "imgbox-label"));
    setImage(box, src, label);
    return box;
}
function slug(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function displayName(character) {
    return character.name === "PWD" ? "PWD student" : character.name.toLowerCase();
}
function characterArt(character) {
    return `assets/characters/character-${slug(character.name)}.png`;
}
// Every starting condition, weather included: assets/conditions/<category>/cond-<category>-<option>.png.
function conditionArt(categoryKey, option) {
    return `assets/conditions/${categoryKey}/cond-${categoryKey}-${option.key}.png`;
}
function transportArt(key) {
    return `assets/transport/transport-${key}.png`;
}
// Fetches every ride's art when the stage opens, so a slow connection doesn't
// leave the vehicle as a text box during the short drive (#030).
function preloadRides() {
    for (const option of Object.values(TRANSIT)) {
        if (option.offered === false)
            continue;
        new Image().src = transportArt(option.key);
    }
}
// "Motion Sickness" -> "MS": a short placeholder label for the small icons.
function initials(name) {
    return name
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .toUpperCase();
}
// A time token such as "0.9s" or "120ms", in milliseconds.
function cssTimeMs(token) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    return value.endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
}
// A plain number token, such as a rate.
function cssNumber(token) {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(token));
}
// A scroll area that overflows can be reached with Tab so the keyboard can
// scroll it; one that fits adds no Tab stop. Checks every visible area in root.
function syncScrollFocus(root) {
    for (const box of root.querySelectorAll(".stage-scroll")) {
        if (box.offsetParent !== null && box.scrollHeight > box.clientHeight)
            box.tabIndex = 0;
        else
            box.removeAttribute("tabindex");
    }
}
// 18, 18.5 and so on, without a trailing .0
function plainNumber(value, decimals = 1) {
    return String(+value.toFixed(decimals));
}
// ---------- the stage ----------
export function startStageUi(app) {
    let screen = "title";
    let game = null;
    let startMoney = 1;
    let chosen = null;
    let lastTurn = null;
    let moveTimer = 0;
    let revealTimer = 0;
    let reelFrame = 0;
    let reels = [];
    let lifeFor = null; // the game the life icons were built for
    let pinnedTip = null; // the life icon whose tooltip was opened by a click or tap
    let offeredAtChoice = []; // the rides on offer when the last ride was picked
    let pinnedBubble = null; // a cut-off bubble kept open by a click or tap
    let tutorial = null; // the guide, while the tutorial run (?tutorial) is on
    let runLog = []; // every turn of this run, for the epilogue (the game doesn't keep it)
    let typingTimer = 0; // the epilogue's typing, while it runs
    const stage = el("div", "stage");
    app.replaceChildren(stage);
    preloadRides();
    // Frame, knobs and scene stay on every screen.
    // Before a run the weather isn't known, so these screens show a title scene, picked once per page load.
    const titleScene = pickTitleScene();
    const sceneBox = el("div", "imgbox");
    sceneBox.append(el("span", "imgbox-label"));
    setScene(sceneBox, titleScene);
    const scene = el("div", "abs scene");
    scene.append(sceneBox);
    const vehicle = el("div", "vehicle");
    const vehicleArt = placeholderImage(transportArt("walk"), "vehicle");
    vehicle.append(vehicleArt);
    scene.append(vehicle);
    stage.append(el("div", "abs frame"), el("div", "abs knob knob-left"), el("div", "abs knob knob-right"), scene);
    const footnote = el("div", "abs footnote");
    // ----- title -----
    const titleLayer = el("div", "layer layer-title");
    const startButton = el("button", "abs menu-btn pixel-text", "start");
    startButton.dataset.start = "";
    // Game information is its own page, so this is a link styled like start.
    const infoButton = el("a", "abs menu-btn info-btn pixel-text", "game info");
    infoButton.href = "info.html";
    // The guided run (#016), right under start; the same size as game info, so start stays the main action.
    const tutorialButton = el("button", "abs menu-btn tutorial-btn pixel-text", "tutorial");
    tutorialButton.dataset.tutorial = "";
    titleLayer.append(el("h1", "abs pixel-text game-title", "biyahe"), el("p", "abs tagline", `travel ${TOTAL_DISTANCE_KM} km without running out of energy or money`), startButton, tutorialButton, infoButton);
    // ----- select -----
    const selectLayer = el("div", "layer layer-select");
    selectLayer.append(el("h2", "abs pixel-text select-heading", "select character!"));
    CHARACTERS.forEach((character, index) => {
        const card = el("button", `abs character-card card-${index}`);
        card.dataset.character = String(index);
        const art = placeholderImage(characterArt(character), `character: ${slug(character.name)}`);
        art.classList.add("card-art");
        card.append(el("span", "card-name", displayName(character)), art, el("span", "card-stat", `money: ${character.money}`), el("span", "card-stat", `energy: ${character.maxEnergy}`));
        selectLayer.append(card);
    });
    // ----- conditions -----
    const conditionsLayer = el("div", "layer layer-conditions");
    const beginButton = el("button", "abs panel-btn begin-btn", "start >>");
    beginButton.dataset.begin = "";
    const conditionRow = el("div", "abs cond-row");
    conditionsLayer.append(el("h2", "abs pixel-text select-heading", "today's conditions!"), beginButton, conditionRow);
    // ----- turn -----
    const turnLayer = el("div", "layer layer-turn");
    const distanceLabel = el("div", "abs distance-label");
    const flagNow = el("div", "abs flag flag-now");
    turnLayer.append(distanceLabel, el("div", "abs distance-track"), el("div", "abs flag flag-end"), flagNow);
    const weatherBox = el("div", "abs weather-box");
    const weatherArt = placeholderImage("assets/conditions/weather/cond-weather-normal.png", "weather");
    weatherBox.append(weatherArt);
    const options = el("div", "abs options");
    const resultMove = el("div", "abs result-box result-move");
    const resultEvent = el("div", "abs result-box result-event");
    // What the commuter says (#010): a thought on the turn screen, a reaction on the result screen.
    const speech = el("div", "abs speech chatter");
    const reaction = el("div", "abs reaction chatter");
    const panel = el("div", "abs panel");
    const portrait = el("div", "abs portrait");
    const portraitArt = placeholderImage("assets/characters/character-student.png", "character");
    portrait.append(portraitArt);
    const playerName = el("h2", "abs player-name");
    const commuterBadge = el("span", "abs commuter-badge");
    const moneyFill = el("div", "money-fill");
    const moneyBar = el("div", "abs money-bar");
    moneyBar.append(moneyFill);
    const moneyValue = el("div", "abs stat-value money-value");
    const energyBar = el("div", "abs energy-bar");
    const energyFills = [];
    for (let i = 0; i < ENERGY_SEGMENTS; i++) {
        const seg = el("div", "energy-seg");
        const fill = el("div");
        seg.append(fill);
        energyBar.append(seg);
        energyFills.push(fill);
    }
    const energyValue = el("div", "abs stat-value energy-value");
    // The third panel row: one icon per starting condition except weather, which has its own box.
    const lifeRow = el("div", "abs life-row");
    const conditionTip = el("div", "abs cond-tip");
    conditionTip.id = "cond-tip";
    conditionTip.setAttribute("role", "tooltip");
    conditionTip.hidden = true;
    const continueButton = el("button", "abs panel-btn continue-btn", "continue >>");
    continueButton.dataset.continue = "";
    const returnButton = el("button", "abs panel-btn return-btn", "<< return");
    returnButton.dataset.return = "";
    turnLayer.append(weatherBox, options, resultMove, resultEvent, panel, reaction, speech, portrait, playerName, commuterBadge, el("div", "abs stat-label money-label", "money"), moneyBar, moneyValue, el("div", "abs stat-label energy-label", "energy"), energyBar, energyValue, el("div", "abs stat-label life-label", "life"), lifeRow, conditionTip, continueButton, returnButton);
    // ----- epilogue (#017): the story of how the run ended, before the results -----
    const epilogueLayer = el("div", "layer layer-epilogue");
    const epilogueBox = el("div", "abs epilogue-box");
    epilogueBox.tabIndex = 0; // Space or Enter on it shows the whole line at once
    const epilogueText = el("p", "epilogue-text");
    const epilogueTyped = el("span", "epilogue-typed");
    const epilogueCursor = el("span", "epilogue-cursor", "▌");
    // Screen readers read the whole line once, not letter by letter.
    epilogueTyped.setAttribute("aria-hidden", "true");
    epilogueCursor.setAttribute("aria-hidden", "true");
    const epilogueFull = el("span", "visually-hidden");
    epilogueText.append(epilogueFull, epilogueTyped, epilogueCursor);
    const epilogueButton = el("button", "panel-btn epilogue-btn", "continue >>");
    epilogueButton.dataset.epilogueContinue = "";
    epilogueBox.append(epilogueText, epilogueButton);
    epilogueLayer.append(el("div", "abs epilogue-scrim"), epilogueBox);
    // ----- ending -----
    const endingLayer = el("div", "layer layer-ending");
    const endingBox = el("div", "abs ending-box");
    const endingTitle = el("h2", "ending-title");
    const endingText = el("p", "ending-text");
    const endingStats = el("div", "ending-stats stage-scroll");
    const againButton = el("button", "ending-btn", "play again");
    againButton.dataset.restart = "";
    // Only the tutorial's ending offers a way back to the title.
    const titleButton = el("button", "ending-btn", "back to title");
    titleButton.dataset.toTitle = "";
    const endingActions = el("div", "ending-actions");
    endingActions.append(againButton, titleButton);
    endingBox.append(endingTitle, endingText, endingStats, endingActions);
    endingLayer.append(el("div", "abs ending-scrim"), endingBox);
    stage.append(titleLayer, selectLayer, conditionsLayer, turnLayer, epilogueLayer, endingLayer, footnote);
    // ----- updating what is on screen -----
    function showBars(current) {
        const { player, distanceLeft } = current;
        moneyFill.style.width = `${Math.max(0, Math.min(1, player.money / startMoney)) * 100}%`;
        moneyValue.textContent = String(player.money);
        const filled = (player.energy / player.maxEnergy) * ENERGY_SEGMENTS;
        energyFills.forEach((fill, i) => {
            fill.style.width = `${Math.max(0, Math.min(1, filled - i)) * 100}%`;
        });
        energyValue.textContent = String(player.energy);
        const traveled = (TOTAL_DISTANCE_KM - distanceLeft) / TOTAL_DISTANCE_KM;
        flagNow.style.left = `calc((266 + ${traveled} * 545) * var(--px))`;
        distanceLabel.textContent = `distance left: ${plainNumber(distanceLeft)} km`;
    }
    // A line of stats: the full words, and a short form for the phone row.
    function statLine(cls, full, short) {
        const line = el("span", `option-line ${cls}`);
        line.append(el("span", "full", full), el("span", "short", short));
        return line;
    }
    function offerButton(offer, index, copy) {
        const { option, km, cost, drain, affordable, usesLeft } = offer;
        const button = el("button", "option");
        button.dataset.offer = String(index);
        button.disabled = !affordable;
        if (copy) {
            // The extra copies are only for looping, so keyboards and readers skip them.
            button.setAttribute("aria-hidden", "true");
            button.tabIndex = -1;
        }
        const pill = el("span", "option-pill", option.key);
        if (usesLeft !== null)
            pill.dataset.uses = `${usesLeft}/${option.maxUses}`;
        const pesos = plainNumber(cost, 2);
        const stats = el("span", "option-stats");
        stats.append(statLine("option-pesos", `- ${pesos} pesos`, `${pesos}p`), statLine("option-energy", `- ${drain} energy`, `${drain}e`), statLine("option-km", `- ${plainNumber(km)} km`, `${plainNumber(km)}km`));
        // inside the stats, so the uses line shares their plate (#025)
        if (usesLeft !== null)
            stats.append(el("span", "option-line option-uses", `${usesLeft}/${option.maxUses} left`));
        button.append(pill, stats);
        return button;
    }
    // ----- the looping swipe row (phones held upright) -----
    // Three identical groups of cards: before, main and after. After a swipe
    // settles in before or after, the row jumps one group's width to the same
    // picture in main, so it can be swiped forever in either direction.
    const portraitQuery = window.matchMedia(portraitPhoneQuery());
    let touching = false;
    let touchMoved = false;
    let touchStart = { x: 0, y: 0 };
    let settling = false;
    let settleTimer = 0;
    function looping() {
        return options.classList.contains("loop") && portraitQuery.matches;
    }
    // Measured each time, because turning the phone changes it.
    function groupWidth() {
        const first = options.querySelector(".opt-before .option");
        const second = options.querySelector(".opt-main .option");
        return first && second ? second.offsetLeft - first.offsetLeft : 0;
    }
    function resetLoop() {
        if (looping())
            options.scrollLeft = groupWidth();
        settling = false;
    }
    function settle() {
        window.clearTimeout(settleTimer);
        if (touching)
            return; // never move the row during a swipe
        if (looping()) {
            const width = groupWidth();
            const x = options.scrollLeft;
            if (width > 0 && x < width - 1)
                options.scrollLeft = x + width;
            else if (width > 0 && x >= 2 * width - 1)
                options.scrollLeft = x - width;
        }
        settling = false;
    }
    function settleSoon() {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(settle, SWIPE_SETTLE_MS);
    }
    options.addEventListener("scroll", () => {
        if (!looping())
            return;
        settling = true;
        settleSoon();
    });
    options.addEventListener("scrollend", settle);
    options.addEventListener("touchstart", (touchEvent) => {
        touching = true;
        touchMoved = false;
        touchStart = { x: touchEvent.touches[0].clientX, y: touchEvent.touches[0].clientY };
    }, { passive: true });
    options.addEventListener("touchmove", (touchEvent) => {
        const t = touchEvent.touches[0];
        if (Math.abs(t.clientX - touchStart.x) > 10 || Math.abs(t.clientY - touchStart.y) > 10)
            touchMoved = true;
    }, { passive: true });
    const touchEnded = () => {
        touching = false;
        if (looping())
            settleSoon();
    };
    options.addEventListener("touchend", touchEnded);
    options.addEventListener("touchcancel", touchEnded);
    // Turning the phone changes every width, so start again from main, and
    // check again which scroll areas overflow.
    portraitQuery.addEventListener("change", () => {
        window.requestAnimationFrame(() => {
            resetLoop();
            for (const card of conditionRow.querySelectorAll(".cond-card.stopped"))
                syncScrollFocus(card);
            syncScrollFocus(endingBox);
        });
    });
    function fillOptions(current) {
        const count = current.offers.length;
        const loop = count >= 3; // with 1 or 2 cards both fit, so no scrolling
        options.classList.toggle("loop", loop);
        const names = loop ? ["before", "main", "after"] : ["main"];
        options.replaceChildren(...names.map((name) => {
            const group = el("div", `opt-group opt-${name}`);
            group.append(...current.offers.map((offer, i) => offerButton(offer, i, name !== "main")));
            return group;
        }));
        options.scrollLeft = 0;
        resetLoop();
    }
    // ----- the conditions screen and its reveal -----
    // Each card's icon window holds a strip of its category's icons. The cards
    // hold still, then all start rolling together, then stop one by one from the
    // left, each landing on its rolled option. The game has already picked the
    // conditions; the spin is only for show.
    function conditionCard(picked, character) {
        const { category, option } = picked;
        const card = el("div", "cond-card");
        // The options, then the first one again, so the strip can wrap around without a jump.
        const faces = [...category.options, category.options[0]];
        const strip = el("div", "cond-strip");
        strip.style.setProperty("--reel-faces", String(faces.length));
        for (const face of faces) {
            const art = placeholderImage(conditionArt(category.key, face), face.name.toLowerCase());
            art.classList.add("cond-face");
            strip.append(art);
        }
        const reel = el("div", "cond-reel");
        reel.append(strip);
        // The text scrolls inside the card when it is too long to fit.
        const body = el("div", "cond-body stage-scroll");
        body.append(el("span", "cond-name", option.name.toLowerCase()), el("p", "cond-desc", fillWork(option.description, character)), el("p", "cond-effects", conditionEffects(option)));
        card.append(el("span", "cond-category", categoryName(category, character).toLowerCase()), reel, body);
        return card;
    }
    // Moves a strip so `position` icons have rolled past (wrapping around).
    function placeStrip(reel, position) {
        const shown = ((position % reel.faces) + reel.faces) % reel.faces;
        reel.strip.style.transform = `translateY(${(-shown / (reel.faces + 1)) * 100}%)`;
    }
    function stopReel(reel) {
        if (reel.card.classList.contains("stopped"))
            return;
        placeStrip(reel, reel.target);
        reel.card.classList.add("stopped");
        syncScrollFocus(reel.card); // a long text scrolls, so let the keyboard reach it
        if (reels.every((r) => r.card.classList.contains("stopped"))) {
            window.clearTimeout(revealTimer);
            window.cancelAnimationFrame(reelFrame);
            conditionsLayer.classList.add("revealed");
        }
    }
    function revealAll() {
        reels.forEach(stopReel);
    }
    function showConditions(current) {
        window.clearTimeout(revealTimer);
        window.cancelAnimationFrame(reelFrame);
        conditionsLayer.classList.remove("revealed");
        const cards = current.conditions.map((picked) => conditionCard(picked, current.player));
        conditionRow.replaceChildren(...cards);
        conditionRow.scrollLeft = 0;
        footnote.textContent = `seed: ${current.seed}`;
        const hold = cssTimeMs("--motion-delay-reel-hold");
        const spinUp = cssTimeMs("--motion-duration-reel-spin-up");
        const spin = Math.max(spinUp, cssTimeMs("--motion-duration-reel-spin"));
        const slowDown = cssTimeMs("--motion-duration-reel-stop");
        const stagger = cssTimeMs("--motion-delay-reel-stagger");
        const rate = cssNumber("--motion-rate-reel") / 1000; // icons per ms
        reels = current.conditions.map(({ category, option }, i) => {
            const faces = category.options.length;
            const target = category.options.findIndex((o) => o.key === option.key);
            const stopAt = spin + i * stagger;
            // Distance rolled at speed v: v × (spin-up / 2 + cruising + slow-down / 2).
            // Round it up to land on the target, then set the speed to match.
            const time = stopAt - spinUp / 2 + slowDown / 2;
            const nominal = rate * time;
            const distance = target + faces * Math.ceil((nominal - target) / faces);
            const reel = { card: cards[i], strip: cards[i].querySelector(".cond-strip"), faces, target, stopAt, speed: distance / time };
            placeStrip(reel, 0);
            return reel;
        });
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            revealAll();
            return;
        }
        // Icons rolled after t ms of rolling: speeds up evenly, cruises, then slows evenly to a stop.
        const rolled = (reel, t) => {
            const v = reel.speed;
            if (t <= 0)
                return 0;
            if (t < spinUp)
                return (v * t * t) / (2 * spinUp);
            if (t < reel.stopAt)
                return v * (spinUp / 2 + t - spinUp);
            const u = Math.min(t - reel.stopAt, slowDown);
            return v * (spinUp / 2 + reel.stopAt - spinUp + u - (u * u) / (2 * slowDown));
        };
        const started = performance.now() + hold;
        const frame = (now) => {
            const t = now - started;
            for (const reel of reels) {
                if (reel.card.classList.contains("stopped"))
                    continue;
                if (t >= reel.stopAt + slowDown)
                    stopReel(reel);
                else
                    placeStrip(reel, rolled(reel, t));
            }
            if (!conditionsLayer.classList.contains("revealed"))
                reelFrame = window.requestAnimationFrame(frame);
        };
        reelFrame = window.requestAnimationFrame(frame);
        // If frames stop coming (a hidden tab, say), show everything anyway.
        const total = hold + spin + stagger * (reels.length - 1) + slowDown;
        revealTimer = window.setTimeout(revealAll, total + 500);
    }
    // ----- the life row and its tooltip -----
    function fillLife(current) {
        lifeFor = current;
        hideTip();
        lifeRow.replaceChildren(...current.conditions.slice(1).map((picked, i) => {
            const button = el("button", "life-icon");
            button.dataset.life = String(i + 1);
            button.setAttribute("aria-label", `${categoryName(picked.category, current.player)}: ${picked.option.name}`);
            button.setAttribute("aria-describedby", "cond-tip");
            button.append(placeholderImage(conditionArt(picked.category.key, picked.option), initials(picked.option.name)));
            return button;
        }));
    }
    function showTip(button) {
        if (!game || (screen !== "turn" && screen !== "result"))
            return;
        const { category, option } = game.conditions[Number(button.dataset.life)];
        conditionTip.replaceChildren(el("h3", "cond-tip-title", `${categoryName(category, game.player).toLowerCase()}: ${option.name.toLowerCase()}`), el("p", "cond-tip-desc", fillWork(option.description, game.player)), el("p", "cond-tip-effects", conditionEffects(option)));
        conditionTip.hidden = false;
    }
    function hideTip() {
        pinnedTip = null;
        conditionTip.hidden = true;
    }
    const lifeIconOf = (target) => target instanceof Element ? target.closest(".life-icon") : null;
    lifeRow.addEventListener("pointerover", (pointerEvent) => {
        const icon = lifeIconOf(pointerEvent.target);
        if (icon && !pinnedTip)
            showTip(icon);
    });
    lifeRow.addEventListener("pointerout", (pointerEvent) => {
        if (!pinnedTip && !lifeIconOf(pointerEvent.relatedTarget))
            conditionTip.hidden = true;
    });
    lifeRow.addEventListener("focusin", (focusEvent) => {
        const icon = lifeIconOf(focusEvent.target);
        if (!icon)
            return;
        // Tabbing to another icon moves a pinned tooltip with the focus.
        if (pinnedTip && pinnedTip !== icon)
            pinnedTip = null;
        showTip(icon);
    });
    lifeRow.addEventListener("focusout", () => {
        if (!pinnedTip)
            conditionTip.hidden = true;
    });
    // A click or tap keeps the tooltip open; a second one on the same icon closes it.
    lifeRow.addEventListener("click", (clickEvent) => {
        const icon = lifeIconOf(clickEvent.target);
        if (!icon || (screen !== "turn" && screen !== "result"))
            return;
        if (pinnedTip === icon) {
            hideTip();
        }
        else {
            pinnedTip = icon;
            showTip(icon);
        }
    });
    document.addEventListener("keydown", (keyEvent) => {
        if (keyEvent.key === "Escape")
            hideTip();
    });
    // A click or tap anywhere else, on or off the stage, closes a pinned tooltip.
    document.addEventListener("click", (clickEvent) => {
        if (pinnedTip && !lifeIconOf(clickEvent.target))
            hideTip();
    });
    // ----- what the commuter says (#010) -----
    function chatterContext(current, turn, offered, chosenKey, eventName) {
        const { player } = current;
        return {
            character: player.name,
            seed: current.seed,
            turn,
            conditions: current.conditions.map((picked) => picked.option.key),
            offered,
            energy: player.energy,
            maxEnergy: player.maxEnergy,
            money: player.money,
            startMoney,
            chosen: chosenKey,
            event: eventName,
        };
    }
    // Puts a line in a bubble. A line too long for two rows is cut, and the bubble
    // opens to show all of it on hover, focus or tap (like the condition tooltips).
    function fillBubble(bubble, line) {
        collapseBubble(bubble);
        const text = el("span", "chatter-text", line.text);
        bubble.replaceChildren(text);
        if (line.source) {
            const link = el("a", "chatter-source", "learn more...");
            link.href = line.source;
            link.target = "_blank";
            link.rel = "noopener";
            link.setAttribute("aria-label", "learn more (opens in a new tab)");
            bubble.append(link);
        }
        bubble.classList.toggle("has-source", Boolean(line.source));
        bubble.classList.remove("is-small", "is-clamped");
        bubble.removeAttribute("tabindex");
        bubble.removeAttribute("aria-expanded");
        // Measured once the screen shows it.
        requestAnimationFrame(() => {
            const overflows = () => text.scrollHeight > text.clientHeight + 1;
            if (!overflows())
                return;
            bubble.classList.add("is-small");
            if (!overflows())
                return;
            bubble.classList.add("is-clamped");
            bubble.tabIndex = 0;
            bubble.setAttribute("aria-expanded", "false");
            // The pointer may already rest on it (continue >> sits where the thought bubble shows).
            if (bubble.matches(":hover"))
                expandBubble(bubble);
        });
    }
    function expandBubble(bubble) {
        if (!bubble.classList.contains("is-clamped"))
            return;
        bubble.classList.add("is-expanded");
        bubble.setAttribute("aria-expanded", "true");
    }
    function collapseBubble(bubble) {
        if (pinnedBubble === bubble)
            pinnedBubble = null;
        bubble.classList.remove("is-expanded");
        if (bubble.classList.contains("is-clamped"))
            bubble.setAttribute("aria-expanded", "false");
    }
    for (const bubble of [speech, reaction]) {
        bubble.addEventListener("pointerenter", () => expandBubble(bubble));
        bubble.addEventListener("pointerleave", () => {
            if (pinnedBubble !== bubble)
                collapseBubble(bubble);
        });
        bubble.addEventListener("focusin", () => expandBubble(bubble));
        bubble.addEventListener("focusout", (focusEvent) => {
            if (pinnedBubble !== bubble && !bubble.contains(focusEvent.relatedTarget))
                collapseBubble(bubble);
        });
        // A click or tap keeps it open; a second one closes it. The learn more link just opens.
        bubble.addEventListener("click", (clickEvent) => {
            if (clickEvent.target.closest(".chatter-source"))
                return;
            if (!bubble.classList.contains("is-clamped"))
                return;
            if (pinnedBubble === bubble) {
                collapseBubble(bubble);
            }
            else {
                pinnedBubble = bubble;
                expandBubble(bubble);
            }
        });
        bubble.addEventListener("keydown", (keyEvent) => {
            if ((keyEvent.key === "Enter" || keyEvent.key === " ") && keyEvent.target === bubble) {
                keyEvent.preventDefault();
                bubble.click();
            }
        });
    }
    document.addEventListener("keydown", (keyEvent) => {
        if (keyEvent.key !== "Escape")
            return;
        collapseBubble(speech);
        collapseBubble(reaction);
    });
    // A click or tap anywhere else closes a bubble kept open.
    document.addEventListener("click", (clickEvent) => {
        if (pinnedBubble && !pinnedBubble.contains(clickEvent.target))
            collapseBubble(pinnedBubble);
    });
    function showTurn(current) {
        const weather = slug(current.weather.name);
        // A new place each turn from the weather's pool (#025); the next one loads in the background.
        setScene(sceneBox, sceneFor(current.seed, current.weather.key, current.turn));
        preloadScene(sceneFor(current.seed, current.weather.key, current.turn + 1));
        setImage(weatherArt, conditionArt("weather", current.weather), `weather: ${weather}`);
        setImage(portraitArt, characterArt(current.player), `character: ${slug(current.player.name)}`);
        playerName.textContent = displayName(current.player);
        footnote.textContent = `seed: ${current.seed}`;
        if (lifeFor !== current)
            fillLife(current);
        showBars(current);
        fillOptions(current);
        const offered = current.offers.map((offer) => offer.option.key);
        fillBubble(speech, pickLine("thought", chatterContext(current, current.turn, offered)));
    }
    // ----- moving, result, ending -----
    function line(text) {
        return el("p", "result-line", text);
    }
    function showMoving() {
        if (!chosen)
            return;
        setImage(vehicleArt, transportArt(chosen.option.key), chosen.option.key);
        window.clearTimeout(moveTimer);
        moveTimer = window.setTimeout(finishMove, MOVE_TIMEOUT_MS);
    }
    function finishMove() {
        window.clearTimeout(moveTimer);
        if (screen !== "moving")
            return;
        screen = "result";
        render();
    }
    function showResult(current) {
        showBars(current);
        returnButton.hidden = !current.canUndo || (tutorial?.hidesReturn(current) ?? false);
        resultMove.replaceChildren();
        resultEvent.replaceChildren();
        resultEvent.hidden = true;
        resultMove.classList.remove("with-event");
        reaction.hidden = true;
        if (!lastTurn || !chosen)
            return;
        const { km, cost, drain, event } = lastTurn;
        resultMove.append(el("h3", "result-title", chosen.option.key), line(`moved ${plainNumber(km)} km`), line(`paid ${plainNumber(cost, 2)} pesos`), line(`used ${drain} energy`));
        if (event) {
            resultMove.classList.add("with-event");
            resultEvent.hidden = false;
            const art = placeholderImage(`assets/events/${EVENT_ART[event.name] ?? "event"}.png`, EVENT_ART[event.name] ?? "event");
            art.classList.add("event-art");
            const text = el("div", "event-text");
            text.append(el("h3", "result-title", event.name), el("p", "event-desc", event.description), el("p", "event-effects", eventEffects(event)));
            resultEvent.append(art, text);
        }
        // The turn just played is one behind the game's turn count.
        const context = chatterContext(current, current.turn - 1, offeredAtChoice, chosen.option.key, event?.name);
        reaction.hidden = false;
        fillBubble(reaction, pickLine("reaction", context));
    }
    function showEnding(current) {
        const { player, seed, distanceLeft, turn, outcome } = current;
        if (!outcome)
            return;
        const ending = ENDINGS[outcome];
        endingBox.dataset.result = ending.css;
        endingTitle.textContent = ending.title;
        endingText.textContent = ending.text;
        const rows = [
            `money left: ${player.money}`,
            `energy left: ${player.energy}/${player.maxEnergy}`,
        ];
        if (outcome !== "WIN")
            rows.push(`distance left: ${plainNumber(distanceLeft)} km`);
        rows.push(`turns: ${turn - 1}`, `seed: ${seed}`);
        rows.push(`conditions: ${current.conditions.map((picked) => picked.option.name.toLowerCase()).join(", ")}`);
        endingStats.replaceChildren(...rows.map(line));
        endingStats.scrollTop = 0;
        againButton.textContent = tutorial ? "start new game" : "play again";
        titleButton.hidden = !tutorial;
        syncScrollFocus(endingBox);
        footnote.textContent = `seed: ${seed}`;
    }
    // ----- the epilogue's typing -----
    function stopTyping() {
        window.clearInterval(typingTimer);
        typingTimer = 0;
    }
    // Shows the whole line at once (a click, Space or Enter while it types).
    function finishTyping() {
        stopTyping();
        epilogueTyped.textContent = epilogueFull.textContent;
        epilogueBox.classList.remove("is-typing");
    }
    function showEpilogue(current) {
        const { player, outcome } = current;
        if (!outcome)
            return;
        epilogueBox.dataset.result = ENDINGS[outcome].css;
        const text = pickEpilogue({
            character: player.name,
            seed: current.seed,
            outcome,
            conditions: current.conditions.map((picked) => picked.option.key),
            energy: player.energy,
            maxEnergy: player.maxEnergy,
            money: player.money,
            startMoney,
            distanceLeft: current.distanceLeft,
            totalDistance: TOTAL_DISTANCE_KM,
            log: runLog,
        });
        epilogueFull.textContent = text;
        epilogueTyped.textContent = "";
        stopTyping();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            finishTyping();
        }
        else {
            epilogueBox.classList.add("is-typing");
            const step = cssTimeMs("--motion-duration-epilogue-char");
            let shown = 0;
            typingTimer = window.setInterval(() => {
                shown += 1;
                epilogueTyped.textContent = text.slice(0, shown);
                if (shown >= text.length)
                    finishTyping();
            }, step);
        }
        footnote.textContent = `seed: ${current.seed}`;
        // Focus waits for the layer to show; the box takes Space and Enter.
        requestAnimationFrame(() => epilogueBox.focus({ preventScroll: true }));
    }
    epilogueBox.addEventListener("keydown", (keyEvent) => {
        if ((keyEvent.key === "Enter" || keyEvent.key === " ") && keyEvent.target === epilogueBox) {
            keyEvent.preventDefault();
            finishTyping();
        }
    });
    function render() {
        stage.dataset.screen = screen;
        if (screen === "title" || screen === "select" || screen === "conditions")
            setScene(sceneBox, titleScene);
        if (screen !== "epilogue")
            stopTyping();
        if (screen !== "turn" && screen !== "result")
            hideTip();
        collapseBubble(speech);
        collapseBubble(reaction);
        // Nothing behind the epilogue or the ending box can be reached, and the life icons rest while the vehicle moves.
        turnLayer.inert = screen === "epilogue" || screen === "ending";
        lifeRow.inert = screen === "moving";
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        const syncThemeColor = () => {
            if (!metaTheme)
                return;
            metaTheme.content = getComputedStyle(document.body).getPropertyValue("--color-surface-backdrop").trim();
        };
        if (screen === "title") {
            delete stage.dataset.character;
            delete stage.dataset.energyStyle;
            delete stage.dataset.moneyStyle;
            delete stage.dataset.hasBadge;
            delete document.body.dataset.character;
            syncThemeColor();
            const changelogLink = el("a", "", `v${VERSION} · changelog`);
            changelogLink.href = "changelog.html";
            const repoLink = el("a", "", "source code");
            repoLink.href = REPO_URL;
            repoLink.target = "_blank";
            repoLink.rel = "noopener";
            footnote.replaceChildren(changelogLink, " · ", repoLink);
        }
        else if (screen === "select") {
            delete stage.dataset.character;
            delete stage.dataset.energyStyle;
            delete stage.dataset.moneyStyle;
            delete stage.dataset.hasBadge;
            delete document.body.dataset.character;
            syncThemeColor();
            footnote.textContent = "";
        }
        else if (game) {
            const charSlug = slug(game.player.name);
            const theme = getCharacterTheme(charSlug);
            stage.dataset.character = charSlug;
            document.body.dataset.character = charSlug;
            stage.dataset.energyStyle = theme.energyBarStyle;
            stage.dataset.moneyStyle = theme.moneyDisplayStyle;
            if (theme.badgeLabel) {
                commuterBadge.textContent = theme.badgeLabel;
                stage.dataset.hasBadge = "true";
            }
            else {
                commuterBadge.textContent = "";
                delete stage.dataset.hasBadge;
            }
            syncThemeColor();
            if (screen === "conditions")
                showConditions(game);
            else if (screen === "turn")
                showTurn(game);
            else if (screen === "moving")
                showMoving();
            else if (screen === "result")
                showResult(game);
            else if (screen === "epilogue")
                showEpilogue(game);
            else
                showEnding(game);
        }
        tutorial?.update({ screen, game, lastTurn });
    }
    // ----- the tutorial run -----
    // The link says ?tutorial while it's on, so a reload starts it again.
    function startTutorial() {
        tutorial?.destroy();
        tutorial = new Tutorial(stage, () => {
            endTutorial();
            game = null;
            runLog = [];
            lastTurn = null;
            chosen = null;
            screen = "title";
            render();
        });
        // Other parameters (a ?seed, say) stay for the normal run afterwards.
        const params = new URLSearchParams(location.search);
        params.set("tutorial", "");
        history.replaceState(null, "", `${location.pathname}?${params.toString().replace(/tutorial=(&|$)/, "tutorial$1")}${location.hash}`);
    }
    function endTutorial() {
        if (!tutorial)
            return;
        tutorial.destroy();
        tutorial = null;
        const params = new URLSearchParams(location.search);
        params.delete("tutorial");
        const query = params.toString();
        history.replaceState(null, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
    }
    // ----- clicks -----
    stage.addEventListener("click", (clickEvent) => {
        // A click while the conditions spin skips to the end.
        if (screen === "conditions" && !conditionsLayer.classList.contains("revealed")) {
            revealAll();
            return;
        }
        // A click while the epilogue types shows the whole line; continue >> still goes on.
        if (screen === "epilogue" && typingTimer && !clickEvent.target.closest(".epilogue-btn")) {
            finishTyping();
            return;
        }
        const button = clickEvent.target.closest("button");
        if (!button || screen === "moving")
            return; // no clicks while the vehicle moves
        const { start, character, begin, offer, restart } = button.dataset;
        if (start !== undefined) {
            screen = "select";
        }
        else if (button.dataset.tutorial !== undefined) {
            startTutorial();
            screen = "select";
        }
        else if (character !== undefined) {
            // The tutorial plays its scripted run with its own character, whichever card was pressed.
            const picked = tutorial
                ? CHARACTERS.find((candidate) => candidate.name === TUTORIAL.character) ?? CHARACTERS[0]
                : CHARACTERS[Number(character)];
            game = tutorial
                ? new Game(picked, TUTORIAL.seed, TUTORIAL)
                : new Game(picked, seedFromLink() ?? entropySeed(performance.now()));
            startMoney = game.player.money; // after the starting conditions
            runLog = [];
            lastTurn = null;
            chosen = null;
            screen = "conditions";
        }
        else if (begin !== undefined && game && screen === "conditions") {
            screen = "turn";
        }
        else if (offer !== undefined && game && screen === "turn") {
            // A swipe, or a row still settling, is not a choice.
            if (looping() && (touchMoved || settling))
                return;
            const picked = game.offers[Number(offer)];
            const offeredNow = game.offers.map((shown) => shown.option.key);
            const report = game.choose(picked);
            if (!report)
                return;
            chosen = picked;
            lastTurn = report;
            offeredAtChoice = offeredNow;
            runLog.push({ ride: picked.option.key, event: report.event?.name });
            screen = "moving";
        }
        else if (button.dataset.continue !== undefined && game && screen === "result") {
            // The tutorial skips the epilogue: it teaches the basics and leaves the story for real runs.
            screen = !game.outcome ? "turn" : tutorial ? "ending" : "epilogue";
        }
        else if (button.dataset.epilogueContinue !== undefined && game && screen === "epilogue") {
            screen = "ending";
        }
        else if (button.dataset.return !== undefined && game && screen === "result") {
            if (!game.undo())
                return;
            runLog.pop();
            lastTurn = null;
            chosen = null;
            screen = "turn";
        }
        else if (restart !== undefined || button.dataset.toTitle !== undefined) {
            // Leaving the tutorial's ending starts a normal run, or goes back to the title.
            endTutorial();
            game = null;
            runLog = [];
            lastTurn = null;
            chosen = null;
            screen = restart !== undefined ? "select" : "title";
        }
        else {
            return;
        }
        render();
    });
    // The vehicle finishing its drive ends the move.
    vehicle.addEventListener("animationend", (animationEvent) => {
        if (animationEvent.animationName === "drive")
            finishMove();
    });
    // index.html?tutorial opens straight into the tutorial run.
    if (new URLSearchParams(location.search).has("tutorial")) {
        startTutorial();
        screen = "select";
    }
    render();
}
