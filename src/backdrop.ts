// The flickering grid on the page backdrop (#024), behind every page but the
// plain version. Display only. Its random numbers come from the game's
// seededRoll, which keeps no state, so the grid can never change a run.
// Colour, sizes, opacities and timing are tokens in base.css.
//
// The grid is a vignette: squares next to a focus box (what the player reads)
// stay faint, and squares further out can get darker. Anything with text or
// borders on the backdrop must sit inside a focus box.

import { seededRoll } from "./game.js";
import { entropySeed, seedFromLink } from "./format.js";

// The grid's purpose numbers start here, well clear of the game's (1-7).
const GRID_PURPOSE = 1000;
// Sizes are in wireframe units: one 1920th of the window's longer side.
const WIREFRAME_WIDTH = 1920;

// A box in CSS pixels of the window. A box with infinite top and bottom
// counts sideways only (a page's text column, which scrolls).
export interface FocusBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface GridTokens {
  color: string;
  square: number; // wireframe units
  gap: number; // wireframe units
  maxOpacity: number; // highest opacity inside and next to a focus box
  maxEdge: number; // highest opacity at the end of the ramp
  minEdge: number; // lowest opacity at the end of the ramp
  ramp: number; // wireframe units from a focus box to the end of the ramp
  flicker: number; // chance per second that a square changes
  tickMs: number;
}

interface Grid {
  cols: number;
  step: number; // device pixels from one square to the next
  size: number; // a square's side, in device pixels
  low: Float32Array; // each square's lowest opacity
  high: Float32Array; // each square's highest opacity
  opacity: Float32Array;
  perTick: number; // squares picked on each tick
}

function readTokens(): GridTokens | null {
  const style = getComputedStyle(document.documentElement);
  const value = (name: string): string => style.getPropertyValue(name).trim();
  const number = (name: string): number => parseFloat(value(name));
  const tick = value("--motion-backdrop-grid-tick");
  const tokens: GridTokens = {
    color: value("--color-surface-backdrop-grid"),
    square: number("--size-backdrop-grid-square"),
    gap: number("--space-backdrop-grid-gap"),
    maxOpacity: number("--opacity-backdrop-grid-max"),
    maxEdge: number("--opacity-backdrop-grid-max-edge"),
    minEdge: number("--opacity-backdrop-grid-min-edge"),
    ramp: number("--size-backdrop-grid-vignette"),
    flicker: number("--motion-backdrop-grid-flicker"),
    tickMs: tick.endsWith("ms") ? parseFloat(tick) : parseFloat(tick) * 1000,
  };
  // A missing or broken token draws no grid at all, rather than a wrong one.
  const { color, square, gap, maxOpacity, maxEdge, minEdge, ramp, flicker, tickMs } = tokens;
  const ok =
    color !== "" &&
    [square, gap, maxOpacity, maxEdge, minEdge, ramp, flicker, tickMs].every(Number.isFinite) &&
    square > 0 && gap >= 0 && ramp >= 0 && flicker >= 0 && tickMs > 0 &&
    minEdge >= 0 && maxOpacity >= 0 && maxEdge >= minEdge && maxOpacity <= 1 && maxEdge <= 1;
  return ok ? tokens : null;
}

// 0 at the box, 1 at the end of the ramp, eased so there's no visible ring.
function easeOut(distance: number, ramp: number): number {
  if (ramp <= 0) return distance > 0 ? 1 : 0;
  const t = Math.min(1, distance / ramp);
  return t * t * (3 - 2 * t);
}

// Starts the grid. `focus` returns the focus boxes; it's called on every build
// (start, resize, fonts loaded), so it should measure the page then.
export function startBackdropGrid(focus: () => FocusBox[]): void {
  const tokens = readTokens();
  if (!tokens) return;
  const canvas = document.createElement("canvas");
  canvas.className = "backdrop-grid";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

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

  // Sizes the canvas to the window, works out each square's opacity range
  // from the focus boxes, and draws the whole grid at tick 0.
  const build = (): void => {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (canvas.width === 0 || canvas.height === 0) {
      grid = null; // nothing to draw on (a collapsed window or frame)
      return;
    }
    // Whole device pixels keep the squares crisp and evenly spaced.
    const unit = (Math.max(width, height) / WIREFRAME_WIDTH) * dpr;
    const size = Math.max(1, Math.round(tokens.square * unit));
    const step = size + Math.max(0, Math.round(tokens.gap * unit));
    const cols = Math.ceil(canvas.width / step);
    const rows = Math.ceil(canvas.height / step);
    const count = cols * rows;
    const ramp = tokens.ramp * unit;
    const boxes = focus().map((b) => ({ left: b.left * dpr, right: b.right * dpr, top: b.top * dpr, bottom: b.bottom * dpr }));
    const low = new Float32Array(count);
    const high = new Float32Array(count);
    const opacity = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const x = (i % cols) * step + size / 2;
      const y = Math.floor(i / cols) * step + size / 2;
      // Distance to the nearest focus box (0 inside one). No box: all edge.
      let distance = Infinity;
      for (const b of boxes) {
        const dx = Math.max(b.left - x, 0, x - b.right);
        const dy = Math.max(b.top - y, 0, y - b.bottom);
        distance = Math.min(distance, Math.hypot(dx, dy));
      }
      const t = easeOut(distance, ramp);
      low[i] = tokens.minEdge * t;
      high[i] = tokens.maxOpacity + (tokens.maxEdge - tokens.maxOpacity) * t;
      opacity[i] = low[i] + seededRoll(seed, 0, GRID_PURPOSE + i) * (high[i] - low[i]);
    }
    const perTick = Math.max(1, Math.round(count * tokens.flicker * (tokens.tickMs / 1000)));
    grid = { cols, step, size, low, high, opacity, perTick };
    ctx.fillStyle = tokens.color; // setting the size resets the context
    for (let i = 0; i < count; i++) drawSquare(grid, i);
  };

  // One tick: pick the squares that change, give each a new opacity in its
  // own range, and redraw only those.
  const flicker = (g: Grid): void => {
    tick++;
    const count = g.opacity.length;
    for (let k = 0; k < g.perTick; k++) {
      const i = Math.floor(seededRoll(seed, tick, GRID_PURPOSE + 2 * k) * count);
      g.opacity[i] = g.low[i] + seededRoll(seed, tick, GRID_PURPOSE + 2 * k + 1) * (g.high[i] - g.low[i]);
      drawSquare(g, i);
    }
  };

  const loop = (now: number): void => {
    frame = window.requestAnimationFrame(loop);
    if (lastTick === 0) lastTick = now; // the clock starts on the first frame
    const elapsed = now - lastTick;
    if (document.hidden || elapsed < tokens.tickMs || !grid) return;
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

  let pending = 0;
  const rebuildSoon = (): void => {
    if (pending === 0) pending = window.requestAnimationFrame(() => {
      pending = 0;
      build();
    });
  };
  window.addEventListener("resize", rebuildSoon);
  // The canvas also changes size without a window resize, when a page's
  // scrollbar appears or goes (which moves the text column too).
  new ResizeObserver(rebuildSoon).observe(canvas);
  // The focus boxes can change size once the pixel fonts load.
  document.fonts?.ready.then(rebuildSoon);
  still.addEventListener("change", run);
  build();
  run();
}

// A focus box from an element, or none when it isn't on screen.
export function boxOf(element: Element | null): FocusBox[] {
  if (!element) return [];
  const r = element.getBoundingClientRect();
  return r.width === 0 && r.height === 0 ? [] : [{ left: r.left, right: r.right, top: r.top, bottom: r.bottom }];
}

// A text column's focus box: its sides only, so it holds however the page scrolls.
export function columnOf(element: Element | null): FocusBox[] {
  return boxOf(element).map((b) => ({ ...b, top: -Infinity, bottom: Infinity }));
}
