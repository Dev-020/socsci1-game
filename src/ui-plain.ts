// Plain screens and click handling. All game rules live in game.ts.

import { CHARACTERS, REPO_URL, TOTAL_DISTANCE_KM, VERSION } from "./data.js";
import type { Character } from "./data.js";
import { Game } from "./game.js";
import type { Offer, TurnReport } from "./game.js";
import { categoryName, conditionEffects, eventEffects, fillWork, peso, seedFromLink, entropySeed } from "./format.js";
import { pickEpilogue } from "./chatter.js";
import type { RunStep } from "./chatter.js";

let app: HTMLElement;

let game: Game | null = null;
let lastTurn: TurnReport | null = null;
let startMoney = 0; // money at the start of the run, after the conditions
let runLog: RunStep[] = []; // every turn of this run, for the epilogue

// Text from the line bank goes into HTML, so its few special characters are escaped.
function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// The story of how the run ended (#017), the same line the stage shows.
function epilogueHtml(current: Game): string {
  if (!current.outcome) return "";
  const { player } = current;
  const text = pickEpilogue({
    character: player.name,
    seed: current.seed,
    outcome: current.outcome,
    conditions: current.conditions.map((picked) => picked.option.key),
    energy: player.energy,
    maxEnergy: player.maxEnergy,
    money: player.money,
    startMoney,
    distanceLeft: current.distanceLeft,
    totalDistance: TOTAL_DISTANCE_KM,
    log: runLog,
  });
  return `<p class="epilogue"><em>${escapeHtml(text)}</em></p>`;
}

function bar(label: string, value: string, percent: number): string {
  return `
    <div class="stat">
      <div class="stat-row"><span>${label}</span><span>${value}</span></div>
      <div class="bar"><div style="width: ${percent}%"></div></div>
    </div>`;
}

function reportHtml(): string {
  if (!lastTurn) return "";
  const { optionName, km, cost, drain, event } = lastTurn;
  const move = `
    <div class="report">
      <strong>${optionName}</strong>
      +${km.toFixed(1)} km, -${peso(cost)}, -${drain} energy
    </div>`;
  if (!event) return move;
  return `${move}
    <div class="report">
      <strong>Event: ${event.name}</strong>
      <p>${event.description}</p>
      <span class="muted">${eventEffects(event)}</span>
    </div>`;
}

// One line per starting condition: "Weather: Rainy. Rain makes ... (+30% energy cost per ride, no motor)"
function conditionsHtml(current: Game): string {
  const lines = current.conditions.map(({ category, option }) => {
    const description = fillWork(option.description, current.player);
    return `<li><strong>${categoryName(category, current.player)}: ${option.name}.</strong> ${description}
      <span class="muted">(${conditionEffects(option)})</span></li>`;
  });
  return `<h2>Conditions</h2><ul class="conditions">${lines.join("")}</ul>`;
}

const plainName = (character: Character): string =>
  character.name === "PWD" ? "PWD student" : character.name;

function renderSelect(): void {
  const buttons = CHARACTERS.map(
    (character, index) => `
      <button data-character="${index}">
        ${plainName(character)}
        <small>
          ${peso(character.money)} · ${character.energy} energy ·
          ${character.discount ? "Discounted fares" : "Regular fares"}
        </small>
      </button>`,
  ).join("");

  app.innerHTML = `
    <h1>Biyahe</h1>
    <p class="muted">Travel ${TOTAL_DISTANCE_KM} km without running out of energy or money.</p>
    <h2>Select a character</h2>
    ${buttons}
    <p><a href="info.html">Game info</a></p>
    <p class="muted"><a href="changelog.html">v${VERSION} · changelog</a> · <a href="${REPO_URL}" target="_blank" rel="noopener">source code</a></p>`;
}

function offerButton(offer: Offer, index: number): string {
  const { option, km, cost, drain, affordable, usesLeft } = offer;
  const uses = usesLeft === null ? "" : ` · ${usesLeft}/${option.maxUses} uses left`;
  const price = affordable ? peso(cost) : `${peso(cost)} (can't afford)`;
  return `
    <button data-offer="${index}" ${affordable ? "" : "disabled"}>
      ${option.name}
      <small>+${km.toFixed(1)} km · ${price} · -${drain} energy${uses}</small>
    </button>`;
}

function renderPlay(current: Game): void {
  const { player, seed, distanceLeft, turn, offers } = current;
  const traveled = TOTAL_DISTANCE_KM - distanceLeft;

  app.innerHTML = `
    <h1>${plainName(player)}</h1>
    <p class="muted">Seed: ${seed}</p>
    <p>Money: ${peso(player.money)}</p>
    ${bar("Energy", `${player.energy}/${player.maxEnergy}`, (player.energy / player.maxEnergy) * 100)}
    ${bar("Distance", `${traveled.toFixed(1)}/${TOTAL_DISTANCE_KM.toFixed(1)} km`, (traveled / TOTAL_DISTANCE_KM) * 100)}
    ${reportHtml()}
    <h2>Turn ${turn}: choose your transport</h2>
    ${offers.map(offerButton).join("")}
    ${conditionsHtml(current)}`;
}

function renderOutcome(current: Game): void {
  const { player, seed, distanceLeft, turn, outcome } = current;
  const money = `<p>Remaining money: ${peso(player.money)}</p>`;
  const energy = `<p>Remaining energy: ${player.energy}/${player.maxEnergy}</p>`;
  const distance = `<p>Distance remaining: ${distanceLeft.toFixed(1)} km</p>`;

  let body: string;
  if (outcome === "WIN") {
    body = `
      <h1>Destination reached</h1>
      <p>You have reached your destination.</p>
      ${money}${energy}
      <p>Total turns: ${turn - 1}</p>`;
  } else if (outcome === "BURNOUT") {
    body = `
      <h1>Burnout</h1>
      <p>Energy depleted. You are too tired to continue.</p>
      ${distance}`;
  } else {
    body = `
      <h1>Stranded</h1>
      <p>Not enough energy and money to reach the destination.</p>
      ${money}${energy}${distance}`;
  }

  // The epilogue goes right under the heading.
  app.innerHTML = `
    ${body.replace("</h1>", `</h1>${epilogueHtml(current)}`)}
    <p class="muted">Seed: ${seed}</p>
    ${reportHtml()}
    ${conditionsHtml(current)}
    <button data-restart class="restart">Play again</button>`;
}

function render(): void {
  if (!game) renderSelect();
  else if (game.outcome) renderOutcome(game);
  else renderPlay(game);
}

export function startPlainUi(root: HTMLElement): void {
  app = root;
  app.addEventListener("click", (clickEvent) => {
    const button = (clickEvent.target as HTMLElement).closest("button");
    if (!button) return;

    const { character, offer, restart } = button.dataset;
    if (character !== undefined) {
      const seed = seedFromLink() ?? entropySeed(performance.now());
      game = new Game(CHARACTERS[Number(character)], seed);
      startMoney = game.player.money;
      runLog = [];
      lastTurn = null;
    } else if (offer !== undefined && game) {
      const picked = game.offers[Number(offer)];
      lastTurn = game.choose(picked);
      if (lastTurn) runLog.push({ ride: picked.option.key, event: lastTurn.event?.name });
    } else if (restart !== undefined) {
      game = null;
      runLog = [];
      lastTurn = null;
    }
    render();
  });

  render();
}
