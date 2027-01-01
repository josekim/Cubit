import { defineConfig } from "@pandacss/dev";
// Imported, not named as a string: a string would have to be installed in every app too.
import base from "@pandacss/preset-base";
import { globalCss } from "./src/theme/global-css.ts";
import { semanticTokens, textStyles, tokens } from "./src/theme/tokens.ts";

export default defineConfig({
  presets: [base],
  include: ["./src/**/*.{ts,tsx}"],
  // Apps get the CSS of every file scanned here, so stories stay out. Storybook adds them back.
  exclude: ["**/*.stories.tsx", "**/*.test.{ts,tsx}"],
  outdir: "styled-system",
  jsxFramework: "react",
  // `css` is the only style prop.
  jsxStyleProps: "minimal",
  strictTokens: true,
  strictPropertyValues: true,
  preflight: true,
  globalCss,
  conditions: {
    extend: {
      // Follows the device unless data-theme on <html> says otherwise, so dark mode needs no script.
      dark: {
        "@media (prefers-color-scheme: dark)": { ":root:not([data-theme=light]) &": "@slot" },
        ":root[data-theme=dark] &": "@slot",
      },
      // A finger needs a bigger target than a mouse does.
      touch: "@media (pointer: coarse)",
      light: {
        "@media (prefers-color-scheme: light)": { ":root:not([data-theme=dark]) &": "@slot" },
        ":root[data-theme=light] &": "@slot",
      },
    },
  },
  theme: {
    breakpoints: { sm: "40rem", md: "48rem", lg: "64rem" },
    tokens,
    semanticTokens,
    textStyles,
  },
});
