import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { TextArea } from "./text-area.tsx";

const meta = preview.meta({ title: "TextArea", component: TextArea });

export const Keyboard = meta.story({
  args: {
    label: "What did you think of it?",
    hint: "A line or two is enough.",
    name: "review",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const field = canvas.getByRole("textbox", { name: "What did you think of it?" });
    await expect(field).toHaveFocus();
    await expect(field).toHaveAccessibleDescription("A line or two is enough.");
    await userEvent.keyboard("Slow start.{Enter}Great ending.");
    await expect(field).toHaveValue("Slow start.\nGreat ending.");
  },
});

export const Invalid = meta.story({
  args: {
    label: "Emails, separated by commas",
    rows: 5,
    defaultValue: "ana@example.com, ben",
    error: "“ben” isn't a full email address.",
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole("textbox");
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription("“ben” isn't a full email address.");
  },
});
