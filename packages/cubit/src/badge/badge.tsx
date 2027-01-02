import {
  type BadgeCategory,
  badgeStyles,
  type BadgeTone,
  type BadgeVariant,
} from "./badge.styles.ts";
import type { RootProps } from "../props.ts";

type Color =
  | {
      /** What the word means. */
      tone?: BadgeTone;
      category?: never;
      variant?: never;
    }
  | {
      /** For a kind of thing, such as a type of activity. The number only picks a color. */
      category: BadgeCategory;
      /**
       * - `dot`: the default.
       * - `pill`: the word on a soft tint of the category's color.
       * - `plainPill`: for on top of a colored background, where the tint would fade into it.
       */
      variant?: BadgeVariant;
      tone?: never;
    };

export type BadgeProps = Omit<RootProps<"span">, "children"> &
  Color & {
    /** A word or two. The dot can't say it alone, because not everyone sees its color. */
    children: string | number | (string | number)[];
  };

/**
 * A short status or category beside something else: a colored dot and a word. A category can be a
 * pill instead.
 *
 * For something to press, use `Button`. For a full sentence, write a paragraph.
 */
export function Badge({ tone = "neutral", category, variant, ...props }: BadgeProps) {
  return <span {...props} className={badgeStyles(tone, category, variant)} />;
}
