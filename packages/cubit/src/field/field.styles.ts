import { css } from "../../styled-system/css/index.js";

export const root = css({
  display: "flex",
  flexDirection: "column",
  gap: "2",
  // Lets a long word break even where the layout would rather grow.
  overflowWrap: "anywhere",
});
export const labelStyle = css({ textStyle: "sm", fontWeight: "strong", color: "text" });
export const hintStyle = css({ textStyle: "sm", color: "text.muted" });

/** The box that someone types in or picks from. */
export const control = css({
  // Safari on an iPhone gives dates and dropdowns a look and a width of their own otherwise.
  appearance: "none",
  display: "block",
  w: "full",
  minW: "0",
  minH: "control",
  px: "3",
  py: "2",
  border: "control",
  borderRadius: "md",
  bg: "surface",
  color: "text",
  textStyle: "md",
  _placeholder: { color: "text.muted" },
  "&[aria-invalid=true]": { borderWidth: "thick", borderColor: "danger" },
  _disabled: {
    bg: "surface.sunken",
    color: "text.muted",
    cursor: "not-allowed",
    // Chrome fades a dropdown, which would make it too hard to read.
    opacity: "1",
  },
  // Safari on an iPhone centers a date.
  "&::-webkit-date-and-time-value": { textAlign: "start" },
});
