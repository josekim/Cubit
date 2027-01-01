import type { ComponentProps, ElementType } from "react";

/**
 * The props a Cubit component passes on to its root element. Styling is left out, so an app
 * changes how a component looks through its variants and can't undo its contrast or focus ring.
 */
export type RootProps<Root extends ElementType> = Omit<
  ComponentProps<Root>,
  "as" | "asChild" | "className" | "css" | "style" | "unstyled"
>;

/**
 * For a component with no visible text, such as an icon button. Leaving out the name that a
 * screen reader announces is then a type error.
 */
export type AccessibleName =
  | { "aria-label": string; "aria-labelledby"?: never }
  | { "aria-labelledby": string; "aria-label"?: never };
