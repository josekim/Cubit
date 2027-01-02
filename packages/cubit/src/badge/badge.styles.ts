import { css } from "../../styled-system/css/index.js";

const base = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  textStyle: "sm",
  color: "text",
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

export type BadgeTone = keyof typeof tones;
export type BadgeCategory = keyof typeof categories;

/** A category's color replaces the tone's. */
export function badgeStyles(tone: BadgeTone, category?: BadgeCategory) {
  return `${base} ${category ? categories[category] : tones[tone]}`;
}
