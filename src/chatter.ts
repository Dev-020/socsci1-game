// What the commuter says (#010): a thought on the turn screen and a reaction
// on the result screen. And the epilogue (#017): the story of how the run
// ended, told before the run results. Display only: nothing here changes the
// game, and the pick uses its own hash, never the game's rolls.
//
// Lines are grouped by character, so each one speaks in their own voice.
// To add a line, find the group for the situation and add it to `lines`,
// or add a group. Every field but `type` and `lines` is optional (epilogues
// also need `outcome`); a field left out means "any".

import type { Outcome } from "./game.js";

// How much energy or money is left, as a share of the run's max energy or starting money.
// zero: none; low: 25% or less; some: 26-60%; plenty: 61-89%; barely (barely touched): 90-99%; untouched: 100%.
export type Band = "zero" | "low" | "some" | "plenty" | "barely" | "untouched";
// How far is left of the whole trip (losses only). near: 25% or less; half: 26-60%; far: over 60%.
export type Distance = "near" | "half" | "far";
// How many turns the run took. quick: 1-2; usual: 3-4; long: 5 or more.
export type Turns = "quick" | "usual" | "long";
// How many bad events the run hit (every event but Clear Traffic Flow). none: 0; some: 1-2; many: 3 or more.
export type BadEvents = "none" | "some" | "many";

export interface LineGroup {
  type: "thought" | "reaction" | "epilogue"; // turn screen bubble, result screen strip, end of the run

  // All types.
  conditions?: string[]; // starting-condition option keys (weather included); every one must be in the run

  // Thoughts and reactions.
  offered?: string; // a ride key among this turn's rides
  low?: "energy" | "money"; // only when that meter is low (see LOW_SHARE)
  turn?: number; // only on this turn, said once (turns stand in for time, which the game doesn't track)

  // Reactions only.
  chosen?: string; // the ride key just taken
  event?: string | string[]; // the event's name as in EVENTS; a list means any of them

  // Epilogues only. `outcome` is required; a list means any of them.
  outcome?: Outcome; // "WIN", "BURNOUT" or "STRANDED"
  energy?: Band | Band[]; // energy left (a burnout always has zero)
  money?: Band | Band[]; // money left (stranded always has little)
  distance?: Distance | Distance[]; // distance left (losses only; a win has none)
  turns?: Turns | Turns[]; // how many turns the run took
  rode?: string | string[]; // a ride taken at least once in the run
  mostly?: string | string[]; // a ride taken in at least half the turns, and 2 or more times
  last?: string | string[]; // the ride that ended the run
  hit?: string | string[]; // an event's name that happened at least once in the run
  bad?: BadEvents | BadEvents[]; // how many bad events the run hit

  lines: string[];
  source?: string; // thoughts and reactions only: a real-world claim's source; shows a "learn more..." link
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

// One turn of the run, as the screens remember it (the game itself doesn't keep it).
export interface RunStep {
  ride: string; // the ride key taken
  event?: string; // the event's name, if one happened
}

export interface EpilogueContext {
  character: string; // the character's name in CHARACTERS
  seed: number;
  outcome: Outcome;
  conditions: string[]; // the run's condition option keys
  energy: number;
  maxEnergy: number;
  money: number;
  startMoney: number; // money at the start of the run, after the conditions
  distanceLeft: number;
  totalDistance: number;
  log: RunStep[]; // every turn played, in order
}

// What the epilogue says if a character has no line for an outcome.
export const EPILOGUE_DEFAULTS: Record<Outcome, string> = {
  WIN: "you have reached your destination.",
  BURNOUT: "energy depleted. you are too tired to continue.",
  STRANDED: "not enough energy and money to reach the destination.",
};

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
    { type: "reaction", chosen: "walk", conditions: ["sunny"], lines: ["it's so hot tho. haggard na ako bago mag-class"] },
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

    // ===== epilogues: win =====
    { type: "epilogue", outcome: "WIN", lines: ["despite everything that happened, you still made it.", "in the end, you are still you"] },
    // ----- energy and money left -----
    {
      type: "epilogue",
      outcome: "WIN",
      energy: "zero",
      money: ["zero", "low"],
      lines: ["the world took everything from you, and yet you still stand. rest now, the day has just started."],
    },
    { type: "epilogue", outcome: "WIN", energy: "zero", lines: ["sacrificed energy to make it. you ended up sleeping in the bathroom stall"] },
    { type: "epilogue", outcome: "WIN", energy: "plenty", lines: ["made it with enough energy to last the day."] },
    { type: "epilogue", outcome: "WIN", money: ["zero", "low"], lines: ["you made it, but your allowance didn't. lunch today is free soup from the canteen."] },
    { type: "epilogue", outcome: "WIN", money: "plenty", lines: ["you made it with most of your money left. you won't go hungry during lunch."] },
    // ----- special: kept 90% or more -----
    { type: "epilogue", outcome: "WIN", energy: ["barely", "untouched"], lines: ["the eepiness was chasing you but you were faster."] },
    { type: "epilogue", outcome: "WIN", money: "barely", lines: ["fortune favors you. make good use of your plentiful bounty."] },
    // ----- history -----
    { type: "epilogue", outcome: "WIN", mostly: "train", lines: ["the train carried you most of the way. crowded, but it got you there."] },
    { type: "epilogue", outcome: "WIN", turns: "long", lines: ["it took forever, but you made it. maybe the teacher will let it slide this time."] },
    { type: "epilogue", outcome: "WIN", bad: "none", lines: ["no traffic, no delays, nothing went wrong. the day is so ordinary it's kind of special."] },
    {
      type: "epilogue",
      outcome: "WIN",
      bad: "many",
      lines: ["traffic, queues and everything else, and you still made it. you've earned this seat in your class."],
    },
    { type: "epilogue", outcome: "WIN", conditions: ["golden-child"], lines: ["you made it on time. your parents would expect nothing less, and you know it."] },

    // ===== epilogues: burnout =====
    { type: "epilogue", outcome: "BURNOUT", lines: ["you couldn't go any further. maybe today is a sick day after all."] },
    // ----- money and distance left -----
    { type: "epilogue", outcome: "BURNOUT", distance: "near", lines: ["you've tried so hard and got so far, but in the end it doesn't even matter."] },
    { type: "epilogue", outcome: "BURNOUT", distance: "far", lines: ["you barely left home before your body gave up. some days just aren't meant to happen."] },
    {
      type: "epilogue",
      outcome: "BURNOUT",
      money: "plenty",
      distance: ["half", "far"],
      lines: ["your allowance is still there, but your legs aren't moving. money can't carry you the rest of the way."],
    },
    // ----- special: kept 90% or more -----
    {
      type: "epilogue",
      outcome: "BURNOUT",
      money: "untouched",
      lines: ["you are now the money miser. you choose to break first before a single peso is spent"],
    },
    { type: "epilogue", outcome: "BURNOUT", money: "barely", lines: ["you saved almost every peso, and it cost you everything."] },
    // ----- history -----
    { type: "epilogue", outcome: "BURNOUT", last: "walk", lines: ["one more walk was one walk too many. you sat down on the curb and stayed there."] },
    { type: "epilogue", outcome: "BURNOUT", bad: "many", lines: ["everything that could go wrong did. you're going home to sleep it off."] },
    { type: "epilogue", outcome: "BURNOUT", conditions: ["rainy"], lines: ["soaked, tired and nowhere near school."] },

    // ===== epilogues: stranded =====
    { type: "epilogue", outcome: "STRANDED", lines: ["now, can you even go home at this rate?"] },
    // ----- energy and distance left -----
    { type: "epilogue", outcome: "STRANDED", distance: "near", lines: ["school is so close, but you can't afford the last stretch."] },
    // ----- special: kept 90% or more -----
    {
      type: "epilogue",
      outcome: "STRANDED",
      energy: ["barely", "untouched"],
      lines: ["all that money just to spend it all and still not make it. some things are truly not meant to be."],
    },
    // ----- history -----
    { type: "epilogue", outcome: "STRANDED", last: "car", lines: ["that car ride took everything. now you're stuck, wondering if it was worth it."] },
    { type: "epilogue", outcome: "STRANDED", conditions: ["poor"], lines: ["your allowance was never enough for this. you're stuck, counting pesos that don't add up."] },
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
    { type: "reaction", event: "Fare Surcharge", chosen: "car", lines: ["omg it's so much more expensive"] },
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

    // ===== epilogues: win =====
    {
      type: "epilogue",
      outcome: "WIN",
      lines: ["you clocked in. another day, another commute survived.", "you made it to the office. now the actual work begins."],
    },
    // ----- energy and money left -----
    { type: "epilogue", outcome: "WIN", energy: "zero", lines: ["you made it to your desk and stared at the screen for an hour. coffee, please."] },
    { type: "epilogue", outcome: "WIN", energy: "plenty", lines: ["you walked in fresh and ready. your boss almost doesn't recognise you."] },
    {
      type: "epilogue",
      outcome: "WIN",
      money: ["zero", "low"],
      lines: ["you made it, but the fare ate into this week's budget. payday can't come soon enough."],
    },
    // ----- special: kept 90% or more -----
    {
      type: "epilogue",
      outcome: "WIN",
      energy: "untouched",
      lines: ["door to door without lifting a finger. you arrive as fresh as when you left. it only cost you a fortune."],
    },
    { type: "epilogue", outcome: "WIN", energy: "barely", lines: ["you barely felt the commute today. you're ready to take on the whole inbox."] },
    { type: "epilogue", outcome: "WIN", money: "barely", lines: ["you made it and your wallet barely noticed. that's a first."] },
    // ----- history -----
    { type: "epilogue", outcome: "WIN", turns: "quick", lines: ["in and out of traffic in no time. you're early for once. don't get used to it."] },
    { type: "epilogue", outcome: "WIN", mostly: "car", lines: ["you rode in comfort the whole way. your wallet will feel that later."] },
    { type: "epilogue", outcome: "WIN", mostly: "train", lines: ["packed like sardines on the train, but you're here, and on time."] },
    { type: "epilogue", outcome: "WIN", bad: "none", lines: ["clear roads the whole way. you'll be telling your officemates about this one."] },
    { type: "epilogue", outcome: "WIN", conditions: ["provider"], lines: ["you made it. every peso saved on the way goes home to the family."] },
    {
      type: "epilogue",
      outcome: "WIN",
      money: ["zero", "low"],
      conditions: ["provider"],
      lines: ["you made it, but the fares took money meant for home. you'll skip lunch to make it up."],
    },
    { type: "epilogue", outcome: "WIN", conditions: ["stressful"], lines: ["you made it to work. now you just have to survive the rest of the day."] },

    // ===== epilogues: burnout =====
    { type: "epilogue", outcome: "BURNOUT", lines: ["you're done. you text your boss you're sick, and it isn't even a lie."] },
    // ----- money and distance left -----
    {
      type: "epilogue",
      outcome: "BURNOUT",
      money: "plenty",
      lines: ["your wallet is still full, but you're running on empty. some things money can't buy."],
    },
    { type: "epilogue", outcome: "BURNOUT", distance: "near", lines: ["the office is just down the road, but you can't take another step."] },
    { type: "epilogue", outcome: "BURNOUT", distance: "far", lines: ["you barely got anywhere before giving up. work from home, if only they'd let you."] },
    // ----- special: kept 90% or more -----
    { type: "epilogue", outcome: "BURNOUT", money: "untouched", lines: ["you didn't spend a peso to get to work. you didn't get to work, either."] },
    { type: "epilogue", outcome: "BURNOUT", money: "barely", lines: ["you saved on fare and paid with your legs instead. the office is still far away."] },
    // ----- history -----
    { type: "epilogue", outcome: "BURNOUT", last: "walk", lines: ["you thought you'd save on fare by walking. your body sent the bill instead."] },
    { type: "epilogue", outcome: "BURNOUT", conditions: ["rainy"], lines: ["wet, tired and nowhere near the office. today is a write-off."] },

    // ===== epilogues: stranded =====
    { type: "epilogue", outcome: "STRANDED", lines: ["no money for the fare, no strength to walk. you're stuck, and payday is days away."] },
    // ----- energy and distance left -----
    { type: "epilogue", outcome: "STRANDED", distance: "near", lines: ["you can see the office from here, but your wallet says no."] },
    // ----- history -----
    { type: "epilogue", outcome: "STRANDED", mostly: "car", lines: ["all those comfortable rides added up. now you can't afford even a jeepney."] },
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

    // ===== epilogues: win =====
    {
      type: "epilogue",
      outcome: "WIN",
      lines: ["you made it to class. every step was harder than it should be, but you're here.", "you made it. nobody else in class knows what it took."],
    },
    // ----- energy and money left -----
    {
      type: "epilogue",
      outcome: "WIN",
      energy: "zero",
      lines: ["you made it, but there's nothing left in you for the lecture. you'll read the notes later."],
    },
    {
      type: "epilogue",
      outcome: "WIN",
      energy: "zero",
      money: ["zero", "low"],
      lines: ["you made it, exhausted and nearly broke. getting to class shouldn't cost this much."],
    },
    { type: "epilogue", outcome: "WIN", energy: ["some", "plenty"], lines: ["an easy day for once. you made it with some energy to spare."] },
    { type: "epilogue", outcome: "WIN", money: ["zero", "low"], lines: ["even with your discount, the fares added up. lunch will have to wait."] },
    // ----- special: kept 90% or more -----
    { type: "epilogue", outcome: "WIN", energy: ["barely", "untouched"], lines: ["you got to class feeling fine. it's what every day should feel like."] },
    // ----- history -----
    {
      type: "epilogue",
      outcome: "WIN",
      mostly: "train",
      lines: ["the elevators worked today, and the train carried you most of the way. a good day."],
    },
    {
      type: "epilogue",
      outcome: "WIN",
      bad: "none",
      lines: ["no delays, no broken elevators, nothing in the way. if only every day were like this."],
    },
    { type: "epilogue", outcome: "WIN", conditions: ["happy"], lines: ["you made it. your family will want to hear all about it tonight."] },

    // ===== epilogues: burnout =====
    { type: "epilogue", outcome: "BURNOUT", lines: ["your body said stop. you'll have to ask for an excuse letter again."] },
    // ----- money and distance left -----
    {
      type: "epilogue",
      outcome: "BURNOUT",
      distance: "near",
      lines: ["you were so close, but the last stretch had no ramp, no elevator, no way through."],
    },
    { type: "epilogue", outcome: "BURNOUT", distance: "far", lines: ["you couldn't go any further. the city wasn't built for you today."] },
    {
      type: "epilogue",
      outcome: "BURNOUT",
      money: "plenty",
      distance: ["half", "far"],
      lines: ["you still had money for fares, but no energy left to reach them. accessible rides would've helped."],
    },
    // ----- special: kept 90% or more -----
    {
      type: "epilogue",
      outcome: "BURNOUT",
      money: ["barely", "untouched"],
      lines: ["you tried to save your allowance by walking. the sidewalks had other plans."],
    },
    // ----- history -----
    { type: "epilogue", outcome: "BURNOUT", last: "walk", lines: ["broken sidewalks and endless steps took everything you had."] },
    { type: "epilogue", outcome: "BURNOUT", last: "train", lines: ["the stairs at the station were the last straw. you turn back home."] },
    {
      type: "epilogue",
      outcome: "BURNOUT",
      hit: "Track Fault / Station Power Outage",
      lines: ["a broken train and a broken elevator. you didn't stand a chance today."],
    },
    { type: "epilogue", outcome: "BURNOUT", conditions: ["strained"], lines: ["no one is coming to pick you up. you wait, too tired to move."] },

    // ===== epilogues: stranded =====
    { type: "epilogue", outcome: "STRANDED", lines: ["your money's gone, and walking further isn't an option. you're stuck."] },
    // ----- energy and distance left -----
    {
      type: "epilogue",
      outcome: "STRANDED",
      distance: "near",
      lines: ["so close to school, but you can't afford the last ride, and you can't walk it."],
    },
    // ----- special: kept 90% or more -----
    {
      type: "epilogue",
      outcome: "STRANDED",
      energy: ["barely", "untouched"],
      lines: ["that ride was easy on your body and hard on your wallet. you're fine, just stuck."],
    },
    // ----- history -----
    {
      type: "epilogue",
      outcome: "STRANDED",
      last: ["car", "motor"],
      lines: ["that ride was easier on your body, but not your wallet. now you're stranded."],
    },
    { type: "epilogue", outcome: "STRANDED", conditions: ["poor"], lines: ["your allowance was never going to cover this. you call home for help."] },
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
export function pickLine(type: "thought" | "reaction", context: ChatterContext): Line {
  if (type === "thought" && context.turn <= 1) return { text: DEFAULT_LINE };
  const pool = linePool(type, context);
  if (pool.length === 0) return { text: DEFAULT_LINE };
  return pool[hash(`${context.seed}:${context.turn}:${type}`) % pool.length];
}

// ----- the epilogue -----

// Energy or money left, as a band. `full` is the run's max energy or starting money.
export function shareBand(left: number, full: number): Band {
  if (left <= 0 || full <= 0) return "zero";
  const share = left / full;
  if (share >= 1) return "untouched";
  if (share >= 0.9) return "barely";
  if (share > 0.6) return "plenty";
  if (share > LOW_SHARE) return "some";
  return "low";
}

export function distanceBand(left: number, total: number): Distance {
  const share = left / total;
  if (share <= 0.25) return "near";
  if (share <= 0.6) return "half";
  return "far";
}

export function turnsBand(turns: number): Turns {
  if (turns <= 2) return "quick";
  if (turns <= 4) return "usual";
  return "long";
}

export function badBand(count: number): BadEvents {
  if (count === 0) return "none";
  if (count <= 2) return "some";
  return "many";
}

// Everything an epilogue group can ask about the run, worked out once.
interface RunFacts {
  energy: Band;
  money: Band;
  distance: Distance | null; // null on a win
  turns: Turns;
  rode: string[];
  mostly: string[];
  last: string | null;
  hit: string[];
  bad: BadEvents;
}

function runFacts(context: EpilogueContext): RunFacts {
  const { log } = context;
  const counts: Record<string, number> = {};
  for (const step of log) counts[step.ride] = (counts[step.ride] ?? 0) + 1;
  const events = log.flatMap((step) => (step.event ? [step.event] : []));
  return {
    energy: shareBand(context.energy, context.maxEnergy),
    money: shareBand(context.money, context.startMoney),
    distance: context.outcome === "WIN" ? null : distanceBand(context.distanceLeft, context.totalDistance),
    turns: turnsBand(log.length),
    rode: Object.keys(counts),
    mostly: Object.keys(counts).filter((ride) => counts[ride] >= 2 && counts[ride] * 2 >= log.length),
    last: log.length > 0 ? log[log.length - 1].ride : null,
    hit: events,
    bad: badBand(events.filter((name) => BAD_EVENTS.includes(name)).length),
  };
}

const list = <T>(value: T | T[]): T[] => (Array.isArray(value) ? value : [value]);

function fitsEpilogue(group: LineGroup, context: EpilogueContext, facts: RunFacts): boolean {
  if (group.type !== "epilogue" || group.outcome !== context.outcome) return false;
  if (group.conditions && !group.conditions.every((key) => context.conditions.includes(key))) return false;
  if (group.energy !== undefined && !list(group.energy).includes(facts.energy)) return false;
  if (group.money !== undefined && !list(group.money).includes(facts.money)) return false;
  if (group.distance !== undefined && (facts.distance === null || !list(group.distance).includes(facts.distance))) return false;
  if (group.turns !== undefined && !list(group.turns).includes(facts.turns)) return false;
  if (group.rode !== undefined && !list(group.rode).some((ride) => facts.rode.includes(ride))) return false;
  if (group.mostly !== undefined && !list(group.mostly).some((ride) => facts.mostly.includes(ride))) return false;
  if (group.last !== undefined && (facts.last === null || !list(group.last).includes(facts.last))) return false;
  if (group.hit !== undefined && !list(group.hit).some((name) => facts.hit.includes(name))) return false;
  if (group.bad !== undefined && !list(group.bad).includes(facts.bad)) return false;
  return true;
}

// An epilogue group's score: one point per field it sets besides `outcome`,
// and one per condition it lists. Special bands (barely, untouched) count the same.
export function epilogueScore(group: LineGroup): number {
  const fields = [group.energy, group.money, group.distance, group.turns, group.rode, group.mostly, group.last, group.hit, group.bad];
  return fields.filter((field) => field !== undefined).length + (group.conditions?.length ?? 0);
}

// Every line the epilogue could show for this run: the fitting groups with the top score, pooled.
export function epiloguePool(context: EpilogueContext): string[] {
  const facts = runFacts(context);
  const groups = (CHATTER[context.character] ?? []).filter((group) => fitsEpilogue(group, context, facts));
  if (groups.length === 0) return [];
  const best = Math.max(...groups.map(epilogueScore));
  return groups.filter((group) => epilogueScore(group) === best).flatMap((group) => group.lines);
}

// The epilogue for this run. The same seed played the same way always gives the same line.
export function pickEpilogue(context: EpilogueContext): string {
  const pool = epiloguePool(context);
  if (pool.length === 0) return EPILOGUE_DEFAULTS[context.outcome];
  return pool[hash(`${context.seed}:${context.log.length}:epilogue`) % pool.length];
}
