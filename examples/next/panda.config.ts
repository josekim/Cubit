import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  designSystem: "@cubit-design/react",
  include: ["./app/**/*.{ts,tsx}"],
  // Leaves out the CSS of everything this app doesn't use.
  optimize: { removeUnusedTokens: true, removeUnusedKeyframes: true, treeshakeDesignSystem: true },
});
