import { type BadgeCategory, badgeStyles, type BadgeTone } from "./badge.styles.ts";
import type { RootProps } from "../props.ts";

type Color =
  | {
      /** What the word means. */
      tone?: BadgeTone;
      category?: never;
    }
  | {
      /** For a kind of thing, such as a type of activity. The number only picks a color. */
      category: BadgeCategory;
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
  return <span {...props} className={badgeStyles(tone, category)} />;
}
