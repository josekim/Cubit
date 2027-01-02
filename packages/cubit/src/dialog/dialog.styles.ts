import { css } from "../../styled-system/css/index.js";

const fade = {
  transitionProperty: "[opacity]",
  transitionDuration: "base",
  "&[data-starting-style], &[data-ending-style]": { opacity: "0" },
} as const;

export const backdrop = css({
  position: "fixed",
  inset: "0",
  zIndex: "overlay",
  bg: "backdrop",
  ...fade,
});
export const viewport = css({
  position: "fixed",
  inset: "0",
  zIndex: "overlay",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  p: "4",
});
export const popup = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  w: "container.md",
  maxW: "full",
  maxH: "full",
  p: { base: "6", sm: "12" },
  overflow: "auto",
  overscrollBehavior: "contain",
  bg: "surface",
  color: "text",
  _highContrast: { border: "control" },
  borderRadius: "xl",
  ...fade,
});
export const titleStyle = css({ textStyle: "xl" });
export const buttons = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "6",
  marginBlockStart: "4",
});
