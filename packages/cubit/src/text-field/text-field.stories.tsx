import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { Stack } from "../../styled-system/jsx/index.js";
import { TextField } from "./text-field.tsx";

const meta = preview.meta({ title: "TextField", component: TextField });

export const Types = meta.story({
  render: () => (
    <Stack gap="4">
      <TextField label="Title" name="title" defaultValue="The Hobbit" />
      <TextField label="Pages" name="pages" type="number" min={1} defaultValue={310} />
      <TextField label="Finished on" name="finished" type="date" defaultValue="2027-01-15" />
      <TextField label="Your email" name="email" type="email" placeholder="name@example.com" />
    </Stack>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("spinbutton", { name: "Pages" })).toHaveValue(310);
    await expect(canvas.getByLabelText("Finished on")).toHaveValue("2027-01-15");
  },
});

/** Pressing the label goes to the field, and the hint is read out with it. */
export const Keyboard = meta.story({
  args: {
    label: "Lent to",
    hint: "They will see this.",
    name: "lent",
    onChange: fn(),
    onBlur: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Lent to" });
    await expect(field).toHaveAccessibleDescription("They will see this.");
    await expect(field).not.toHaveAttribute("aria-invalid");
    await userEvent.click(canvas.getByText("Lent to"));
    await expect(field).toHaveFocus();
    await userEvent.tab();
    await expect(args.onBlur).toHaveBeenCalledTimes(1);
    await userEvent.tab({ shift: true });
    await userEvent.keyboard("Ana");
    await expect(field).toHaveValue("Ana");
    await expect(args.onChange).toHaveBeenCalledTimes(3);
  },
});

/** The words say what is wrong. The thicker edge only helps to find it. */
export const Invalid = meta.story({
  args: {
    label: "Pages",
    hint: "Count the ones with text.",
    error: "Enter a number of 1 or more.",
    type: "number",
    defaultValue: 0,
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole("spinbutton", { name: "Pages" });
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription(
      "Count the ones with text. Enter a number of 1 or more.",
    );
    await expect(canvas.getByRole("alert")).toHaveTextContent("Enter a number of 1 or more.");
  },
});

export const Disabled = meta.story({
  args: { label: "Library card", defaultValue: "4821", disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Library card" })).toBeDisabled();
  },
});
