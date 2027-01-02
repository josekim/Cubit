import { defineConfig } from "oxlint";
import cubit from "./packages/cubit/lint/index.js";

// Panda's rules look for a config in the folder oxlint runs in, which here is one level too high.
process.env.PANDA_CONFIG_PATH ??= new URL(
  "packages/cubit/panda.config.ts",
  import.meta.url,
).pathname;

export default defineConfig({
  // The accessibility and token rules that apps use as well.
  extends: [cubit],
  settings: cubit.settings,
  plugins: [
    "eslint",
    "typescript",
    "unicorn",
    "oxc",
    "import",
    "promise",
    "react",
    "jsx-a11y",
    "vitest",
  ],
  options: {
    // Uses TypeScript itself, for the rules that need to know types.
    typeAware: true,
    // Warnings fail too, so they don't pile up.
    denyWarnings: true,
    reportUnusedDisableDirectives: "error",
  },
  // Correctness includes the React Compiler rules.
  categories: { correctness: "error", suspicious: "error" },
  rules: {
    // Compares paths with the folder oxlint runs in, so it's wrong here. Cubit includes all of src.
    "@pandacss/file-not-included": "off",
    // `marginInlineStart` instead of `marginLeft`, so that components flip in right-to-left languages.
    "@pandacss/no-physical-properties": "error",

    // A stylesheet or font has nothing to assign.
    "import/no-unassigned-import": ["error", { allow: ["**/*.css", "@fontsource-variable/*"] }],
    // No one-liners: always use braces.
    curly: ["error", "all"],
    "no-nested-ternary": "error",
    eqeqeq: "error",
    // Leftover debug logs. Real problems go to console.error or console.warn.
    "no-console": ["error", { allow: ["error", "warn"] }],
    // Use async/await with try/catch instead.
    "promise/prefer-await-to-then": "error",

    "typescript/no-explicit-any": "error",
    "typescript/consistent-type-imports": "error",
    "typescript/no-misused-promises": "error",
    // Returning a promise inside try without await skips the catch.
    "typescript/return-await": ["error", "error-handling-correctness-only"],
    "typescript/only-throw-error": "error",
    // A switch over a union must handle every case.
    "typescript/switch-exhaustiveness-check": "error",
    // Checks that can never matter, going by the types.
    "typescript/no-unnecessary-condition": "error",
    "typescript/no-deprecated": "error",

    // The JSX transform handles this.
    "react/react-in-jsx-scope": "off",
    "react/rules-of-hooks": "error",
    // Without a type, a button inside a form submits it.
    "react/button-has-type": "error",
    // Index keys mix up state when a list is reordered or filtered.
    "react/no-array-index-key": "error",
    // A component defined inside another loses its state on every render.
    "react/no-unstable-nested-components": "error",
    "react/jsx-no-useless-fragment": "error",
    "react/self-closing-comp": "error",
  },
  overrides: [
    {
      // These run after every story, so their `afterEach` is where the check is.
      files: ["packages/cubit/.storybook/{phone,screen-reader,screenshots}.ts"],
      rules: {
        "vitest/no-standalone-expect": ["error", { additionalTestBlockFunctions: ["afterEach"] }],
      },
    },
    {
      // A component's styles go in a file of their own. Stories and tests may style what's around it.
      files: ["packages/cubit/src/**/*.tsx"],
      excludeFiles: ["**/*.stories.tsx", "**/*.test.tsx"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["**/styled-system/**"],
                message: "Put the styles in `<component>.styles.ts` and import them from there.",
              },
            ],
          },
        ],
      },
    },
    {
      // The components that the rule points to.
      files: [
        "packages/cubit/src/{button,checkbox,progress,select,text-area,text-field}/{button,checkbox,progress,select,text-area,text-field}.tsx",
      ],
      rules: { "cubit/prefer-component": "off" },
    },
    {
      files: ["packages/cubit/src/theme/**", "packages/cubit/lint/**"],
      rules: { "cubit/no-raw-color": "off" },
    },
  ],
});
