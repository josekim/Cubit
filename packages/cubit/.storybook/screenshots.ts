import { afterEach, expect } from "vitest";

// Compares every story with its saved screenshot, as it looks after its `play` function.
afterEach(async ({ task }) => {
  await document.fonts.ready;
  const scheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  // Only as tall as the story, with room for focus rings. A dialog covers the whole window.
  const style = document.createElement("style");
  style.textContent = document.querySelector("[role=dialog]")
    ? "html { height: 100vh !important; overflow: hidden }"
    : `html { height: auto !important; min-height: 96px !important; padding: 16px !important }
       body { height: auto !important; min-height: 0 !important }`;
  document.head.append(style);
  try {
    // When another window takes the keyboard, focus rings disappear. Better no screenshot than a wrong one.
    if (document.activeElement !== document.body && !document.querySelector(":focus")) {
      throw new Error("The window lost keyboard focus, so focus rings don't show.");
    }
    await expect(document.documentElement).toMatchScreenshot(`${task.name}-${scheme}`);
  } finally {
    style.remove();
  }
});
