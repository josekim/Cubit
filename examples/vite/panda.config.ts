import { defineConfig } from "@pandacss/dev";
import { createTheme } from "@cubit-design/react/theme";

export default defineConfig({
  designSystem: "@cubit-design/react",
  // This app has its own look. The build warns if its colors are too hard to read.
  presets: [
    createTheme({
      fonts: { body: '"Nunito", system-ui, sans-serif' },
      text: { md: { size: "1.125rem", lineHeight: "1.5" } },
      controlHeight: { default: "3rem", compact: "2.5rem" },
      button: {
        primary: {
          height: "3.5rem",
          size: "1.0625rem",
          lineHeight: "1.2",
          weight: 700,
          letterSpacing: "0.02em",
        },
        text: { size: "0.9375rem" },
      },
      radii: { sm: "6px", md: "14px", lg: "20px" },
      colors: {
        page: { light: "#fbf8ff", dark: "#1a1226" },
        surface: { light: "#ffffff", dark: "#251a36" },
        "surface.hover": { light: "#ebe3f7", dark: "#35274b" },
        "surface.sunken": { light: "#f3edfb", dark: "#120c1b" },
        text: { light: "#241638", dark: "#f5effd" },
        "text.muted": { light: "#5d4f75", dark: "#bbaed0" },
        border: { light: "#ddd1ee", dark: "#43345b" },
        "border.control": { light: "#806fa0", dark: "#9583b4" },
        focus: { light: "#241638", dark: "#ffffff" },
        accent: { light: "#6a2bc2", dark: "#c9a6ff" },
        "accent.hover": { light: "#52209a", dark: "#dcc6ff" },
        "accent.subtle": { light: "#eadcff", dark: "#43296b" },
        "accent.text": { light: "#5f25b0", dark: "#d0b2ff" },
        onAccent: { light: "#ffffff", dark: "#26104a" },
        danger: { light: "#b0213f", dark: "#ff9fb0" },
        "danger.hover": { light: "#8c1831", dark: "#ffc0cb" },
        "danger.subtle": { light: "#fde6ea", dark: "#531f2d" },
        "danger.text": { light: "#a81d3a", dark: "#ffabba" },
        onDanger: { light: "#ffffff", dark: "#3f0815" },
        "success.subtle": { light: "#dcf3e6", dark: "#1b3f2c" },
        "success.text": { light: "#17603a", dark: "#8cdcab" },
        "warning.subtle": { light: "#fcefcc", dark: "#46350f" },
        "warning.text": { light: "#744700", dark: "#f5ca6e" },
        backdrop: { light: "#12081f99", dark: "#12081f99" },
      },
    }),
  ],
  include: ["./src/**/*.{ts,tsx}"],
  // Leaves out the CSS of everything this app doesn't use.
  optimize: { removeUnusedTokens: true, removeUnusedKeyframes: true, treeshakeDesignSystem: true },
});
