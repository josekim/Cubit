import { css } from "../../styled-system/css/index.js";
import type { RootProps } from "../props.ts";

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

type Color =
  | {
      /** What the word means. */
      tone?: keyof typeof tones;
      category?: never;
    }
  | {
      /** For a kind of thing, such as a type of activity. The number only picks a color. */
      category: keyof typeof categories;
      tone?: never;
    };

export type BadgeProps = Omit<RootProps<"span">, "children"> &
  Color & {
    /** A word or two. The dot can't say it alone, because not everyone sees its color. */
    children: string | number | (string | number)[];
  };

/**
 * A short status or category beside something else: a colored dot and a word.
 *
 * For something to press, use `Button`. For a full sentence, write a paragraph.
 */
export function Badge({ tone = "neutral", category, ...props }: BadgeProps) {
  return <span {...props} className={`${base} ${category ? categories[category] : tones[tone]}`} />;
}
