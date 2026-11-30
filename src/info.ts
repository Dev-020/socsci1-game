// Game Information page: lists every character, ride, random event and
// starting condition with its stats, plus the character lore. Display only:
// every number is read from data.ts (fares through game.ts's fare()), so the
// page always matches the game. Never shows odds or counts of combinations.

import { CHARACTERS, CONDITIONS, EVENTS, PWD_EXTRA_DRAIN, PWD_PENALTY_MODES, TOTAL_DISTANCE_KM, TRANSIT } from "./data.js";
import type { Character, ConditionCategory, ConditionOption, RandomEvent, TransitOption } from "./data.js";
import { conditionEffects, eventEffects, peso } from "./format.js";
import { fare } from "./game.js";
import { LORE } from "./lore.js";

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

// Rides a run can offer. Rides marked offered: false (Bus) appear nowhere on the page.
const RIDES = Object.values(TRANSIT).filter((ride) => ride.offered !== false);

function rideNames(keys: string[]): string {
  return RIDES.filter((ride) => keys.includes(ride.key)).map((ride) => ride.name).join(", ");
}

// A list of label: value rows.
function stats(rows: [string, string][]): HTMLElement {
  const list = el("dl", "stats");
  for (const [label, value] of rows) list.append(el("dt", "", label), el("dd", "", value));
  return list;
}

function card(title: string, className = ""): HTMLElement {
  const box = el("article", `info-card ${className}`.trim());
  box.append(el("h3", "card-title", title));
  return box;
}

// ---------- Game Data ----------

function characterCard(character: Character): HTMLElement {
  const box = card(character.name, `info-card-character character-${slug(character.name)}`);
  const rows: [string, string][] = [
    ["Starting money", peso(character.money)],
    ["Max energy", String(character.maxEnergy)],
    ["Fares", character.discount ? "Discounted" : "Regular"],
  ];
  if (character.pwdPenalty) {
    const names = PWD_PENALTY_MODES.map((key) => TRANSIT[key].name).join(" and ");
    rows.push(["Extra energy cost", `+${PWD_EXTRA_DRAIN} on ${names}`]);
  }
  box.append(stats(rows));
  return box;
}

function fareText(ride: TransitOption): string {
  // Fares that change with distance come from the game's own fare rule.
  if (fare(ride, 1, false) !== fare(ride, 2, false)) {
    const longest = Math.min(ride.distanceKm, TOTAL_DISTANCE_KM);
    const sameForAll = fare(ride, longest, true) === fare(ride, longest, false) ? ", same for everyone" : "";
    return `By distance: ${peso(fare(ride, 1, false))} for 1 km, up to ${peso(fare(ride, longest, false))} for ${longest} km${sameForAll}`;
  }
  const discounted = fare(ride, 1, true);
  const regular = fare(ride, 1, false);
  if (discounted === regular) return regular === 0 ? "Free" : peso(regular);
  return `${peso(discounted)} discounted, ${peso(regular)} regular`;
}

function rideCard(ride: TransitOption): HTMLElement {
  const box = card(ride.name);
  box.append(el("p", "card-text card-description", ride.description));
  box.append(
    stats([
      ["Distance", Number.isFinite(ride.distanceKm) ? `${ride.distanceKm} km` : "Varies: from 1 km up to the distance left"],
      ["Energy cost", String(ride.energyDrain)],
      ["Fare", fareText(ride)],
      ["Uses per run", ride.maxUses === null ? "Unlimited" : String(ride.maxUses)],
    ]),
  );
  return box;
}

function eventCard(event: RandomEvent): HTMLElement {
  const box = card(event.name);
  box.append(el("p", "card-text card-description", event.description));
  box.append(
    stats([
      ["Effect", eventEffects(event) || "None"],
      ["Can happen after", event.applicableModes.length > 0 ? rideNames(event.applicableModes) : "Any ride"],
    ]),
  );
  return box;
}

// Sorts an option by its effects. Positive: more money or max energy, or a lower
// energy cost. Negative: less money or max energy, a higher energy cost, or a
// ride removed. Mixed: both. Neutral: no effect.
type EffectKind = "positive" | "negative" | "mixed" | "neutral";
const EFFECT_LABELS: Record<EffectKind, string> = {
  positive: "Positive",
  negative: "Negative",
  mixed: "Mixed",
  neutral: "Neutral",
};

function effectKind(option: ConditionOption): EffectKind {
  const signs = [
    Math.sign(option.money ?? 0),
    Math.sign(option.maxEnergy ?? 0),
    -Math.sign(option.drainPercent ?? 0),
    -Math.sign(option.drainFlat ?? 0),
    option.removes && option.removes.length > 0 ? -1 : 0,
  ];
  const good = signs.includes(1);
  const bad = signs.includes(-1);
  if (good && bad) return "mixed";
  if (good) return "positive";
  if (bad) return "negative";
  return "neutral";
}

function conditionCard(category: ConditionCategory): HTMLElement {
  const title = category.studentName ? `${category.name} (${category.studentName} for the Student)` : category.name;
  const box = card(title);
  const list = el("ul", "option-list");
  for (const option of category.options) {
    const item = el("li", "option");
    const kind = effectKind(option);
    const name = el("h4", "option-name", option.name);
    name.append(" ", el("span", `effect-tag effect-${kind}`, EFFECT_LABELS[kind]));
    item.append(
      name,
      el("p", "card-text", option.description.replace(/\[work\]/g, "work or school")),
      el("p", "option-effects", conditionEffects(option)),
    );
    list.append(item);
  }
  box.append(list);
  return box;
}

// ---------- Lore ----------

function loreCard(character: Character): HTMLElement {
  const box = card(character.name, `info-card-character character-${slug(character.name)}`);
  const lore = LORE[character.name];
  if (!lore || (lore.background.length === 0 && lore.commuting.length === 0)) {
    box.append(el("p", "card-text muted", "Coming soon."));
    return box;
  }
  const part = (heading: string, paragraphs: string[]): void => {
    if (paragraphs.length === 0) return;
    box.append(el("h4", "lore-heading", heading));
    for (const text of paragraphs) box.append(el("p", "card-text", text));
  };
  part("Background", lore.background);
  part("Commuting in Metro Manila", lore.commuting);
  if (lore.sources.length > 0) {
    box.append(el("h4", "lore-heading", "Sources"));
    const list = el("ol", "source-list");
    for (const source of lore.sources) {
      const item = el("li");
      if (source.url && /^https?:\/\//i.test(source.url)) {
        const link = el("a", "item-link", source.title);
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        item.append(link);
      } else {
        item.textContent = source.title;
      }
      list.append(item);
    }
    box.append(list);
  }
  return box;
}

function fill(name: string, cards: HTMLElement[]): void {
  document.querySelector(`[data-fill="${name}"]`)?.replaceChildren(...cards);
}

// ---------- screens ----------

// The hash picks the screen: none = menu, #lore = lore, #data or any of its
// section ids = game data (scrolled to that section). Every id is plain ASCII,
// so the hash is used as it is. On a change, focus moves to the new screen or
// section, so keyboard and screen-reader users aren't left on a hidden link.
function showScreen(moveFocus: boolean): void {
  const id = location.hash.slice(1);
  const target = id ? document.getElementById(id) : null;
  const screenBox = target?.closest<HTMLElement>(".info-screen") ?? document.getElementById("screen-menu");
  for (const box of document.querySelectorAll<HTMLElement>(".info-screen")) {
    box.hidden = box !== screenBox;
  }
  const isSection = target !== null && target !== screenBox;
  if (isSection) target.scrollIntoView();
  else window.scrollTo(0, 0);
  if (moveFocus) (isSection ? target : screenBox)?.focus({ preventScroll: true });
}

fill("characters", CHARACTERS.map(characterCard));
fill("rides", RIDES.map(rideCard));
fill("events", EVENTS.map(eventCard));
fill("conditions", CONDITIONS.map(conditionCard));
fill("lore", CHARACTERS.map(loreCard));
window.addEventListener("hashchange", () => showScreen(true));
showScreen(false);
