// Scene backdrops (#025): the owner's photos and clips, pixel-filtered by a local tool into
// assets/scenes/. Display only: picking a scene never touches the game's rolls.
//
// Each file is stored at one pixel per 12 px block and scaled up pixelated by the stage.
// clip  = frames side by side, each SCENE_BLOCKS wide; steps one frame at a time.
// pan   = one strip wider than the box; steps one block at a time, then back.

import { seededRoll } from "./game.js";

export interface Scene {
  id: string;
  kind: "clip" | "pan";
  width: number; // the file's width in blocks
  loop: "pingpong" | "straight"; // straight for one-way motion (traffic); pans always glide back
  // Which part of the picture shows above the panel on the play screens: 0 top, 1 bottom.
  // Leave it out for the middle (0.5).
  focusY?: number;
}

// The scene box is this many blocks wide (1476 wireframe px / 12).
export const SCENE_BLOCKS = 123;

// Before a run the weather isn't known, so title, select and conditions show one of these.
export const TITLE_SCENES: Scene[] = [
  { id: "title-1", kind: "clip", width: 3690, loop: "pingpong" }, // sleeping cat
  { id: "title-2", kind: "pan", width: 185, loop: "pingpong" }, // cat under red leaves
];

// One pool per weather option key (data.ts CONDITIONS, weather).
export const SCENES: Record<string, Scene[]> = {
  normal: [
    { id: "normal-1", kind: "clip", width: 3690, loop: "pingpong" }, // mountain view
    { id: "normal-2", kind: "clip", width: 2214, loop: "pingpong" }, // pavilion
    { id: "normal-3", kind: "clip", width: 1722, loop: "pingpong" }, // forest picnic area
    { id: "normal-4", kind: "pan", width: 185, loop: "pingpong" }, // street at dusk
  ],
  rainy: [
    { id: "rainy-1", kind: "clip", width: 3690, loop: "pingpong" }, // waiting shed in the rain
    { id: "rainy-2", kind: "clip", width: 2952, loop: "straight" }, // wet road with traffic
    { id: "rainy-3", kind: "clip", width: 3690, loop: "straight" }, // traffic, from a tricycle
  ],
  sunny: [
    { id: "sunny-1", kind: "pan", width: 185, loop: "pingpong" }, // storefront in harsh sun
    { id: "sunny-2", kind: "clip", width: 1476, loop: "pingpong" }, // park amphitheatre
    { id: "sunny-3", kind: "pan", width: 185, loop: "pingpong" }, // mountains under blue sky
    { id: "sunny-4", kind: "clip", width: 2337, loop: "pingpong" }, // cat under red leaves
  ],
};

// Purpose numbers for seededRoll, well clear of the game's (1-7) and the backdrop grid's (from 1000).
const SCENE_PURPOSE = 100000;

export function sceneFile(scene: Scene): string {
  return `assets/scenes/scene-${scene.id}.png`;
}

// How many positions the animation steps through: a clip's frames, or a pan's block offsets.
// Whole steps, at least 1, so a mistyped width can't produce an invalid steps() animation.
export function sceneSteps(scene: Scene): number {
  const steps = scene.kind === "clip" ? Math.floor(scene.width / SCENE_BLOCKS) : scene.width - SCENE_BLOCKS + 1;
  return Math.max(1, steps);
}

// The scene for a turn: the run's weather pool, shuffled once per run by the seed, then one per turn.
// seededRoll keeps no state, so this can't change the run. The same seed always shows the same scenes.
export function sceneFor(seed: number, weatherKey: string, turn: number): Scene {
  const pool = [...(SCENES[weatherKey] ?? SCENES.normal)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(seededRoll(seed, 0, SCENE_PURPOSE + i) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool[(Math.max(1, turn) - 1) % pool.length];
}

// One title scene per page load (owner's choice). Display only, never seen by a run.
export function pickTitleScene(): Scene {
  return TITLE_SCENES[Math.floor(Math.random() * TITLE_SCENES.length)];
}
