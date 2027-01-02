import { css } from "../../styled-system/css/index.js";

export const root = css({
  position: "fixed",
  insetBlockStart: "2",
  insetInlineStart: "2",
  zIndex: "skipLink",
  p: "3",
  borderRadius: "md",
  bg: "accent",
  color: "onAccent",
  // Lets a long word break even where the layout would rather grow.
  overflowWrap: "anywhere",
  // Off screen, not hidden, so the keyboard can still reach it.
  "&:not(:focus)": { transform: "translateY(-200%)" },
});
