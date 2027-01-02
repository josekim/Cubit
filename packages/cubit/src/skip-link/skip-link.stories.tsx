import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { styled } from "../../styled-system/jsx/index.js";
import { SkipLink } from "./skip-link.tsx";

const meta = preview.meta({ title: "SkipLink", component: SkipLink });

export const Default = meta.story({
  render: (args) => (
    <>
      <SkipLink {...args} />
      <styled.main id="main" css={{ p: "4" }}>
        Press Tab to show the link.
      </styled.main>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Skip to content" });
    await expect(link.getBoundingClientRect().bottom).toBeLessThanOrEqual(0);

    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
  },
});
