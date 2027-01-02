import { css } from "../../styled-system/css/index.js";

export const root = css({
  display: "flex",
  gap: "2",
  textStyle: "sm",
  color: "text",
  textAlign: "start",
  _before: {
    content: '""',
    flexShrink: "0",
    w: "dot",
    h: "dot",
    // Beside the first line, also when the message takes more than one.
    marginBlockStart: "[calc((1lh - token(sizes.dot)) / 2)]",
    borderRadius: "full",
    bg: "status.attention",
    // Keeps its color in high contrast mode.
    forcedColorAdjust: "none",
  },
});
// Shrinks below its longest word, so that the word breaks.
export const text = css({ minW: "0", overflowWrap: "anywhere" });
