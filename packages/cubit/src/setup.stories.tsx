import { useState } from "react";
import { expect } from "storybook/test";
import preview from "../.storybook/preview";

// Placeholder that proves Storybook and its tests work. Delete it with the first real component.
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}

const meta = preview.meta({ title: "Setup check", component: Counter });

export const Clicks = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    await expect(button).toHaveTextContent("Clicked 1 times");
  },
});
