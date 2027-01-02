import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { Checkbox } from "./checkbox.tsx";

const meta = preview.meta({ title: "Checkbox", component: Checkbox });

export const Keyboard = meta.story({
  args: { label: "Show this book to friends", name: "shared", onChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Show this book to friends" });
    await userEvent.click(canvas.getByText("Show this book to friends"));
    await expect(box).toBeChecked();
    await userEvent.keyboard(" ");
    await expect(box).not.toBeChecked();
    await userEvent.keyboard(" ");
    await expect(box).toBeChecked();
    await expect(box).toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledTimes(3);
  },
});

export const Invalid = meta.story({
  args: {
    label: "I'll bring every book back on time",
    hint: "You can keep each one for three weeks.",
    error: "Check this box to borrow books.",
  },
  play: async ({ canvas }) => {
    const box = canvas.getByRole("checkbox");
    await expect(box).toBeInvalid();
    await expect(box).toHaveAccessibleName("I'll bring every book back on time");
    await expect(box).toHaveAccessibleDescription(
      "You can keep each one for three weeks. Check this box to borrow books.",
    );
  },
});

export const Disabled = meta.story({
  render: () => (
    <>
      <Checkbox label="Remind me by email" disabled defaultChecked />
      <Checkbox label="Remind me by text" disabled />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox", { name: "Remind me by email" })).toBeDisabled();
  },
});
