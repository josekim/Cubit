import { defineSemanticTokens, defineTextStyles, defineTokens } from "@pandacss/dev";
import { colors, perTheme, toColorTokens } from "./colors.ts";
import { toControlHeights } from "./control-heights.ts";

// Panda only checks a property once it has tokens, so every kind of value needs at least one.
// Lengths are in rem, so they follow the reader's text size.
export const tokens = defineTokens({
  // Each step is 4px, with half steps for tight spots: 0.5 is 2px and 1.5 is 6px.
  spacing: {
    0: { value: "0rem" },
    0.5: { value: "0.125rem" },
    1: { value: "0.25rem" },
    1.5: { value: "0.375rem" },
    2: { value: "0.5rem" },
    2.5: { value: "0.625rem" },
    3: { value: "0.75rem" },
    3.5: { value: "0.875rem" },
    4: { value: "1rem" },
    6: { value: "1.5rem" },
    8: { value: "2rem" },
    12: { value: "3rem" },
    16: { value: "4rem" },
  },
  sizes: {
    0: { value: "0rem" },
    full: { value: "100%" },
    /** As wide as its contents. */
    fit: { value: "fit-content" },
    dot: { value: "0.5rem" },
    bar: { value: "0.75rem" },
    /** Sticks out above and below the bar. */
    marker: { value: "calc({sizes.bar} + 0.5rem)" },
    icon: { sm: { value: "1rem" }, md: { value: "1.25rem" }, lg: { value: "1.5rem" } },
    container: { sm: { value: "24rem" }, md: { value: "40rem" }, lg: { value: "64rem" } },
  },
  fonts: {
    // The app loads Archivo. Until it does, this falls back to the device's own font.
    body: { value: 'Archivo, "Helvetica Neue", Arial, sans-serif' },
    mono: { value: "ui-monospace, monospace" },
  },
  fontSizes: {
    xs: { value: "0.6875rem" },
    sm: { value: "0.8125rem" },
    md: { value: "1rem" },
    lg: { value: "1.375rem" },
    xl: { value: "1.5rem" },
    "2xl": { value: "2.25rem" },
    "3xl": { value: "3rem" },
    button: { value: "0.8125rem" },
    // Each kind of button follows the shared size until a theme gives it its own.
    primaryButton: { value: "{fontSizes.button}" },
    textButton: { value: "{fontSizes.button}" },
  },
  // No unit, so they grow with the text.
  lineHeights: {
    xs: { value: "1.5" },
    sm: { value: "1.5" },
    md: { value: "1.4" },
    lg: { value: "1.1" },
    xl: { value: "1.25" },
    "2xl": { value: "1" },
    "3xl": { value: "1" },
    button: { value: "1.5" },
    primaryButton: { value: "{lineHeights.button}" },
    textButton: { value: "{lineHeights.button}" },
  },
  fontWeights: {
    regular: { value: "400" },
    medium: { value: "500" },
    strong: { value: "600" },
    heavy: { value: "650" },
    primaryButton: { value: "{fontWeights.medium}" },
    textButton: { value: "{fontWeights.medium}" },
  },
  // Small text is spaced out and large text is pulled in.
  letterSpacings: {
    tight: { value: "-0.001em" },
    body: { value: "0.009em" },
    wide: { value: "0.046em" },
    primaryButton: { value: "{letterSpacings.wide}" },
    textButton: { value: "{letterSpacings.wide}" },
  },
  // Checkboxes are xs, buttons and fields md, cards lg, panels and dialogs xl, and photos 2xl.
  radii: {
    none: { value: "0" },
    xs: { value: "6px" },
    sm: { value: "10px" },
    md: { value: "12px" },
    lg: { value: "16px" },
    xl: { value: "24px" },
    "2xl": { value: "28px" },
    bar: { fill: { value: "0" }, marker: { value: "0" } },
    // For dots, switches and a category's pill. Buttons are never pills.
    full: { value: "999px" },
  },
  borderWidths: {
    none: { value: "0" },
    thin: { value: "1px" },
    thick: { value: "2px" },
    marker: { value: "2px" },
  },
  opacity: { 0: { value: "0" }, 1: { value: "1" }, disabled: { value: "0.5" } },
  zIndex: {
    base: { value: "0" },
    sticky: { value: "100" },
    overlay: { value: "200" },
    toast: { value: "300" },
    skipLink: { value: "400" },
  },
  // A progress bar fills at once, unless a theme makes it slide.
  durations: { fast: { value: "150ms" }, base: { value: "200ms" }, bar: { value: "0ms" } },
  easings: {
    standard: { value: "cubic-bezier(0.2, 0, 0, 1)" },
    bar: { value: "cubic-bezier(0.2, 0, 0, 1)" },
  },
  blurs: { none: { value: "0" } },
});

export const semanticTokens = defineSemanticTokens({
  colors: toColorTokens(colors),
  sizes: {
    control: toControlHeights({ default: "2.75rem", compact: "2.25rem" }),
    // Here and not in `tokens`, because they follow one that is set here.
    primaryButton: { value: "{sizes.control}" },
    textButton: { value: "{sizes.control}" },
  },
  // These use a color, so they're set per theme as well.
  borders: {
    none: { value: "none" },
    subtle: perTheme("1px solid {colors.border}", "1px solid {colors.border}"),
    control: perTheme("1px solid {colors.border.control}", "1px solid {colors.border.control}"),
    bar: perTheme("1px solid {colors.border.control}", "1px solid {colors.border.control}"),
  },
  // The look is flat. What floats is set apart by the backdrop or a border instead.
  shadows: { none: { value: "none" }, overlay: { value: "none" } },
});

/** Each text size with the line height, weight and spacing that suit it: `textStyle: "lg"`. */
export const textStyles = defineTextStyles({
  xs: {
    value: { fontSize: "xs", lineHeight: "xs", fontWeight: "strong", letterSpacing: "wide" },
  },
  sm: {
    value: { fontSize: "sm", lineHeight: "sm", fontWeight: "medium", letterSpacing: "wide" },
  },
  md: {
    value: { fontSize: "md", lineHeight: "md", fontWeight: "regular", letterSpacing: "body" },
  },
  lg: {
    value: { fontSize: "lg", lineHeight: "lg", fontWeight: "strong", letterSpacing: "tight" },
  },
  xl: {
    value: { fontSize: "xl", lineHeight: "xl", fontWeight: "strong", letterSpacing: "tight" },
  },
  "2xl": {
    value: { fontSize: "2xl", lineHeight: "2xl", fontWeight: "strong", letterSpacing: "tight" },
  },
  "3xl": {
    value: { fontSize: "3xl", lineHeight: "3xl", fontWeight: "heavy", letterSpacing: "tight" },
  },
  // Separate from sm, so a theme can have bigger buttons without bigger small print.
  button: {
    value: {
      fontSize: "button",
      lineHeight: "button",
      fontWeight: "medium",
      letterSpacing: "wide",
    },
  },
  // What Button and ButtonLink use, so a theme can set each kind apart.
  primaryButton: {
    value: {
      fontSize: "primaryButton",
      lineHeight: "primaryButton",
      fontWeight: "primaryButton",
      letterSpacing: "primaryButton",
    },
  },
  textButton: {
    value: {
      fontSize: "textButton",
      lineHeight: "textButton",
      fontWeight: "textButton",
      letterSpacing: "textButton",
    },
  },
});
