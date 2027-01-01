import { afterEach, expect } from "vitest";

// Compares every story with its saved screenshot, as it looks after its `play` function.
afterEach(async ({ task }) => {
  await document.fonts.ready;
  const scheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  // Only as tall as the story, with room for focus rings. A dialog covers the whole window.
  const style = document.createElement("style");
  style.textContent = document.querySelector("dialog[open]")
    ? "html { height: 100vh !important; overflow: hidden }"
    : `html { height: auto !important; min-height: 96px !important; padding: 16px !important }
       body { height: auto !important; min-height: 0 !important }`;
  document.head.append(style);
  try {
    await expect(document.documentElement).toMatchScreenshot(`${task.name}-${scheme}`);
  } finally {
    style.remove();
  }
});
