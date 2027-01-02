import { useState } from "react";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { CheckboxGroup } from "./checkbox-group.tsx";

const meta = preview.meta({ title: "CheckboxGroup", component: CheckboxGroup });

const days = [
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
  { value: "3", label: "Wednesday" },
  { value: "4", label: "Thursday" },
  { value: "5", label: "Friday" },
  { value: "6", label: "Saturday" },
  { value: "7", label: "Sunday" },
];

export const Keyboard = meta.story({
  args: {
    label: "Reading days",
    hint: "Pick as many as you like.",
    name: "day",
    options: days,
    defaultValue: ["1", "3"],
  },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: "Reading days" });
    await expect(group).toHaveAccessibleDescription("Pick as many as you like.");
    await expect(canvas.getByRole("checkbox", { name: "Wednesday" })).toBeChecked();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.keyboard(" ");
    const tuesday = canvas.getByRole("checkbox", { name: "Tuesday" });
    await expect(tuesday).toHaveFocus();
    await expect(tuesday).toBeChecked();
  },
});

function Controlled() {
  const [picked, setPicked] = useState(["1"]);
  return (
    <>
      <CheckboxGroup
        label="Reading days"
        name="day"
        options={days.slice(0, 3)}
        value={picked}
        onChange={({ target }) =>
          setPicked((before) =>
            target.checked
              ? [...before, target.value]
              : before.filter((day) => day !== target.value),
          )
        }
      />
      <p>Picked: {picked.join(", ")}</p>
    </>
  );
}

/** The app keeps track of what is checked. */
export const ControlledByTheApp = meta.story({
  render: () => <Controlled />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Wednesday" }));
    await userEvent.click(canvas.getByRole("checkbox", { name: "Monday" }));
    await expect(canvas.getByText("Picked: 3")).toBeVisible();
    await expect(canvas.getByRole("checkbox", { name: "Monday" })).not.toBeChecked();
  },
});

export const Invalid = meta.story({
  args: { label: "Reading days", name: "day", options: days, error: "Pick at least one day." },
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Reading days" });
    await expect(group).toHaveAccessibleDescription("Pick at least one day.");
    await expect(canvas.getByRole("checkbox", { name: "Monday" })).toBeInvalid();
  },
});

export const Disabled = meta.story({
  args: {
    label: "Reading days",
    name: "day",
    options: [
      { value: "1", label: "Monday" },
      { value: "2", label: "Tuesday", disabled: true },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("checkbox", { name: "Monday" })).toBeEnabled();
    await expect(canvas.getByRole("checkbox", { name: "Tuesday" })).toBeDisabled();
  },
});
