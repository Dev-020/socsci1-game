// The flickering grid on the page backdrop (#024), behind every page but the
// plain version. Display only. Its random numbers come from the game's
// seededRoll, which keeps no state, so the grid can never change a run.
// Colour, sizes, opacity and timing are tokens in base.css.

import { seededRoll } from "./game.js";
import { entropySeed, seedFromLink } from "./format.js";

// The grid's purpose numbers start here, well clear of the game's (1-7).
const GRID_PURPOSE = 1000;
// Sizes are in wireframe units: one 1920th of the window's longer side.
const WIREFRAME_WIDTH = 1920;

interface GridTokens {
  color: string;
  square: number; // wireframe units
  gap: number; // wireframe units
  maxOpacity: number;
  flicker: number; // chance per second that a square changes
  tickMs: number;
}

interface Grid {
  cols: number;
  rows: number;
  step: number; // device pixels from one square to the next
  size: number; // a square's side, in device pixels
  opacity: Float32Array;
  perTick: number; // squares picked on each tick
}

function readTokens(): GridTokens {
  const style = getComputedStyle(document.documentElement);
  const value = (name: string): string => style.getPropertyValue(name).trim();
  const tick = value("--motion-backdrop-grid-tick");
  return {
    color: value("--color-surface-backdrop-grid"),
    square: parseFloat(value("--size-backdrop-grid-square")),
    gap: parseFloat(value("--space-backdrop-grid-gap")),
    maxOpacity: parseFloat(value("--opacity-backdrop-grid-max")),
    flicker: parseFloat(value("--motion-backdrop-grid-flicker")),
    tickMs: tick.endsWith("ms") ? parseFloat(tick) : parseFloat(tick) * 1000,
  };
}

export function startBackdropGrid(): void {
  const canvas = document.createElement("canvas");
  canvas.className = "backdrop-grid";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const tokens = readTokens();
  const seed = seedFromLink() ?? entropySeed();
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let grid: Grid | null = null;
  let tick = 0;
  let lastTick = 0; // time of the last tick; 0 until the first frame
  let frame = 0; // the pending animation frame, 0 when none

  const drawSquare = (g: Grid, i: number): void => {
    const x = (i % g.cols) * g.step;
    const y = Math.floor(i / g.cols) * g.step;
    ctx.clearRect(x, y, g.size, g.size);
    ctx.globalAlpha = g.opacity[i];
    ctx.fillRect(x, y, g.size, g.size);
  };

  // Sizes the canvas to the window and draws the whole grid at tick 0.
  const build = (): void => {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    // Whole device pixels keep the squares crisp and evenly spaced.
    const unit = (Math.max(width, height) / WIREFRAME_WIDTH) * dpr;
    const size = Math.max(1, Math.round(tokens.square * unit));
    const step = size + Math.max(0, Math.round(tokens.gap * unit));
    const cols = Math.ceil(canvas.width / step);
    const rows = Math.ceil(canvas.height / step);
    const count = cols * rows;
    const opacity = new Float32Array(count);
    for (let i = 0; i < count; i++) opacity[i] = seededRoll(seed, 0, GRID_PURPOSE + i) * tokens.maxOpacity;
    const perTick = Math.max(1, Math.round(count * tokens.flicker * (tokens.tickMs / 1000)));
    grid = { cols, rows, step, size, opacity, perTick };
    ctx.fillStyle = tokens.color; // setting the size resets the context
    for (let i = 0; i < count; i++) drawSquare(grid, i);
  };

  // One tick: pick the squares that change, give each a new opacity, redraw them.
  const flicker = (g: Grid): void => {
    tick++;
    const count = g.opacity.length;
    for (let k = 0; k < g.perTick; k++) {
      const i = Math.floor(seededRoll(seed, tick, GRID_PURPOSE + 2 * k) * count);
      g.opacity[i] = seededRoll(seed, tick, GRID_PURPOSE + 2 * k + 1) * tokens.maxOpacity;
      drawSquare(g, i);
    }
  };

  const loop = (now: number): void => {
    frame = window.requestAnimationFrame(loop);
    if (lastTick === 0) lastTick = now; // the clock starts on the first frame
    const elapsed = now - lastTick;
    if (elapsed < tokens.tickMs || !grid) return;
    // At most one tick to catch up after a hidden tab or a slow frame.
    lastTick = elapsed < 2 * tokens.tickMs ? lastTick + tokens.tickMs : now;
    flicker(grid);
  };

  const run = (): void => {
    if (still.matches) {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = 0;
    } else if (frame === 0) {
      lastTick = 0;
      frame = window.requestAnimationFrame(loop);
    }
  };

  let resizing = 0;
  window.addEventListener("resize", () => {
    if (resizing === 0) resizing = window.requestAnimationFrame(() => {
      resizing = 0;
      build();
    });
  });
  still.addEventListener("change", run);
  build();
  run();
}
