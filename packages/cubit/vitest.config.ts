import { join } from "node:path";
import panda from "@pandacss/vite";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import type { BrowserCommand } from "vitest/node";
import { defineConfig } from "vitest/config";

// Text looks slightly different on each operating system, so stories are only compared with what is
// saved in the container that made it. CI runs in it, and so does `pnpm test:visual`.
const visual = process.env.VISUAL === "true";

// WebKit is the engine inside Safari, but it isn't Safari itself.
const browsers = ["chromium", "firefox", "webkit"] as const;

// Found too late otherwise, which reloads the page in the middle of a test.
const baseUi = ["dialog", "menu", "select", "toast"].map((part) => `@base-ui/react/${part}`);
const formLibraries = ["@tanstack/react-form", "react-hook-form"];

// Playwright's list, because the one built into Vitest misses the name of a progress bar.
const readAloud: BrowserCommand<[], Promise<string>> = ({ iframe }) =>
  iframe.locator("body").ariaSnapshot();

declare module "vitest/browser" {
  interface BrowserCommands {
    readAloud: () => Promise<string>;
  }
}

export default defineConfig({
  test: {
    projects: [
      {
        // Runs in Node, like a server component does.
        test: {
          name: "unit",
          environment: "node",
          include: ["{src,lint}/**/*.test.{ts,tsx}"],
          exclude: ["**/*.browser.test.tsx"],
        },
      },
      {
        // Uses real key presses and clicks. The ones in stories are simulated with JavaScript, which
        // skips what the browser does by itself, such as closing a dialog on Escape.
        optimizeDeps: { include: [...baseUi, ...formLibraries] },
        plugins: [panda({ configPath: ".storybook/panda.config.ts", codegen: false })],
        test: {
          name: "input",
          include: ["src/**/*.browser.test.tsx"],
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            provider: playwright(),
            instances: browsers.map((browser) => ({ browser, name: `${browser} (input)` })),
          },
        },
      },
      {
        // Runs every story on a small touch screen, to see that it fits and is easy to tap.
        optimizeDeps: { include: baseUi },
        plugins: [storybookTest({ configDir: new URL(".storybook", import.meta.url).pathname })],
        test: {
          name: "phone",
          setupFiles: [".storybook/phone.ts"],
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            provider: playwright({ contextOptions: { hasTouch: true, isMobile: true } }),
            instances: [{ browser: "chromium", name: "chromium (phone)" }],
          },
        },
      },
      {
        // Runs every story in each browser, once in light and once in dark, with accessibility
        // checks. A color can pass in one and fail in the other.
        optimizeDeps: { include: baseUi },
        plugins: [storybookTest({ configDir: new URL(".storybook", import.meta.url).pathname })],
        test: {
          name: "stories",
          // Storybook turns file writing off, because this is a local server. Saving what stories look
          // like and say needs it, so it's only on inside the container.
          api: { allowWrite: visual },
          setupFiles: visual ? [".storybook/screen-reader.ts", ".storybook/screenshots.ts"] : [],
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            commands: { readAloud },
            expect: {
              toMatchScreenshot: {
                // No pixel may differ. Smoothed edges count too, or a small change to rounded corners
                // would pass. The container draws them the same way every time.
                comparatorOptions: { allowedMismatchedPixels: 0, includeAA: true },
                resolveScreenshotPath: ({ root, testFileName, arg, browserName, ext }) =>
                  join(
                    root,
                    "screenshots",
                    testFileName.replace(".stories.tsx", ""),
                    `${arg}-${browserName}${ext}`,
                  ),
              },
            },
            instances: browsers.flatMap((browser) =>
              (["light", "dark"] as const).map((colorScheme) => ({
                browser,
                name: `${browser} (${colorScheme})`,
                // Only one Firefox window has keyboard focus at a time. Side by side, they take it from
                // each other, and a focus ring can be gone before its screenshot.
                fileParallelism: browser !== "firefox",
                provider: playwright({ contextOptions: { colorScheme } }),
              })),
            ),
          },
        },
      },
    ],
  },
});
