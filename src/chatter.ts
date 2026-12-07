// What the commuter says (#010): a thought on the turn screen and a reaction
// on the result screen. Display only: nothing here changes the game, and the
// pick uses its own hash, never the game's rolls.
//
// Lines are grouped by character, so each one speaks in their own voice.
// To add a line, find the group for the situation and add it to `lines`,
// or add a group. Every field but `type` and `lines` is optional; a field
// left out means "any".

export interface LineGroup {
  type: "thought" | "reaction"; // thought = turn screen bubble, reaction = result screen strip

  // Both types.
  offered?: string; // a ride key among this turn's rides
  conditions?: string[]; // starting-condition option keys (weather included); every one must be in the run
  low?: "energy" | "money"; // only when that meter is low (see LOW_SHARE)
  turn?: number; // only on this turn, said once (turns stand in for time, which the game doesn't track)

  // Reactions only.
  chosen?: string; // the ride key just taken
  event?: string | string[]; // the event's name as in EVENTS; a list means any of them

  lines: string[];
  source?: string; // a real-world claim's source; shows a "learn more..." link
}

export interface ChatterContext {
  character: string; // the character's name in CHARACTERS
  seed: number;
  turn: number; // the turn being played (thought) or just played (reaction)
  conditions: string[]; // the run's condition option keys
  offered: string[]; // ride keys on offer this turn
  energy: number;
  maxEnergy: number;
  money: number;
  startMoney: number; // money at the start of the run, after the conditions
  chosen?: string;
  event?: string;
}

export interface Line {
  text: string;
  source?: string;
}

// Turn 1's thought, and what both bubbles say if no line fits.
export const DEFAULT_LINE = "saan kaya ako sasakay..?";

// A meter counts as low at or under this share: of max energy, or of the run's starting money.
export const LOW_SHARE = 0.25;

const BAD_EVENTS = [
  "Traffic Congestion",
  "Station Queue",
  "Road Obstruction / Flood",
  "Track Fault / Station Power Outage",
  "Fare Surcharge",
];

// Sources for the real-world claims.
const SRC = {
  studentDiscount: "https://ldr.senate.gov.ph/legislative-issuance/republic-act-no-11314",
  pwdDiscount: "https://issuances-library.senate.gov.ph/legislative-issuance/republic-act-no-10754",
  accessibilityLaw: "https://ncda.gov.ph/disability-laws/implementing-rules-and-regulations-irr/irr-of-bp-344/",
  lrt1: "https://en.wikipedia.org/wiki/LRT_Line_1_(Metro_Manila)",
  jeepney: "https://en.wikipedia.org/wiki/Jeepney",
  edsa: "https://ldr.senate.gov.ph/legislative-issuance/republic-act-no-2140",
  roads: "https://en.wikipedia.org/wiki/Transportation_in_the_Philippines",
  stepFree: "https://mb.com.ph/2024/12/10/step-free-access-in-ph-public-transportation",
  footbridge: "https://philstar.com/headlines/2018/11/06/1866373/mmda-elevated-edsa-kamuning-footbridge-not-meant-everyone",
  sidewalks: "https://newsinfo.inquirer.net/2152741/edsa-sidewalks-fail-accessibility-test-for-pwds",
  tactile: "https://en.wikipedia.org/wiki/Tactile_paving",
  wholeJourney:
    "https://www.infrastructure.gov.au/infrastructure-transport-vehicles/transport-strategy-policy/disabilities/whole-journey/guide/1-introduction",
};

export const CHATTER: Record<string, LineGroup[]> = {
  Student: [
    // ----- reactions: events -----
    { type: "reaction", event: "Traffic Congestion", lines: ["traffic na naman, late na ako sa first period"] },
    { type: "reaction", event: "Station Queue", lines: ["the pila reaches the stairs. sana may pasok pa ako"] },
    { type: "reaction", event: "Road Obstruction / Flood", lines: ["baha?? sana i-suspend na lang ang klase"] },
    { type: "reaction", event: "Track Fault / Station Power Outage", lines: ["the train stopped. excuse letter na lang"] },
    { type: "reaction", event: "Clear Traffic Flow", lines: ["no traffic?? makaka-abot ako sa class!"] },
    { type: "reaction", event: "Fare Surcharge", lines: ["may dagdag pa? baon ko na 'yan"] },
    { type: "reaction", event: BAD_EVENTS, lines: ["ggs."] },

    // ----- reactions: situations -----
    { type: "reaction", chosen: "walk", conditions: ["sunny"], lines: ["its so hot tho. haggard na ako bago mag-class"] },
    { type: "reaction", chosen: "walk", conditions: ["rainy"], lines: ["basa na sapatos ko. uniform pa naman"] },
    { type: "reaction", chosen: "train", conditions: ["rainy"], lines: ["thankfully lrt is still available"] },
    { type: "reaction", chosen: "car", conditions: ["poor"], lines: ["that grab ate my whole week's baon"] },
    { type: "reaction", turn: 4, lines: ["do i still have time to play after reqs?"] },

    // ----- reactions: rides -----
    {
      type: "reaction",
      chosen: "jeep",
      lines: [
        "sabit na naman, pero at least may discount",
        "wanna hear a joke? did you know if you run in front of a jeep you'll get tired but if you run behind you'll get exhausted?",
        "~~dug dug dug dug dudududug~~",
        "bayad po!",
      ],
    },
    { type: "reaction", chosen: "train", lines: ["sardinas, pero at least aircon", "*beep*"] },
    { type: "reaction", chosen: "motor", lines: ["angkas lang, kapit sa bag", "boss, di mo kailangang patalbugin yung motor sa lahat ng manhole."] },
    { type: "reaction", chosen: "car", lines: ["grab? sosyal. hindi na mauulit 'to"] },
    { type: "reaction", chosen: "walk", lines: ["lakad lang, tipid sa baon", "no thoughts. head empty.", "*humming a random tune~*"] },
    { type: "reaction", chosen: "tricycle", lines: ["trike hanggang gate, ayos"] },

    // ----- reactions: any -----
    { type: "reaction", lines: ["one step closer sa school", "kaya pa naman"] },

    // ----- thoughts -----
    { type: "thought", lines: ["may quiz pala ako today", "did i even do the homework?", "gutom na ako, wala pang baon", "phone's at 12%. sige lang"] },
    { type: "thought", conditions: ["golden-child"], lines: ["kailangan perfect ulit sa exam"] },
    { type: "thought", offered: "train", conditions: ["rainy"], lines: ["train na lang, baha sa labas"] },
    { type: "thought", offered: "car", lines: ["grab? ...hindi kaya ng baon"] },
    { type: "thought", lines: ["students get a 20% fare discount on public transport by law"], source: SRC.studentDiscount },
    { type: "thought", lines: ["the lrt-1 opened in 1984, the first light rail line in southeast asia"], source: SRC.lrt1 },
  ],

  Worker: [
    // ----- reactions: events -----
    {
      type: "reaction",
      event: "Traffic Congestion",
      lines: ["edsa traffic. there goes my clock-in", "nothing new.", "traffic na naman!"],
    },
    { type: "reaction", event: "Traffic Congestion", lines: ["over 200,000 km of roads in the philippines and traffic is here?!"], source: SRC.roads },
    { type: "reaction", event: "Station Queue", lines: ["this queue is longer than my meetings"] },
    { type: "reaction", event: "Road Obstruction / Flood", lines: ["baha again. sana work from home na lang"] },
    { type: "reaction", event: "Track Fault / Station Power Outage", lines: ["train's down. message the boss, late ako"] },
    { type: "reaction", event: "Clear Traffic Flow", lines: ["clear roads? i might actually be early"] },
    { type: "reaction", event: "Fare Surcharge", chosen: "car", lines: ["omg its so much more expensive"] },
    { type: "reaction", event: "Fare Surcharge", lines: ["surge pricing, in this economy?"] },

    // ----- reactions: situations -----
    { type: "reaction", chosen: "walk", conditions: ["sunny"], lines: ["pawis na polo ko bago pa mag-9"] },
    { type: "reaction", chosen: "tricycle", conditions: ["rainy"], lines: ["the trike's plastic cover isn't covering me at all"] },
    { type: "reaction", chosen: "tricycle", conditions: ["motion-sickness"], lines: ["the trike swerved and so did my stomach"] },
    { type: "reaction", chosen: "car", conditions: ["poor"], lines: ["that fare was half my budget for the day"] },
    { type: "reaction", turn: 6, lines: ["over two hours of traffic? welcome to metro manila."] },

    // ----- reactions: rides -----
    {
      type: "reaction",
      chosen: "jeep",
      lines: [
        "bayad po, isa lang. pakiabot",
        "para po!",
        "did i bring a face mask…? the smoke blasted in my face.",
        "potek na speaker na iyan. anlakas!",
      ],
    },
    {
      type: "reaction",
      chosen: "train",
      lines: [
        "standing the whole way. normal day",
        "80% of air pollution is from vehicles right… ? or was it 70%?",
        "*beep*",
        "ayaw gumana ng card ko…",
      ],
    },
    { type: "reaction", chosen: "motor", lines: ["angkas is fast. sulit sa oras"] },
    { type: "reaction", chosen: "car", lines: ["nakatulog ako sa biyahe. worth it"] },
    {
      type: "reaction",
      chosen: "walk",
      lines: ["lakad muna, tipid for the bills", "i'm getting too old for this.", "well, at least i saved money.", "gonna get my steps in."],
    },
    { type: "reaction", chosen: "tricycle", lines: ["trike na lang, pagod na paa ko"] },

    // ----- reactions: any -----
    {
      type: "reaction",
      lines: ["one step closer to the office", "okay, next.", "i could have earned so much more instead of spending it on this."],
    },

    // ----- thoughts -----
    { type: "thought", lines: ["late na naman ba ako?", "did i lock the door?", "i need coffee"] },
    { type: "thought", conditions: ["stressful"], lines: ["still not ready to face work today"] },
    { type: "thought", conditions: ["provider"], lines: ["sweldo pa lang, ubos na"] },
    { type: "thought", offered: "walk", conditions: ["sunny"], lines: ["walking in this heat? no thanks"] },
    { type: "thought", offered: "motor", lines: ["please don't let my driver be a kamote."] },
    { type: "thought", conditions: ["fear-of-motorcycles"], lines: ["no motorcycles for me. please"] },
    { type: "thought", lines: ["edsa stands for epifanio de los santos avenue"], source: SRC.edsa },
    { type: "thought", lines: ["jeepneys began as surplus us army jeeps left after world war ii"], source: SRC.jeepney },
  ],

  PWD: [
    // ----- reactions: events -----
    {
      type: "reaction",
      event: "Traffic Congestion",
      lines: ["stuck in traffic. at least i'm seated", "even when i'm not walking, i'm still losing time.", "another delay. nothing new."],
    },
    {
      type: "reaction",
      event: "Station Queue",
      lines: ["may priority lane sana. wala pala", "crowded platforms and train entrances? not exactly pwd-friendly."],
    },
    { type: "reaction", event: "Road Obstruction / Flood", lines: ["the sidewalk's flooded. walang daanan", "so much for independent commuting."] },
    {
      type: "reaction",
      event: "Track Fault / Station Power Outage",
      lines: [
        "train's down, and now the stairs again",
        "of course. the one thing i need is out of service.",
        "accessible daw? for whom, exactly?",
        "i shouldn't have to ask for assistance just to get through a station.",
      ],
    },
    {
      type: "reaction",
      event: "Track Fault / Station Power Outage",
      lines: ["did you know that broken elevators can force wheelchair users to take longer alternative routes just to reach a train platform?"],
      source: SRC.stepFree,
    },
    { type: "reaction", event: "Clear Traffic Flow", lines: ["clear road. a rare easy day"] },
    { type: "reaction", event: "Fare Surcharge", lines: ["even with my discount, ang mahal pa rin"] },

    // ----- reactions: situations -----
    { type: "reaction", chosen: "walk", conditions: ["sunny"], lines: ["the heat makes every step heavier"] },
    { type: "reaction", chosen: "walk", conditions: ["rainy"], lines: ["slippery sidewalks. one step at a time"] },
    { type: "reaction", chosen: "train", conditions: ["rainy"], lines: ["buti na lang may train"] },
    { type: "reaction", chosen: "tricycle", conditions: ["motion-sickness"], lines: ["the trike's bumps hit me twice as hard"] },
    {
      type: "reaction",
      low: "energy",
      lines: [
        "i need a break. i'm running out of energy.",
        "i just wanted to get to class. why does commuting take so much out of me?",
        "one more obstacle and i'm calling it a day.",
      ],
    },
    {
      type: "reaction",
      low: "money",
      lines: ["there goes my allowance. goodbye, lunch money.", "student budget versus transportation expenses. what a battle."],
    },
    { type: "reaction", turn: 6, lines: ["over two hours of commuting? i could've finished an entire semester's worth of readings."] },

    // ----- reactions: rides -----
    {
      type: "reaction",
      chosen: "jeep",
      lines: ["the step up the jeep is always too high", "kuya, dahan-dahan lang po!", "kuya, hindi pa po ako nakakaayos!", "sana all may accessible entrance."],
    },
    {
      type: "reaction",
      chosen: "jeep",
      lines: ["did you know that traditional jeepneys have high steps and narrow entrances that can make boarding difficult for pwds?"],
      source: SRC.stepFree,
    },
    {
      type: "reaction",
      chosen: "train",
      lines: ["someone gave me their seat. salamat po", "faith in humanity restored. at least for today.", "priority seating isn't just a suggestion, you know."],
    },
    {
      type: "reaction",
      chosen: "train",
      lines: ["did you know that tactile paving helps visually impaired commuters navigate train stations?"],
      source: SRC.tactile,
    },
    {
      type: "reaction",
      chosen: "walk",
      lines: [
        "slowly but surely",
        "a few steps for you might be a whole obstacle course for someone else.",
        "the destination is near. the accessible route, apparently, isn't.",
        "why does crossing the street feel like an entire workout?",
        "a footbridge without an accessible alternative? that's a long way around.",
        "uneven sidewalks and potholes make every step harder.",
      ],
    },
    {
      type: "reaction",
      chosen: "walk",
      lines: ["did you know that utility poles and other obstructions can make sidewalks inaccessible for pwds?"],
      source: SRC.sidewalks,
    },
    {
      type: "reaction",
      chosen: "walk",
      lines: ["did you know that some footbridges have no elevators or ramps? guess accessibility wasn't part of the design."],
      source: SRC.footbridge,
    },
    { type: "reaction", chosen: "motor", lines: ["holding on tight the whole way"] },
    { type: "reaction", chosen: "car", lines: ["door to door. sulit for my legs"] },
    { type: "reaction", chosen: "tricycle", lines: ["the driver waited for me. ang bait"] },
    // Bus is never offered; these wait until it returns.
    { type: "reaction", chosen: "bus", lines: ["at least buses have designated pwd seats. sana available."] },

    // ----- reactions: any -----
    {
      type: "reaction",
      lines: [
        "made it through",
        "one more stretch",
        "~~beep beep, excuse me po, pwd commuter coming through!~~",
        "can i get a little space, please?",
        "a little consideration goes a long way. thank you!",
        "a little more space would make a huge difference.",
        "i could've saved so much energy if this route were actually accessible.",
        "at least my pwd discount helps lighten the financial burden.",
      ],
    },
    {
      type: "reaction",
      lines: ["did you know that accessibility isn't just about ramps? the entire journey needs to be accessible."],
      source: SRC.wholeJourney,
    },

    // ----- thoughts -----
    {
      type: "thought",
      lines: [
        "sana may priority seat",
        "i'll take my time",
        "dala ko ba ang pwd id ko?",
        "is this route actually accessible, or am i just being optimistic?",
        "the cheapest option isn't always the easiest one.",
        "i'd rather take a longer accessible route than struggle through a shorter inaccessible one.",
        "getting there is one thing. getting there without exhausting myself is another.",
      ],
    },
    { type: "thought", conditions: ["strained"], lines: ["no one to fetch me again today"] },
    { type: "thought", offered: "train", lines: ["hopefully, the elevator is working today."] },
    { type: "thought", offered: "car", lines: ["car na lang kaya? mas madali"] },
    { type: "thought", lines: ["did you know that pwds are entitled to a 20% discount on public transportation fares?"], source: SRC.pwdDiscount },
    { type: "thought", lines: ["did you know that an accessible route isn't necessarily the shortest route?"], source: SRC.stepFree },
    { type: "thought", lines: ["the accessibility law (bp 344) has covered public transport since 1983"], source: SRC.accessibilityLaw },
  ],
};

// ----- picking -----

function fits(group: LineGroup, context: ChatterContext): boolean {
  if (group.offered !== undefined && !context.offered.includes(group.offered)) return false;
  if (group.conditions && !group.conditions.every((key) => context.conditions.includes(key))) return false;
  if (group.low === "energy" && context.energy > context.maxEnergy * LOW_SHARE) return false;
  if (group.low === "money" && context.money > context.startMoney * LOW_SHARE) return false;
  if (group.turn !== undefined && context.turn !== group.turn) return false;
  if (group.chosen !== undefined && group.chosen !== context.chosen) return false;
  if (group.event !== undefined) {
    const events = typeof group.event === "string" ? [group.event] : group.event;
    if (context.event === undefined || !events.includes(context.event)) return false;
  }
  return true;
}

// A reaction's level: 1 event, 2 situation, 3 everyday. The lowest level with a fitting group wins.
export function reactionLevel(group: LineGroup): number {
  if (group.event !== undefined) return 1;
  if ((group.chosen !== undefined && Boolean(group.conditions?.length)) || group.low !== undefined || group.turn !== undefined) return 2;
  return 3;
}

// Every line that could show for this bubble now, before the pick.
export function linePool(type: LineGroup["type"], context: ChatterContext): Line[] {
  const groups = (CHATTER[context.character] ?? []).filter((group) => group.type === type && fits(group, context));
  let chosenGroups = groups;
  if (type === "reaction" && groups.length > 0) {
    const best = Math.min(...groups.map(reactionLevel));
    chosenGroups = groups.filter((group) => reactionLevel(group) === best);
  }
  return chosenGroups.flatMap((group) => group.lines.map((text) => ({ text, source: group.source })));
}

// A small string hash (FNV-1a): the same seed, turn and bubble always give the same number.
function hash(text: string): number {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

// The line one bubble shows. Turn 1's thought is always the default line.
export function pickLine(type: LineGroup["type"], context: ChatterContext): Line {
  if (type === "thought" && context.turn <= 1) return { text: DEFAULT_LINE };
  const pool = linePool(type, context);
  if (pool.length === 0) return { text: DEFAULT_LINE };
  return pool[hash(`${context.seed}:${context.turn}:${type}`) % pool.length];
}
