import { StrictMode, useState } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { expect, fn, screen } from "storybook/test";
import preview from "../.storybook/preview";
import { styled } from "../styled-system/jsx/index.js";
import { Button } from "./button.tsx";
import { Card } from "./card.tsx";
import { Dialog, type DialogProps } from "./dialog.tsx";

const meta = preview.meta({ title: "Dialog", component: Dialog });

const onClose = fn();

function Example({ opener, ...props }: Omit<DialogProps, "onClose" | "open"> & { opener: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{opener}</Button>
      <Dialog
        {...props}
        open={open}
        onClose={() => {
          onClose();
          setOpen(false);
        }}
      />
    </>
  );
}

/** Good news with one way out. */
export const Message = meta.story({
  render: () => (
    // Strict mode opens, closes and opens again, which mustn't count as the person closing it.
    <StrictMode>
      <Card tone="dark">
        <Example opener="Finish the Book" title="Halfway there." closeText="Keep Going">
          <p>You've read 20 of 40 books.</p>
        </Example>
      </Card>
    </StrictMode>
  ),
  play: async ({ canvas, userEvent }) => {
    onClose.mockClear();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const dialog = await screen.findByRole("dialog", { name: "Halfway there." });
    await expect(screen.getByRole("button", { name: "Keep Going" })).toHaveFocus();
    // The dark card it was opened from doesn't change it.
    await expect(dialog.closest("[data-theme=dark]")).toBe(
      document.documentElement.closest("[data-theme=dark]"),
    );

    await userEvent.keyboard("{Enter}");
    await expect(dialog).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Finish the Book" })).toHaveFocus();
    await expect(onClose).toHaveBeenCalledTimes(1);
  },
});

/** Focus starts on the safe choice, and the other button names what it does. */
export const Confirm = meta.story({
  render: () => (
    <Example
      opener="Delete Library"
      title="Delete this library?"
      closeText="Cancel"
      action={<Button>Delete Library</Button>}
    >
      <p>This removes all 40 books. You can't undo it.</p>
    </Example>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    await expect(await screen.findByRole("button", { name: "Cancel" })).toHaveFocus();
  },
});

/** Starts at the top when it's too long to fit. */
export const Long = meta.story({
  render: () => (
    <Example opener="Read the Rules" title="Borrowing rules">
      {Array.from({ length: 40 }, (_, index) => index + 1).map((rule) => (
        <styled.p key={rule}>Rule {rule}: bring every book back on time.</styled.p>
      ))}
    </Example>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    await expect(await screen.findByRole("heading")).toHaveFocus();
    await expect(screen.getByRole("dialog").scrollTop).toBe(0);
  },
});

let hydrated: Root | undefined;

/** Starts open on a page that came from the server. */
export const OpenAtOnce = meta.story({
  render: () => <div data-testid="page" />,
  // Cleans up afterwards instead of at the end of `play`, so the screenshot shows the dialog.
  beforeEach: () => () => hydrated?.unmount(),
  play: async ({ canvas }) => {
    const page = canvas.getByTestId("page");
    const onRecoverableError = fn();
    hydrated = hydrateRoot(page, <Dialog open onClose={onClose} title="Welcome back." />, {
      onRecoverableError,
    });
    const dialog = await screen.findByRole("dialog", { name: "Welcome back." });
    await expect(dialog.matches(":modal")).toBe(true);
    await expect(onRecoverableError).not.toHaveBeenCalled();
  },
});
