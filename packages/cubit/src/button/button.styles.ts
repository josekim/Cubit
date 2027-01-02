import { css } from "../../styled-system/css/index.js";

const base = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2",
  // Keeps its own width in a column that stretches its children.
  w: "fit",
  minW: "control",
  borderRadius: "md",
  // A link doesn't center its lines by itself, as a button does.
  textAlign: "center",
  // Lets a long word break even where the layout would rather grow.
  overflowWrap: "anywhere",
  cursor: "pointer",
  transitionProperty: "[background-color, color]",
  transitionDuration: "fast",
  // High contrast mode drops the background, so the edge has to show.
  _highContrast: { border: "control" },
  "&[aria-disabled=true]": { cursor: "not-allowed" },
  "&[aria-busy=true]": { cursor: "progress" },
});

const variants = {
  primary: css({
    minH: "primaryButton",
    textStyle: "primaryButton",
    px: "6",
    py: "2",
    bg: "accent",
    color: "onAccent",
    "&:hover:not([aria-disabled=true])": { bg: "accent.hover" },
    "&[aria-disabled=true]": { bg: "surface.hover", color: "text.muted" },
  }),
  text: css({
    minH: "textButton",
    textStyle: "textButton",
    // The margin lines the words up with the text around them. The padding keeps it easy to hit.
    px: "2",
    mx: "-2",
    color: "text",
    textDecoration: "underline",
    textUnderlineOffset: "[0.25em]",
    "&:hover:not([aria-disabled=true])": { color: "text.muted" },
    "&[aria-disabled=true]": { color: "text.muted", textDecoration: "none" },
  }),
};

export interface ButtonStyleProps {
  /**
   * - `primary`: the main action. Use at most one in each section.
   * - `text`: every other action, such as Cancel, Edit or Undo.
   */
  variant?: "primary" | "text";
}

/** What Button and ButtonLink share. */
export function buttonStyles(variant: NonNullable<ButtonStyleProps["variant"]>) {
  return `${base} ${variants[variant]}`;
}

/** Read out by a screen reader, and never shown. */
export const announcement = css({ srOnly: true });
