import { defineSemanticTokens, defineTextStyles, defineTokens } from "@pandacss/dev";
import { colors, toColorTokens } from "./colors.ts";

// Panda only checks a property once it has tokens, so every kind of value needs at least one.
// Like the colors, these values are the prototype's proposal and easy to replace.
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
    icon: { sm: { value: "1rem" }, md: { value: "1.25rem" }, lg: { value: "1.5rem" } },
    container: { sm: { value: "24rem" }, md: { value: "40rem" }, lg: { value: "64rem" } },
  },
  fonts: {
    // The app loads the font. Until it does, this falls back to the device's own.
    body: { value: '"Atkinson Hyperlegible Next", system-ui, sans-serif' },
    mono: { value: '"Atkinson Hyperlegible Mono", ui-monospace, monospace' },
  },
  fontSizes: {
    sm: { value: "0.875rem" },
    md: { value: "1rem" },
    lg: { value: "1.25rem" },
    xl: { value: "1.5rem" },
    "2xl": { value: "2rem" },
    "3xl": { value: "2.75rem" },
  },
  // No unit, so they grow with the text.
  lineHeights: {
    sm: { value: "1.43" },
    md: { value: "1.5" },
    lg: { value: "1.4" },
    xl: { value: "1.33" },
    "2xl": { value: "1.25" },
    "3xl": { value: "1.1" },
  },
  fontWeights: { regular: { value: "400" }, strong: { value: "650" } },
  letterSpacings: { normal: { value: "0em" } },
  radii: {
    none: { value: "0" },
    sm: { value: "4px" },
    md: { value: "8px" },
    lg: { value: "12px" },
    full: { value: "999px" },
  },
  borderWidths: { none: { value: "0" }, thin: { value: "1px" }, thick: { value: "2px" } },
  opacity: { 0: { value: "0" }, 1: { value: "1" }, disabled: { value: "0.5" } },
  zIndex: {
    base: { value: "0" },
    sticky: { value: "100" },
    overlay: { value: "200" },
    toast: { value: "300" },
    skipLink: { value: "400" },
  },
  durations: { fast: { value: "120ms" }, base: { value: "200ms" } },
  easings: { standard: { value: "cubic-bezier(0.2, 0, 0, 1)" } },
  blurs: { sm: { value: "4px" } },
});

export const semanticTokens = defineSemanticTokens({
  colors: toColorTokens(colors),
  sizes: {
    // Heights for anything you press. Compact grows back on a touch screen.
    control: {
      DEFAULT: { value: "2.75rem" },
      compact: { value: { base: "2.25rem", _touch: "2.75rem" } },
    },
  },
  borders: {
    none: { value: "none" },
    subtle: { value: "1px solid {colors.border}" },
    control: { value: "1px solid {colors.border.control}" },
  },
  shadows: {
    none: { value: "none" },
    overlay: {
      value: {
        base: "0 4px 12px #15171c24, 0 16px 40px #15171c2e",
        _dark: "0 4px 12px #00000080, 0 16px 40px #000000b3",
      },
    },
  },
});

/** Each text size with the line height that suits it: `textStyle: "lg"`. */
export const textStyles = defineTextStyles({
  sm: { value: { fontSize: "sm", lineHeight: "sm" } },
  md: { value: { fontSize: "md", lineHeight: "md" } },
  lg: { value: { fontSize: "lg", lineHeight: "lg" } },
  xl: { value: { fontSize: "xl", lineHeight: "xl" } },
  "2xl": { value: { fontSize: "2xl", lineHeight: "2xl" } },
  "3xl": { value: { fontSize: "3xl", lineHeight: "3xl" } },
});
