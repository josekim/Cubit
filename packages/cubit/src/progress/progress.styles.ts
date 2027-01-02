import { css } from "../../styled-system/css/index.js";

export const root = css({ display: "flex", flexDirection: "column", gap: "2", color: "text" });
export const row = css({
  display: "flex",
  // A long amount goes below the label instead of off the screen.
  flexWrap: "wrap",
  justifyContent: "space-between",
  columnGap: "4",
  // Lets a long word break even where the layout would rather grow.
  overflowWrap: "anywhere",
});
export const hidden = css({ srOnly: true });
export const name = css({ fontWeight: "strong" });
export const amount = css({ fontVariantNumeric: "tabular-nums" });

export const track = css({ position: "relative", display: "flex" });
// The browser's own progress element. Its fill needs no inline style, which a strict content
// security policy would block.
export const bar = css({
  appearance: "none",
  w: "full",
  h: "bar",
  border: "bar",
  borderRadius: "full",
  overflow: "hidden",
  bg: "surface.hover",
  "&::-webkit-progress-bar": { bg: "surface.hover" },
  "&::-webkit-progress-value": {
    bg: "accent",
    borderRadius: "bar.fill",
    transitionProperty: "[width, inline-size]",
    transitionDuration: "bar",
    transitionTimingFunction: "bar",
  },
  // Cubit's rule against motion for people who ask for less doesn't reach inside the bar.
  _motionReduce: { "&::-webkit-progress-value": { transitionProperty: "none" } },
  // Firefox can't animate the width of this.
  "&::-moz-progress-bar": { bg: "accent", borderRadius: "bar.fill" },
  // A theme can drop the line, but not for people who ask for more contrast.
  _highContrast: { border: "control" },
  // High contrast mode would drop the fill. These colors already stand out from each other.
  forcedColorAdjust: "none",
});

export const overlay = css({
  position: "absolute",
  insetInline: "0",
  insetBlockStart: "-1",
  w: "full",
  h: "marker",
  overflow: "visible",
  pointerEvents: "none",
  _rtl: { transform: "scaleX(-1)" },
});
// The outline keeps the line visible on the filled part too.
export const line = css({
  fill: "marker",
  rx: "[token(radii.bar.marker)]",
  stroke: "surface",
  strokeWidth: "marker",
  paintOrder: "stroke",
});
export const key = css({
  display: "flex",
  alignItems: "center",
  gap: "2",
  textStyle: "sm",
  overflowWrap: "anywhere",
});
export const keyLine = css({ h: "icon.sm", flexShrink: "0" });
