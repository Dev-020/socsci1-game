// Game Information page: lists every character, ride, random event and
// starting condition with its stats, plus the Characters & Lore hub and one
// profile screen per character (#020). Display only:
// every number is read from data.ts (fares through game.ts's fare()), so the
// page always matches the game. Never shows odds or counts of combinations.

import { columnOf, startBackdropGrid } from "./backdrop.js";
import { CHARACTERS, CONDITIONS, EVENTS, PWD_EXTRA_DRAIN, PWD_PENALTY_MODES, REPO_URL, TOTAL_DISTANCE_KM, TRANSIT } from "./data.js";
import type { Character, ConditionCategory, ConditionOption, RandomEvent, TransitOption } from "./data.js";
import { conditionEffects, eventEffects, peso } from "./format.js";
import { fare } from "./game.js";
import { LORE } from "./lore.js";
import type { CharacterLore } from "./lore.js";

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

function pageLink(href: string, text: string): HTMLAnchorElement {
  const link = el("a", "item-link card-link", text);
  link.href = href;
  return link;
}

function card(title: string, className = ""): HTMLElement {
  const box = el("article", `info-card ${className}`.trim());
  box.append(el("h3", "card-title", title));
  return box;
}

// ---------- Game Data ----------

function characterCard(character: Character): HTMLElement {
  const box = card(characterTitle(character), `info-card-character character-${slug(character.name)}`);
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
  box.id = `stats-${slug(character.name)}`;
  box.tabIndex = -1;
  box.append(pageLink(`#${slug(character.name)}`, "Read their story →"));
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

// Sorts an option by its effects, which colours its name tag. Positive (green):
// more money or max energy, or a lower energy cost. Negative (red): less money or
// max energy, a higher energy cost, or a ride removed. Mixed (orange): both.
// Neutral (gray): no effect. The effects line under the name says the same in words.
type EffectKind = "positive" | "negative" | "mixed" | "neutral";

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
  const students = CHARACTERS.filter((c) => c.attends === "school").map(characterTitle);
  const title = category.studentName && students.length > 0
    ? `${category.name} (${category.studentName} for the ${students.join(" and ")})`
    : category.name;
  const box = card(title);
  const list = el("ul", "option-list");
  for (const option of category.options) {
    const item = el("li", "option");
    const kind = effectKind(option);
    const name = el("h4", `option-name effect-tag effect-${kind}`, option.name);
    item.append(
      name,
      el("p", "card-text", option.description.replace(/\[work\]/g, "work or school").replace(/\[income\]/g, "income or allowance")),
      el("p", "option-effects", conditionEffects(option)),
    );
    list.append(item);
  }
  box.append(list);
  return box;
}

// ---------- Characters & Lore (#020) ----------

const COMING_SOON = "Coming soon.";

// The name players see: the PWD is a PWD student (same rule as the stage).
function characterTitle(character: Character): string {
  return character.name === "PWD" ? "PWD student" : character.name;
}

function portrait(character: Character, className: string): HTMLElement {
  const frame = el("div", `char-portrait ${className}`);
  const img = el("img");
  img.src = `assets/characters/character-${slug(character.name)}.png`;
  img.alt = ""; // the name sits next to it
  img.addEventListener("error", () => img.remove());
  frame.append(img);
  return frame;
}

function comingSoon(): HTMLElement {
  return el("p", "card-text muted", COMING_SOON);
}

function paragraphs(texts: string[]): HTMLElement[] {
  return texts.length > 0 ? texts.map((text) => el("p", "card-text", text)) : [comingSoon()];
}

function bullets(items: string[]): HTMLElement {
  if (items.length === 0) return comingSoon();
  const list = el("ul", "profile-list");
  for (const item of items) list.append(el("li", "", item));
  return list;
}

function heading(text: string): HTMLElement {
  return el("h4", "lore-heading", text);
}

// One card on the Characters & Lore hub: opens that character's profile.
function hubCard(character: Character): HTMLElement {
  const lore = LORE[character.name];
  const link = el("a", "hub-card");
  link.href = `#${slug(character.name)}`;
  link.dataset.character = slug(character.name);
  const text = el("div", "hub-card-text");
  text.append(el("h3", "hub-card-title", characterTitle(character)));
  const hook = lore?.profile.hook ?? "";
  text.append(el("p", `card-text${hook ? "" : " muted"}`, hook || COMING_SOON));
  link.append(portrait(character, "hub-portrait"), text);
  return link;
}

function profileCard(lore: CharacterLore | undefined): HTMLElement {
  const box = card("Profile");
  if (!lore) {
    box.append(comingSoon());
    return box;
  }
  const { profile } = lore;
  const or = (value: string): string => value || COMING_SOON;
  // Dashed lines split the fields into groups, like the condition options in Game Data.
  const group = (...parts: HTMLElement[]): HTMLElement => {
    const part = el("div", "profile-group");
    part.append(...parts);
    return part;
  };
  box.append(
    group(
      stats([
        ["Age", or(profile.age)],
        ["School or work", or(profile.occupation)],
        ["Home", or(profile.home)],
        ["Daily route", or(profile.route)],
      ]),
    ),
    group(heading("What they carry"), bullets(profile.carries)),
    group(heading("A typical day"), ...paragraphs(profile.typicalDay)),
    group(heading("Likes"), bullets(profile.likes), heading("Dislikes"), bullets(profile.dislikes)),
    group(heading("Worries"), bullets(profile.worries)),
  );
  return box;
}

function sourcesCard(lore: CharacterLore | undefined): HTMLElement {
  const box = card("Sources");
  if (!lore || lore.sources.length === 0) {
    box.append(comingSoon());
    return box;
  }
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
  return box;
}

function textCard(title: string, texts: string[] | undefined): HTMLElement {
  const box = card(title);
  box.append(...paragraphs(texts ?? []));
  return box;
}

// A character's profile screen (info.html#<slug>), in that character's colours.
function profileScreen(character: Character): HTMLElement {
  const id = slug(character.name);
  const lore = LORE[character.name];
  const screen = el("section", "info-screen profile");
  screen.id = id;
  screen.dataset.screen = "profile";
  screen.dataset.character = id;
  screen.tabIndex = -1;
  screen.hidden = true;

  const back = el("a", "screen-back", "← Characters & Lore");
  back.href = "#lore";

  const header = el("header", "profile-header");
  const names = el("div", "profile-names");
  names.append(el("h2", "screen-title profile-title", characterTitle(character)));
  const nickname = lore?.profile.nickname;
  if (nickname) names.append(el("p", "profile-nickname", `"${nickname}"`));
  const quote = lore?.profile.quote ?? "";
  names.append(el("blockquote", `profile-quote${quote ? "" : " muted"}`, quote || COMING_SOON));
  header.append(portrait(character, "profile-portrait"), names);

  const list = el("div", "card-list");
  list.append(
    profileCard(lore),
    textCard("Background", lore?.background),
    sourcesCard(lore),
  );

  screen.append(back, header, list, pageLink(`#stats-${id}`, "See their stats in Game Data →"));
  return screen;
}

function fill(name: string, cards: HTMLElement[]): void {
  document.querySelector(`[data-fill="${name}"]`)?.replaceChildren(...cards);
}

// ---------- screens ----------

// The hash picks the screen: none = menu, #lore = the characters hub,
// #student / #worker / #pwd = that character's profile, #data or any of its
// section ids (#stats-<character> included) = game data (scrolled to that section). Every id is plain ASCII,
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
fill("lore", CHARACTERS.map(hubCard));
const pageFooter = el("footer", "page-footer");
const repoLink = el("a", "", "Source code on GitHub");
repoLink.href = REPO_URL;
repoLink.target = "_blank";
repoLink.rel = "noopener";
pageFooter.append(repoLink);

document.getElementById("app")?.append(...CHARACTERS.map(profileScreen), pageFooter);
window.addEventListener("hashchange", () => showScreen(true));
showScreen(false);
// Every card and line of text sits in the page's column: the grid's focus box.
startBackdropGrid(() => columnOf(document.querySelector(".info-page")));
