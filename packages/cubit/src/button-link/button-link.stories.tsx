import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { ButtonLink } from "./button-link.tsx";

const meta = preview.meta({ title: "ButtonLink", component: ButtonLink });

export const Default = meta.story({
  render: () => <ButtonLink href="#history">See Our History</ButtonLink>,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "See Our History" })).toHaveFocus();
  },
});

export const Text = meta.story({
  render: () => (
    <ButtonLink href="#people" variant="text">
      Edit People
    </ButtonLink>
  ),
});
