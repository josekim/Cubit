import { css } from "../../styled-system/css/index.js";

/** The whole row can be pressed, not only the box. */
export const row = css({
  display: "flex",
  gap: "3",
  w: "fit",
  maxW: "full",
  minW: "control",
  // As tall as a button, with the box beside the first line when there are more.
  py: "[calc((token(sizes.control) - 1lh) / 2)]",
  textStyle: "md",
  color: "text",
  cursor: "pointer",
  "&:has(:disabled)": { color: "text.muted", cursor: "not-allowed" },
});
export const words = css({ minW: "0", overflowWrap: "anywhere" });
export const frame = css({
  position: "relative",
  flexShrink: "0",
  w: "icon.lg",
  h: "icon.lg",
  marginBlock: "[calc((1lh - token(sizes.icon.lg)) / 2)]",
  // For the tick. High contrast mode changes it here, but wouldn't on the tick itself.
  color: "onAccent",
  "&:has(:disabled)": { color: "text.muted" },
});
export const box = css({
  appearance: "none",
  display: "block",
  w: "full",
  h: "full",
  border: "control",
  borderRadius: "xs",
  bg: "surface",
  cursor: "[inherit]",
  "&[aria-invalid=true]": { borderWidth: "thick", borderColor: "danger" },
  "&:checked:not(:disabled)": { bg: "accent", borderColor: "accent" },
  _disabled: { bg: "surface.sunken" },
});
export const tick = css({
  position: "absolute",
  inset: "0",
  w: "full",
  h: "full",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "thick",
  pointerEvents: "none",
  ":not(:checked) + &": { display: "none" },
});
