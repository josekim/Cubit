import { css } from "../../styled-system/css/index.js";

export const root = css({ display: "flex", flexDirection: "column", gap: "2", color: "text" });
export const row = css({ display: "flex", justifyContent: "space-between", gap: "4" });
export const hidden = css({ srOnly: true });
export const name = css({ fontWeight: "strong" });
export const amount = css({ flexShrink: "0", fontVariantNumeric: "tabular-nums" });

export const track = css({ position: "relative", display: "flex" });
// The browser's own progress element. Its fill needs no inline style, which a strict content
// security policy would block.
export const bar = css({
  appearance: "none",
  w: "full",
  h: "bar",
  border: "control",
  borderRadius: "full",
  overflow: "hidden",
  bg: "surface.hover",
  "&::-webkit-progress-bar": { bg: "surface.hover" },
  "&::-webkit-progress-value": { bg: "accent" },
  "&::-moz-progress-bar": { bg: "accent" },
  // High contrast mode would drop the fill. These colors already stand out from each other.
  forcedColorAdjust: "none",
});

export const overlay = css({
  position: "absolute",
  insetInline: "0",
  top: "-1",
  w: "full",
  h: "icon.md",
  overflow: "visible",
  pointerEvents: "none",
  _rtl: { transform: "scaleX(-1)" },
});
// The outline keeps the line visible on the filled part too.
export const line = css({
  stroke: "surface",
  strokeWidth: "thick",
  paintOrder: "stroke",
});
export const key = css({ display: "flex", alignItems: "center", gap: "2", textStyle: "sm" });
export const keyLine = css({ h: "icon.sm", flexShrink: "0" });
