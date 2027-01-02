import { type CardTone, cardStyles } from "./card.styles.ts";
import type { RootProps } from "../props.ts";

export interface CardProps extends RootProps<"div"> {
  /**
   * - `plain`: the default.
   * - `quiet`: sits back, for supporting details.
   * - `accent`: stands out in the theme's soft color, for a welcome or a highlight.
   * - `dark`: the one thing to see first. Everything inside it switches to the theme's dark colors.
   *   Don't put two next to each other.
   */
  tone?: CardTone;
}

/**
 * Groups one item or a few related facts. Start it with a heading, unless the page already names it.
 *
 * For many similar records, use a list. Don't put a card inside a card.
 */
export function Card({ tone = "plain", ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cardStyles(tone)}
      data-theme={tone === "dark" ? "dark" : undefined}
    />
  );
}
