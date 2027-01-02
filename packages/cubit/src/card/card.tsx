import { css } from "../../styled-system/css/index.js";
import type { RootProps } from "../props.ts";

const base = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "6",
  borderRadius: "lg",
  color: "text",
});

const plain = css({ bg: "surface", border: "subtle" });
const tones = {
  plain,
  quiet: css({ bg: "surface.sunken" }),
  accent: css({ bg: "accent.subtle" }),
  // The same colors, which are dark inside data-theme="dark".
  dark: plain,
};

export interface CardProps extends RootProps<"div"> {
  /**
   * - `plain`: the default.
   * - `quiet`: sits back, for supporting details.
   * - `accent`: stands out in the theme's soft color, for a welcome or a highlight.
   * - `dark`: the one thing to see first. Everything inside it switches to the theme's dark colors.
   *   Don't put two next to each other.
   */
  tone?: keyof typeof tones;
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
      className={`${base} ${tones[tone]}`}
      data-theme={tone === "dark" ? "dark" : undefined}
    />
  );
}
