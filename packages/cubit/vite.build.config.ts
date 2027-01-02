import panda from "@pandacss/vite";
import { defineConfig } from "vite";

// Named so that Storybook doesn't pick it up. Only for building the package.
export default defineConfig({
  // Replaces css(), cva() and patterns with plain class names, so an app doesn't download the code
  // that works them out. Next.js can't do this itself with Turbopack, so Cubit does it up front.
  plugins: [panda({ transform: true, codegen: false })],
  build: {
    // The oldest browsers Cubit supports, as listed in README.md. Newer syntax is rewritten for them.
    target: ["chrome111", "edge111", "firefox128", "safari16.4"],
    // The app minifies.
    minify: false,
    lib: { entry: ["src/index.ts", "src/theme/create-theme.ts"], formats: ["es"] },
    rolldownOptions: {
      // styled-system ships next to dist, so Cubit and the app share one copy.
      external: [/^react/, /^@base-ui/, /styled-system/],
      // One file in, one file out. Unused components drop out of an app, and 'use client' stays on
      // only the files that have it.
      output: { preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
      onLog(level, log, handler) {
        // It warns that bundling may drop 'use client', but preserveModules keeps it.
        if (log.code !== "MODULE_LEVEL_DIRECTIVE") {
          handler(level, log);
        }
      },
    },
  },
});
