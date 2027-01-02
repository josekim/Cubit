import { defineGlobalStyles } from "@pandacss/dev";

/**
 * Accessibility that every app gets for its own elements too, not only for Cubit's.
 * It sits in the lowest layers, so a component can restyle it.
 */
export const globalCss = defineGlobalStyles({
  ":root": {
    colorScheme: "light dark",
    // Keeps text from being blown up when a phone is turned sideways. Zoom still works.
    textSizeAdjust: "100%",
  },
  // Native scrollbars, date pickers and checkboxes follow the theme as well.
  // data-theme also works on part of a page, whose text then has to be set again too.
  "[data-theme=light]": { colorScheme: "light", color: "text" },
  "[data-theme=dark]": { colorScheme: "dark", color: "text" },

  body: {
    bg: "page",
    color: "text",
    fontFamily: "body",
    textStyle: "md",
    // Breaks a word that is wider than its line, such as a long name or email address.
    overflowWrap: "break-word",
  },

  // One focus ring for everything. An outline also shows up in Windows high contrast mode,
  // where a box-shadow would disappear.
  ":focus-visible": {
    outlineWidth: "thick",
    outlineStyle: "solid",
    outlineColor: "focus",
    outlineOffset: "[2px]",
  },

  // Keeps the focused element out from under a sticky header.
  ":target, :focus-visible": { scrollMarginBlock: "16" },

  // !important in a low layer beats everything in the layers above it.
  "@media (prefers-reduced-motion: reduce)": {
    "*, *::before, *::after": {
      // Not 0, so code that waits for an animation to end still hears about it.
      animationDuration: "0.01ms !important",
      animationIterationCount: "1 !important",
      // 0 here, though: every element transitions `all` by default, so any other value would start
      // a transition on every style change.
      transitionDuration: "0s !important",
      scrollBehavior: "auto !important",
    },
  },
});
