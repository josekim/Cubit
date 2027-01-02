import { useState } from "react";
import { expect, fn } from "storybook/test";
import preview from "../../.storybook/preview";
import { styled } from "../../styled-system/jsx/index.js";
import { Button } from "./button.tsx";

const meta = preview.meta({ title: "Button", component: Button });

const Row = styled("div", {
  base: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4" },
});

export const Variants = meta.story({
  render: () => (
    <Row>
      <Button>Save Changes</Button>
      <Button variant="text">Cancel</Button>
    </Row>
  ),
});

export const Keyboard = meta.story({
  args: { onClick: fn(), children: "Save Changes" },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button")).toHaveFocus();
    await userEvent.keyboard("{Enter} ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

const submit = fn();

function SaveForm() {
  const [pending, setPending] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
        setPending(true);
      }}
    >
      <Row>
        <Button type="submit" pending={pending} pendingText="Saving…">
          Save Changes
        </Button>
        <Button variant="text" onClick={() => setPending(false)}>
          Finish Saving
        </Button>
      </Row>
    </form>
  );
}

/** While it's busy it keeps focus, says so, and ignores more presses. */
export const Pending = meta.story({
  render: () => <SaveForm />,
  play: async ({ canvas, userEvent }) => {
    submit.mockClear();
    await expect(canvas.getByRole("status")).toBeEmptyDOMElement();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const busy = await canvas.findByRole("button", { name: "Saving…" });
    await expect(busy).toHaveFocus();
    await expect(busy).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");

    await userEvent.keyboard("{Enter} ");
    await userEvent.click(busy);
    await expect(submit).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByRole("button", { name: "Finish Saving" }));
    await userEvent.click(canvas.getByRole("button", { name: "Save Changes" }));
    await expect(submit).toHaveBeenCalledTimes(2);
  },
});

/** It can still be reached, so the reason can be read. */
export const Disabled = meta.story({
  render: (args) => (
    <Row>
      <Button {...args} disabled aria-describedby="why">
        Publish Event
      </Button>
      <styled.p id="why" css={{ color: "text.muted", overflowWrap: "anywhere" }}>
        Add a title before you publish.
      </styled.p>
    </Row>
  ),
  args: { onClick: fn(), children: undefined },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button");
    await expect(button).toHaveFocus();
    await expect(button).toHaveAccessibleDescription("Add a title before you publish.");
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});
