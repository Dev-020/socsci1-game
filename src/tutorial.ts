// The guided tutorial (#016): a guide bubble and highlight rings over the
// real stage screens. Display only. The scripted run itself is TUTORIAL in
// data.ts, which Game plays; ui-stage.ts tells the guide which screen is
// showing after every render, and the guide decides which clicks get through.

import { CHARACTERS, TOTAL_DISTANCE_KM, TUTORIAL } from "./data.js";
import type { ConditionOption } from "./data.js";
import type { Game, TurnReport } from "./game.js";
import { eventEffects, peso } from "./format.js";
import type { Screen } from "./ui-stage.js";

// What the guide needs to know about the game after a render.
export interface TutorialView {
  screen: Screen;
  game: Game | null;
  lastTurn: TurnReport | null;
}

// One highlight: an element, or a list of elements that sit close together
// and belong together, which get one ring around them all.
type Target = Element | null | (Element | null)[];

// "next" steps explain and wait for the Next button, with the rest of the
// screen dimmed. "do" steps wait for the player to press the highlighted
// thing, with nothing dimmed so the whole screen can be read first.
interface Step {
  screen: Screen;
  kind: "next" | "do";
  targets: (stage: HTMLElement, view: TutorialView) => Target[];
  text: (view: TutorialView) => string;
  allow?: string[]; // what a click may land on during the step (a "do" step's targets by default)
  hint?: string; // a "do" step's instruction, shown where Next would be
  fade?: string; // things shown faded and locked during the step
  avoid?: string[]; // things the bubble must not cover, besides the targets
  ready?: (stage: HTMLElement) => boolean; // wait for this before showing the step
  freeBefore?: boolean; // clicks are free while waiting for this step...
  blockBefore?: string[]; // ...except on these
  last?: boolean; // no skip button: the screen's own buttons end the tutorial
}

const SHOW_DELAY_MS = 350; // lets a screen fade or pop in before the guide measures it
const POLL_MS = 100;
const MARGIN_PX = 8; // the bubble keeps this far from the window's edges
const GAP_PX = 10; // between a target, its ring and the bubble

const STUDENT = CHARACTERS.findIndex((character) => character.name === TUTORIAL.character);

function plain(value: number): string {
  return String(+value.toFixed(1));
}

function condition(view: TutorialView, key: string): ConditionOption | null {
  return view.game?.conditions.find((picked) => picked.option.key === key)?.option ?? null;
}

// The card of a rolled condition on the conditions screen.
function conditionCard(stage: HTMLElement, view: TutorialView, key: string): Element | null {
  const index = view.game?.conditions.findIndex((picked) => picked.option.key === key) ?? -1;
  return index < 0 ? null : stage.querySelector(`.cond-row .cond-card:nth-child(${index + 1})`);
}

// A ride's card in the visible group of the ride row.
function rideCard(stage: HTMLElement, view: TutorialView, key: string): Element | null {
  const index = view.game?.offers.findIndex((offer) => offer.option.key === key) ?? -1;
  return index < 0 ? null : stage.querySelector(`.opt-main .option[data-offer="${index}"]`);
}

// A target scrolled out of its row (the conditions or the phone's ride row)
// is scrolled into it. Only the row moves, never the page.
function revealInRow(target: Element): void {
  const row = target.parentElement?.closest(".cond-row, .options") as HTMLElement | null;
  if (!row || row.scrollWidth <= row.clientWidth) return;
  const t = target.getBoundingClientRect();
  const r = row.getBoundingClientRect();
  if (t.left < r.left) row.scrollLeft -= r.left - t.left;
  else if (t.right > r.right) row.scrollLeft += t.right - r.right;
}

// The distance and meters stay in sight while the player picks a ride.
const METERS = [".distance-label", ".money-bar", ".money-value", ".energy-bar", ".energy-value"];

// One ring per selector.
const all = (...selectors: string[]) => (stage: HTMLElement): Target[] =>
  selectors.map((selector) => stage.querySelector(selector));

// One ring around all of them.
const one = (...selectors: string[]) => (stage: HTMLElement): Target[] => [
  selectors.map((selector) => stage.querySelector(selector)),
];

const STEPS: Step[] = [
  {
    screen: "select",
    kind: "do",
    targets: all(`[data-character="${STUDENT}"]`),
    fade: `.character-card:not([data-character="${STUDENT}"])`,
    hint: "pick the student",
    text: () =>
      "Each run starts with a character. Each character has their own money and energy. For now, go with the student character.",
  },
  {
    screen: "conditions",
    kind: "next",
    targets: all(".cond-row"),
    ready: (stage) => stage.querySelector(".layer-conditions.revealed") !== null,
    freeBefore: true, // a click skips the spin
    blockBefore: ["[data-begin]"], // but start >> waits until the guide has explained the rolls
    text: () =>
      "Runs always start with rolling for your traits/conditions. They can change your money, your energy, or how tiring each ride is, for the whole run.",
  },
  {
    screen: "conditions",
    kind: "next",
    targets: (stage, view) => [conditionCard(stage, view, "sunny")],
    text: (view) => `Sunny: rides use more energy (${Math.abs(condition(view, "sunny")?.drainPercent ?? 0)}%).`,
  },
  {
    screen: "conditions",
    kind: "next",
    targets: (stage, view) => [conditionCard(stage, view, "happy")],
    text: (view) => {
      const happy = condition(view, "happy");
      return `Happy family: more starting (+${happy?.maxEnergy ?? 0}) energy, and rides use less energy (${Math.abs(
        happy?.drainPercent ?? 0,
      )}%). Conditions can be positive or negative.`;
    },
  },
  {
    screen: "conditions",
    kind: "do",
    targets: all("[data-begin]"),
    avoid: [".cond-row"],
    hint: "press start >>",
    text: () => "Read your conditions, then press start >> when you're ready.",
  },
  {
    screen: "turn",
    kind: "next",
    targets: one(".distance-label", ".distance-track", ".flag-end", ".flag-now"),
    text: () => `Your goal: travel ${TOTAL_DISTANCE_KM} km. The track shows how far you've come and how far is left.`,
  },
  {
    screen: "turn",
    kind: "next",
    targets: one(".money-label", ".money-bar", ".money-value"),
    text: (view) => `Your money: ${peso(view.game?.player.money ?? 0)}. Every ride costs a fare.`,
  },
  {
    screen: "turn",
    kind: "next",
    targets: one(".energy-label", ".energy-bar", ".energy-value"),
    text: (view) => `Your energy: ${view.game?.player.energy ?? 0}. Every ride costs you energy.`,
  },
  {
    screen: "turn",
    kind: "next",
    targets: (stage) => [
      [".distance-label", ".distance-track", ".flag-end", ".flag-now"].map((selector) => stage.querySelector(selector)),
      [".money-label", ".money-bar", ".money-value", ".energy-label", ".energy-bar", ".energy-value"].map((selector) =>
        stage.querySelector(selector),
      ),
    ],
    text: () =>
      `Reach ${TOTAL_DISTANCE_KM} km before you run out of either. Run out of energy and you burn out; run too low on money and energy to go on and you're stranded.`,
  },
  {
    screen: "turn",
    kind: "next",
    targets: all(".life-row"),
    allow: [".life-icon"], // so a tap can open an icon's tooltip
    text: () => "Your conditions stay here all run. Hover or tap an icon to see what it does.",
  },
  {
    screen: "turn",
    kind: "next",
    targets: all(".options"),
    text: () => "Each turn you're offered different rides. Each shows how far it takes you, its fare and the energy it costs.",
  },
  {
    screen: "turn",
    kind: "next",
    targets: (stage, view) => {
      const limited = view.game?.offers.find((offer) => offer.usesLeft !== null);
      const card = limited ? rideCard(stage, view, limited.option.key) : null;
      // The "x/y left" line on wide screens; on a phone the count sits in the ride's name.
      const line = card?.querySelector(".option-uses") as HTMLElement | null;
      return [line && line.getClientRects().length > 0 ? line : card?.querySelector(".option-pill") ?? null];
    },
    text: () => "Some rides can only be taken a few times per run. This shows how many uses are left.",
  },
  {
    screen: "turn",
    kind: "do",
    targets: all(".options"),
    avoid: METERS,
    hint: "pick a ride",
    text: () => "Pick any ride you think is best to set off.",
  },
  {
    screen: "result",
    kind: "next",
    targets: all(".result-move"),
    text: ({ lastTurn }) =>
      lastTurn
        ? `You moved ${plain(lastTurn.km)} km, paid ${peso(lastTurn.cost)} and used ${lastTurn.drain} energy.`
        : "Here is what the ride cost you.",
  },
  {
    screen: "result",
    kind: "do",
    targets: (stage) => [
      [".money-label", ".money-bar", ".money-value", ".energy-label", ".energy-bar", ".energy-value"].map((selector) =>
        stage.querySelector(selector),
      ),
      stage.querySelector(".continue-btn"),
    ],
    allow: [".continue-btn"],
    avoid: [".result-move"], // the numbers the step talks about
    hint: "press continue >>",
    text: () => "Your money and energy went down by that much.",
  },
  {
    screen: "turn",
    kind: "do",
    targets: (stage, view) => [rideCard(stage, view, "train")],
    allow: [".options"],
    avoid: [...METERS, ".options"],
    hint: "pick a ride",
    text: (view) => {
      const train = view.game?.offers.find((offer) => offer.option.key === "train");
      if (!train) return "Pick the ride that takes you furthest for the least money and energy.";
      return `The Train takes you ${plain(train.km)} km for ${peso(train.cost)} and ${train.drain} energy: the most cost-efficient ride here, giving the most distance for the money and energy it costs. Picking rides like that is how you make it to ${TOTAL_DISTANCE_KM} km.`;
    },
  },
  {
    screen: "result",
    kind: "next",
    targets: all(".result-event"),
    text: ({ lastTurn }) =>
      lastTurn?.event
        ? `Sometimes something happens on the way. ${lastTurn.event.name}: ${eventEffects(lastTurn.event)}.`
        : "Sometimes something happens on the way.",
  },
  {
    screen: "result",
    kind: "do",
    targets: all(".return-btn"),
    hint: "press << return",
    text: () => "Picked by accident, or regret it? Return takes back your last ride, but only one turn.",
  },
  {
    screen: "turn",
    kind: "do",
    targets: all(".options"),
    avoid: METERS,
    hint: "pick a ride",
    text: () => "You're back before that ride. Pick again; from here, you're on your own.",
  },
  {
    screen: "ending",
    kind: "do",
    targets: all(".ending-box"),
    allow: [".ending-btn"],
    freeBefore: true, // turn 3 onward is free play
    last: true,
    text: () => "The end, now go play a real run.",
  },
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const overlaps = (a: Box, b: Box): boolean => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

export class Tutorial {
  private index = 0;
  private shown = false; // the current step's bubble is up
  private collapsed = false;
  private timer = 0;
  private view: TutorialView = { screen: "title", game: null, lastTurn: null };
  private targets: Element[] = []; // every highlighted element
  private groups: Element[][] = []; // the elements inside each ring
  private avoid: Element[] = [];
  private faded: Element[] = [];
  private rings: HTMLElement[] = [];

  private readonly dim = el("div", "tut-dim");
  private readonly bubble = el("div", "tut-bubble");
  private readonly count = el("span", "tut-count");
  private readonly text = el("p", "tut-text");
  private readonly foot = el("div", "tut-foot");
  private readonly tab = el("button", "tut-tab", "show tutorial");
  private readonly status = el("div", "tut-status"); // read out by screen readers at every step
  private readonly observer: ResizeObserver;

  // onSkip leaves the tutorial for the title screen.
  constructor(
    private readonly stage: HTMLElement,
    private readonly onSkip: () => void,
  ) {
    const hide = el("button", "tut-hide", "hide");
    hide.type = "button";
    hide.setAttribute("aria-label", "hide the tutorial text");
    hide.addEventListener("click", () => this.setCollapsed(true));
    this.tab.type = "button";
    this.tab.addEventListener("click", () => this.setCollapsed(false));
    const head = el("div", "tut-head");
    head.append(this.count, hide);
    this.status.setAttribute("role", "status");
    this.bubble.setAttribute("role", "dialog");
    this.bubble.setAttribute("aria-label", "tutorial");
    this.bubble.tabIndex = -1; // so a "do" step can hold the focus in the bubble
    this.bubble.append(head, this.text, this.foot);
    this.dim.hidden = this.bubble.hidden = this.tab.hidden = true;
    document.body.append(this.dim, this.bubble, this.tab, this.status);

    document.addEventListener("click", this.guardClick, true);
    window.addEventListener("resize", this.place);
    document.addEventListener("scroll", this.place, true);
    this.observer = new ResizeObserver(this.place);
    this.observer.observe(stage);
  }

  // Called by the stage after every render.
  update(view: TutorialView): void {
    this.view = view;
    const step = STEPS[this.index];
    if (!step) return;
    if (this.shown && step.kind === "do" && view.screen !== step.screen) {
      // The player did what the step asked.
      this.index += 1;
      this.hide();
    }
    this.showWhenReady();
  }

  // The tutorial run's first result can't be taken back: the guide teaches
  // return on the second turn instead.
  hidesReturn(game: Game): boolean {
    return game.turn === 2;
  }

  destroy(): void {
    window.clearTimeout(this.timer);
    this.hide();
    document.removeEventListener("click", this.guardClick, true);
    window.removeEventListener("resize", this.place);
    document.removeEventListener("scroll", this.place, true);
    this.observer.disconnect();
    this.dim.remove();
    this.bubble.remove();
    this.tab.remove();
    this.status.remove();
    for (const ring of this.rings) ring.remove();
    this.rings = [];
    this.index = STEPS.length;
  }

  // ----- showing a step -----

  private showWhenReady(): void {
    const step = STEPS[this.index];
    if (!step || this.shown || this.timer) return;
    if (this.view.screen !== step.screen) return;
    const check = (): void => {
      this.timer = 0;
      const current = STEPS[this.index];
      if (current !== step || this.view.screen !== step.screen) return;
      if (step.ready && !step.ready(this.stage)) {
        this.timer = window.setTimeout(check, POLL_MS);
        return;
      }
      this.show(step);
    };
    this.timer = window.setTimeout(check, SHOW_DELAY_MS);
  }

  private show(step: Step): void {
    this.shown = true;
    this.collapsed = false;
    this.groups = step
      .targets(this.stage, this.view)
      .map((target) => (Array.isArray(target) ? target : [target]).filter((node): node is Element => node !== null))
      .filter((group) => group.length > 0);
    this.targets = this.groups.flat();
    if (this.targets[0]) revealInRow(this.targets[0]);
    this.avoid = (step.avoid ?? []).flatMap((selector) => [...this.stage.querySelectorAll(selector)]);
    this.faded = step.fade ? [...this.stage.querySelectorAll(step.fade)] : [];
    for (const node of this.faded) node.classList.add("tut-faded");

    this.count.textContent = `tutorial ${this.index + 1} / ${STEPS.length}`;
    this.text.textContent = step.text(this.view);
    this.status.textContent = `${step.text(this.view)}${step.hint ? ` (${step.hint})` : ""}`;
    this.foot.replaceChildren();
    if (!step.last) {
      const skip = el("button", "tut-skip", "skip tutorial");
      skip.type = "button";
      skip.addEventListener("click", () => this.onSkip());
      this.foot.append(skip);
    }
    if (step.kind === "next") {
      const next = el("button", "tut-next", "next >>");
      next.type = "button";
      next.addEventListener("click", () => this.next());
      this.foot.append(next);
    } else if (step.hint) {
      this.foot.append(el("span", "tut-hint", `▶ ${step.hint}`));
    }

    while (this.rings.length < this.groups.length) {
      const ring = el("div", "tut-ring");
      document.body.append(ring);
      this.rings.push(ring);
    }
    this.rings.forEach((ring, i) => (ring.hidden = i >= this.groups.length));
    this.dim.hidden = step.kind !== "next";
    this.applyCollapsed();
    this.place();
    this.focusBubble();
  }

  // Next >> when the step has one, else the bubble itself.
  private focusBubble(): void {
    ((this.bubble.querySelector(".tut-next") as HTMLElement | null) ?? this.bubble).focus({ preventScroll: true });
  }

  private next(): void {
    this.index += 1;
    this.hide();
    this.showWhenReady();
  }

  private hide(): void {
    window.clearTimeout(this.timer);
    this.timer = 0;
    this.shown = false;
    for (const node of this.faded) node.classList.remove("tut-faded");
    this.faded = [];
    this.targets = [];
    this.groups = [];
    this.avoid = [];
    for (const ring of this.rings) ring.hidden = true;
    this.dim.hidden = this.bubble.hidden = this.tab.hidden = true;
  }

  private setCollapsed(collapsed: boolean): void {
    this.collapsed = collapsed;
    this.applyCollapsed();
    this.place();
    if (collapsed) this.tab.focus({ preventScroll: true });
    else this.focusBubble();
  }

  // Collapsed, the bubble shrinks to a small tab and the dimming lifts, so
  // nothing on screen is hidden. The rings stay.
  private applyCollapsed(): void {
    this.bubble.hidden = false;
    this.bubble.classList.toggle("tut-collapsed", this.collapsed);
    this.tab.hidden = !this.collapsed;
    this.dim.classList.toggle("lifted", this.collapsed);
  }

  // ----- placing the rings, the dimming and the bubble -----

  private readonly place = (): void => {
    if (!this.shown) return;
    const stageBox = this.stage.getBoundingClientRect();
    // Sizes follow the stage, with a floor so phones stay readable.
    const font = Math.max(15, (stageBox.width * 36) / 1920);
    this.bubble.style.setProperty("--tut-font", `${font}px`);
    this.tab.style.setProperty("--tut-font", `${font}px`);
    const viewW = document.documentElement.clientWidth;
    const viewH = document.documentElement.clientHeight;
    const fullWidth = Math.min(viewW - 2 * MARGIN_PX, Math.max(270, stageBox.width * 0.34));

    const boxes: Box[] = this.groups.map((group) => {
      const rects = group.map((node) => node.getBoundingClientRect());
      return {
        left: Math.min(...rects.map((r) => r.left)) - GAP_PX,
        top: Math.min(...rects.map((r) => r.top)) - GAP_PX,
        right: Math.max(...rects.map((r) => r.right)) + GAP_PX,
        bottom: Math.max(...rects.map((r) => r.bottom)) + GAP_PX,
      };
    });
    boxes.forEach((box, i) => {
      Object.assign(this.rings[i].style, {
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.right - box.left}px`,
        height: `${box.bottom - box.top}px`,
      });
    });
    // One dim layer with a hole for each ring.
    const holes = boxes.map((b) => `M${b.left} ${b.top}H${b.right}V${b.bottom}H${b.left}Z`).join("");
    this.dim.style.clipPath = `path(evenodd, "M0 0H${viewW}V${viewH}H0Z${holes}")`;

    // The bubble is placed even when collapsed (it is only invisible then),
    // so the tab can sit where it was.
    // The first place that's inside the window and covers no target and
    // nothing the step needs seen: below or above the stage (a phone held
    // upright has room there), then beside a target (below, above, right,
    // left), then a corner of the stage. Each at full width, then narrower.
    // With no such place, the bottom of the window.
    const keepClear = [
      ...boxes,
      ...this.avoid.map((node) => {
        const r = node.getBoundingClientRect();
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
      }),
    ];
    let spot: [number, number] | null = null;
    for (const width of [fullWidth, fullWidth * 0.8, fullWidth * 0.65].filter((wide) => wide >= 240)) {
      this.bubble.style.width = `${width}px`;
      const w = this.bubble.offsetWidth;
      const h = this.bubble.offsetHeight;
      const clampX = (x: number): number => Math.min(Math.max(x, MARGIN_PX), viewW - w - MARGIN_PX);
      const clampY = (y: number): number => Math.min(Math.max(y, MARGIN_PX), viewH - h - MARGIN_PX);
      const fits = ([x, y]: [number, number]): boolean =>
        x >= MARGIN_PX &&
        y >= MARGIN_PX &&
        x + w <= viewW - MARGIN_PX &&
        y + h <= viewH - MARGIN_PX &&
        !keepClear.some((box) => overlaps(box, { left: x, top: y, right: x + w, bottom: y + h }));
      const tries: [number, number][] = [
        [clampX((viewW - w) / 2), stageBox.bottom + GAP_PX],
        [clampX((viewW - w) / 2), stageBox.top - GAP_PX - h],
      ];
      for (const box of boxes) {
        const cx = clampX((box.left + box.right) / 2 - w / 2);
        const cy = clampY((box.top + box.bottom) / 2 - h / 2);
        tries.push(
          [cx, box.bottom + GAP_PX],
          [cx, box.top - GAP_PX - h],
          [box.right + GAP_PX, cy],
          [box.left - GAP_PX - w, cy],
        );
      }
      const inset = (stageBox.width * 40) / 1920; // inside the console frame
      tries.push(
        [stageBox.right - inset - w, stageBox.bottom - inset - h],
        [stageBox.left + inset, stageBox.bottom - inset - h],
        [stageBox.right - inset - w, stageBox.top + inset],
        [stageBox.left + inset, stageBox.top + inset],
      );
      spot = tries.find(fits) ?? null;
      if (spot) break;
    }
    if (!spot) {
      this.bubble.style.width = `${fullWidth}px`;
      spot = [(viewW - this.bubble.offsetWidth) / 2, viewH - this.bubble.offsetHeight - MARGIN_PX];
    }
    this.bubble.style.left = `${spot[0]}px`;
    this.bubble.style.top = `${spot[1]}px`;
    if (this.collapsed) this.placeTab(spot, boxes[0]);
  };

  // The show-tutorial tab sits on the bubble's edge nearest the highlight,
  // lined up with it, so it's found right where the bubble was.
  private placeTab([left, top]: [number, number], box: Box | undefined): void {
    const w = this.bubble.offsetWidth;
    const h = this.bubble.offsetHeight;
    const tabW = this.tab.offsetWidth;
    const tabH = this.tab.offsetHeight;
    const within = (value: number, low: number, high: number): number => Math.min(Math.max(value, low), Math.max(low, high));
    let x = left + (w - tabW) / 2;
    let y = top;
    if (box) {
      const centreX = within((box.left + box.right) / 2 - tabW / 2, left, left + w - tabW);
      const centreY = within((box.top + box.bottom) / 2 - tabH / 2, top, top + h - tabH);
      if (top >= box.bottom - 1) [x, y] = [centreX, top]; // bubble below the highlight
      else if (top + h <= box.top + 1) [x, y] = [centreX, top + h - tabH]; // above it
      else if (left >= box.right - 1) [x, y] = [left, centreY]; // to its right
      else [x, y] = [left + w - tabW, centreY]; // to its left
    }
    this.tab.style.left = `${x}px`;
    this.tab.style.top = `${y}px`;
  }

  // ----- which clicks get through -----

  private readonly guardClick = (clickEvent: MouseEvent): void => {
    const target = clickEvent.target as Element | null;
    if (!target || this.bubble.contains(target) || this.tab.contains(target)) return;
    const step = STEPS[this.index];
    if (!step) return;
    if (!this.shown) {
      if (step.freeBefore && !step.blockBefore?.some((selector) => target.closest(selector))) return;
    } else {
      const allowed = step.allow ?? (step.kind === "do" ? null : []);
      if (allowed === null && this.targets.some((node) => node.contains(target))) return;
      if (allowed?.some((selector) => target.closest(selector))) return;
    }
    clickEvent.stopPropagation();
    clickEvent.preventDefault();
  };
}
