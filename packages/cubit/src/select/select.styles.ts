import { css } from "../../styled-system/css/index.js";
import { control } from "../field/field.styles.ts";

export const wrapper = css({ position: "relative", color: "text" });
// The padding keeps a long choice from running under the arrow.
export const select = `${control} ${css({ paddingInlineEnd: "12", textOverflow: "ellipsis" })}`;
export const arrow = css({
  position: "absolute",
  insetBlock: "0",
  insetInlineEnd: "4",
  marginBlock: "auto",
  w: "icon.sm",
  h: "icon.sm",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "thick",
  // A click on it opens the list behind it.
  pointerEvents: "none",
});
