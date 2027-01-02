import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { Select } from "./select.tsx";

const meta = preview.meta({ title: "Select", component: Select });

const shelves = (
  <>
    <option value="history">History</option>
    <option value="poetry">Poetry</option>
  </>
);

export const Default = meta.story({
  args: { label: "Shelf", name: "shelf", onChange: fn(), children: shelves },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const field = canvas.getByRole("combobox", { name: "Shelf" });
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue("history");
    await userEvent.selectOptions(field, "Poetry");
    await expect(field).toHaveValue("poetry");
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
});

export const Groups = meta.story({
  args: {
    label: "Book",
    hint: "Only the ones on your shelf.",
    defaultValue: "odyssey",
    children: (
      <>
        <optgroup label="Novels">
          <option value="hobbit">The Hobbit</option>
          <option value="emma">Emma</option>
        </optgroup>
        <optgroup label="Poetry">
          <option value="odyssey">The Odyssey</option>
        </optgroup>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole("combobox", { name: "Book" });
    await expect(field).toHaveDisplayValue("The Odyssey");
    await expect(field).toHaveAccessibleDescription("Only the ones on your shelf.");
    await expect(canvas.getByRole("group", { name: "Novels" })).toBeInTheDocument();
  },
});

export const Invalid = meta.story({
  args: {
    label: "Shelf",
    error: "Pick a shelf.",
    required: true,
    children: (
      <>
        <option value="">Pick one</option>
        {shelves}
      </>
    ),
  },
  play: async ({ canvas }) => {
    const field = canvas.getByRole("combobox", { name: "Shelf" });
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription("Pick a shelf.");
  },
});

export const Disabled = meta.story({
  args: { label: "Shelf", disabled: true, children: shelves },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Shelf" })).toBeDisabled();
  },
});
