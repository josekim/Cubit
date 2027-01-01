import { css } from "../styled-system/css/index.js";
import type { RootProps } from "./props.ts";

const root = css({
  position: "fixed",
  top: "2",
  insetInlineStart: "2",
  zIndex: "skipLink",
  p: "3",
  borderRadius: "md",
  bg: "surface",
  color: "accent.text",
  boxShadow: "overlay",
  // Off screen, not hidden, so the keyboard can still reach it.
  "&:not(:focus)": { transform: "translateY(-200%)" },
});

export interface SkipLinkProps extends Omit<RootProps<"a">, "href"> {
  /** The `id` of the page's `<main>` element. */
  target?: string;
}

/**
 * Lets keyboard users jump past the navigation. It only shows while it has focus.
 *
 * Use one per page, as the first thing in `<body>`. For a link within the content, use a normal link.
 */
export function SkipLink({
  target = "main",
  children = "Skip to content",
  ...props
}: SkipLinkProps) {
  return (
    <a {...props} className={root} href={`#${target}`}>
      {children}
    </a>
  );
}
