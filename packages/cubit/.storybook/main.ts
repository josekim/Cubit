import { defineMain } from "@storybook/react-vite/node";
import panda from "@pandacss/vite";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-vitest"],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({
    ...config,
    plugins: [
      ...(config.plugins ?? []),
      panda({ configPath: ".storybook/panda.config.ts", codegen: false }),
    ],
  }),
});
