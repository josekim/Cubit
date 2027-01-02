import { afterEach, expect } from "vitest";
import { page } from "vitest/browser";

/** What sticks out of the screen, or has to be scrolled sideways to read. */
function tooWide() {
  const screen = document.documentElement.clientWidth;
  return [document.documentElement, ...document.body.querySelectorAll<HTMLElement>("*")]
    .filter((element) => {
      // Text only for screen readers is 1px wide on purpose.
      if (element.clientWidth <= 1) {
        return false;
      }
      const { left, right } = element.getBoundingClientRect();
      const scrolls =
        element === document.documentElement || getComputedStyle(element).overflowX !== "visible";
      return (
        left < -1 ||
        right > screen + 1 ||
        (scrolls && element.scrollWidth > element.clientWidth + 1)
      );
    })
    .map((element) => element.outerHTML.slice(0, 200));
}

function tooSmall() {
  return [...document.querySelectorAll("button, a[href], input, select, textarea")]
    .filter((element) => {
      // Pressing a checkbox's label presses the box.
      const target = element.matches("[type=checkbox]")
        ? (element.closest("label") ?? element)
        : element;
      const { width, height } = target.getBoundingClientRect();
      return width > 1 && (width < 44 || height < 44);
    })
    .map((element) => element.outerHTML.slice(0, 200));
}

// From a real surname, and too long for a line.
const LONG_NAME = "Wolfeschlegelsteinhausenbergerdorff";

// Checks every story on a small phone: as it is, with the text twice as big, and with long text. Each
// is also checked from right to left, as in Arabic.
afterEach(async () => {
  const { width, height } = { width: window.innerWidth, height: window.innerHeight };
  await page.viewport(320, 640);
  // The space that an app leaves beside its content.
  document.body.style.padding = "1rem";
  try {
    expect(matchMedia("(pointer: coarse)").matches, "this is a touch screen").toBe(true);
    const expectToFit = (what: string) => {
      expect(tooWide(), `${what}, left to right`).toEqual([]);
      document.documentElement.dir = "rtl";
      expect(tooWide(), `${what}, right to left`).toEqual([]);
      document.documentElement.removeAttribute("dir");
    };
    expectToFit("fits in 320px");
    expect(tooSmall(), "is at least 44px to tap").toEqual([]);

    document.documentElement.style.fontSize = "200%";
    expectToFit("fits with the text twice as big");
    document.documentElement.style.fontSize = "";

    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, (node) =>
      node.parentElement?.closest("script, style")
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
    );
    while (texts.nextNode()) {
      const text = texts.currentNode;
      if (text.nodeValue?.trim()) {
        text.nodeValue = `${text.nodeValue} ${LONG_NAME}`;
      }
    }
    expectToFit("fits with long text");
    document.documentElement.style.fontSize = "200%";
    expectToFit("fits with long text that is twice as big");
  } finally {
    document.body.style.padding = "";
    document.documentElement.style.fontSize = "";
    document.documentElement.removeAttribute("dir");
    await page.viewport(width, height);
  }
});
