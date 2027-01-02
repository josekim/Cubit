import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        // Runs in Node, like a server component does.
        test: {
          name: "unit",
          environment: "node",
          include: ["{src,lint}/**/*.test.{ts,tsx}"],
        },
      },
      {
        // Runs every story in a real browser, once in light and once in dark, with accessibility
        // checks. A color can pass in one and fail in the other.
        // Found too late otherwise, which reloads the page in the middle of a test.
        optimizeDeps: {
          include: ["dialog", "menu", "select", "toast"].map((part) => `@base-ui/react/${part}`),
        },
        plugins: [storybookTest({ configDir: new URL(".storybook", import.meta.url).pathname })],
        test: {
          name: "stories",
          browser: {
            enabled: true,
            headless: true,
            instances: (["light", "dark"] as const).map((colorScheme) => ({
              browser: "chromium",
              name: `stories (${colorScheme})`,
              provider: playwright({ contextOptions: { colorScheme } }),
            })),
          },
        },
      },
    ],
  },
});
