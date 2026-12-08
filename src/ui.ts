// Entry point: picks the stage screens or, with ?ui=plain, the plain ones.

import { boxOf, startBackdropGrid } from "./backdrop.js";
import { startPlainUi } from "./ui-plain.js";
import { startStageUi } from "./ui-stage.js";

const app = document.getElementById("app") as HTMLElement;
const plain = new URLSearchParams(location.search).get("ui") === "plain";

if (plain) (document.getElementById("theme") as HTMLLinkElement).href = "style.css";
document.body.classList.add(plain ? "ui-plain" : "ui-stage");

// The stage fills the whole screen, notch included, so only it asks for that.
if (!plain) {
  const viewport = document.querySelector('meta[name="viewport"]') as HTMLMetaElement;
  viewport.content = "width=device-width, initial-scale=1, viewport-fit=cover";
  const color = document.createElement("meta");
  color.name = "theme-color";
  color.content = getComputedStyle(document.body).getPropertyValue("--color-surface-backdrop").trim();
  document.head.append(color);
}

if (plain) startPlainUi(app);
else {
  startStageUi(app);
  // The plain version has no design at all, so only the stage gets the grid.
  // Its focus box is the console frame, stretched down over the footnote
  // (the only text on the backdrop), so the vignette darkens around both.
  startBackdropGrid(() =>
    boxOf(document.querySelector(".frame")).map((frame) => {
      const [note] = boxOf(document.querySelector(".footnote"));
      return note ? { ...frame, bottom: Math.max(frame.bottom, note.bottom) } : frame;
    }),
  );
}
