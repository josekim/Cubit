import { css } from "../../styled-system/css/index.js";

const base = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  textStyle: "sm",
  color: "text",
  // Lets a long word break even where the layout would rather grow.
  overflowWrap: "anywhere",
  _before: {
    content: '""',
    flexShrink: "0",
    w: "dot",
    h: "dot",
    borderRadius: "full",
    // Keeps its color in high contrast mode.
    forcedColorAdjust: "none",
  },
});

const tones = {
  neutral: css({ _before: { bg: "text.muted" } }),
  done: css({ _before: { bg: "status.done" } }),
  attention: css({ _before: { bg: "status.attention" } }),
  pending: css({ _before: { bg: "status.pending" } }),
  info: css({ _before: { bg: "status.info" } }),
};

const categories = {
  1: css({ _before: { bg: "category.1" } }),
  2: css({ _before: { bg: "category.2" } }),
  3: css({ _before: { bg: "category.3" } }),
  4: css({ _before: { bg: "category.4" } }),
};

const pill = css({
  // Keeps its own width in a column that stretches its children.
  display: "inline-block",
  w: "fit",
  px: "2",
  borderRadius: "full",
  textStyle: "sm",
  fontWeight: "strong",
  letterSpacing: "body",
  overflowWrap: "anywhere",
  // High contrast mode drops the background, so the edge has to show.
  _highContrast: { border: "control" },
});

const words = {
  1: css({ color: "category.1" }),
  2: css({ color: "category.2" }),
  3: css({ color: "category.3" }),
  4: css({ color: "category.4" }),
};

const tints = {
  1: css({ bg: "categorySubtle.1" }),
  2: css({ bg: "categorySubtle.2" }),
  3: css({ bg: "categorySubtle.3" }),
  4: css({ bg: "categorySubtle.4" }),
};

const plain = css({ bg: "surface" });

export type BadgeTone = keyof typeof tones;
export type BadgeCategory = keyof typeof categories;
export type BadgeVariant = "dot" | "pill" | "plainPill";

/** A category's color replaces the tone's. */
export function badgeStyles(tone: BadgeTone, category?: BadgeCategory, variant?: BadgeVariant) {
  if (category === undefined) {
    return `${base} ${tones[tone]}`;
  }
  if (variant === "pill" || variant === "plainPill") {
    return `${pill} ${words[category]} ${variant === "pill" ? tints[category] : plain}`;
  }
  return `${base} ${categories[category]}`;
}
