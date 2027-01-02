import type { ComponentProps, ElementType, JSXElementConstructor } from "react";
import { type ButtonStyleProps, buttonStyles } from "../button/button.styles.ts";
import type { RootProps } from "../props.ts";

/** A plain link, or a component that renders one and takes the same kind of props. */
type LinkElement = "a" | JSXElementConstructor<{ href: string; className?: string }>;

export type ButtonLinkProps<Link extends LinkElement = "a"> = ButtonStyleProps &
  RootProps<Link> & {
    href: ComponentProps<Link>["href"];
    /** Your router's link, such as the one from `next/link`. Without it, this is a plain `<a>`. */
    as?: Link;
  };

/**
 * Goes to another page, and looks like a `Button`. Use it for the main next step, such as "See Your
 * History".
 *
 * To change something on this page, use `Button`. Within a sentence, use a normal link.
 */
export function ButtonLink<Link extends LinkElement = "a">({
  as,
  variant = "primary",
  ...props
}: ButtonLinkProps<Link>) {
  const Root: ElementType = as ?? "a";
  return <Root {...props} className={buttonStyles(variant)} />;
}
