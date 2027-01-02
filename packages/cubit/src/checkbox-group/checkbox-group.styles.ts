import { css } from "../../styled-system/css/index.js";

export const root = css({
  // A fieldset is as wide as its longest word otherwise.
  minW: "0",
  overflowWrap: "anywhere",
});
export const legend = css({
  marginBlockEnd: "1",
  textStyle: "sm",
  fontWeight: "strong",
  color: "text",
});
// The boxes are spaced by their own height, which is enough for a finger.
export const options = css({ display: "flex", flexWrap: "wrap", columnGap: "6" });
