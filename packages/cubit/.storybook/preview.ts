/// <reference types="vite/client" />
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import "@fontsource-variable/archivo";
import "./preview.css";

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ["autodocs"],
  parameters: {
    a11y: {
      // Accessibility problems fail the tests instead of only showing a warning.
      test: "error",
      // WCAG 2.2 asks for targets of at least 24px. axe leaves this check off by default.
      config: { rules: [{ id: "target-size", enabled: true }] },
    },
  },
  globalTypes: {
    theme: {
      description: "Light or dark",
      toolbar: {
        icon: "mirror",
        items: [
          { value: "system", title: "Same as device" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  initialGlobals: { theme: "system" },
  beforeEach: ({ globals }) => {
    const { theme } = globals;
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
  },
});
