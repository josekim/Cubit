import { Menu } from "@base-ui/react/menu";
import { Select } from "@base-ui/react/select";
import { Toast } from "@base-ui/react/toast";
import { StrictMode, useState } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { expect, fn, screen, waitFor, within } from "storybook/test";
import preview from "../../.storybook/preview";
import { css } from "../../styled-system/css/index.js";
import { styled } from "../../styled-system/jsx/index.js";
import { Button } from "../button/button.tsx";
import { Card } from "../card/card.tsx";
import { Dialog, type DialogProps } from "./dialog.tsx";

const meta = preview.meta({ title: "Dialog", component: Dialog });

const onClose = fn();
const onPick = fn();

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
    await waitFor(() => expect(screen.getByRole("button", { name: "Keep Going" })).toHaveFocus());
    // The dark card it was opened from doesn't change it.
    await expect(dialog.closest("[data-theme=dark]")).toBe(
      document.documentElement.closest("[data-theme=dark]"),
    );

    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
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
    const cancel = await screen.findByRole("button", { name: "Cancel" });
    await waitFor(() => expect(cancel).toHaveFocus());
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
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog).toHaveFocus());
    await expect(dialog.scrollTop).toBe(0);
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
    await expect(dialog).toBeInTheDocument();
    await expect(onRecoverableError).not.toHaveBeenCalled();
  },
});

const layer = css({
  zIndex: "overlay",
  p: "4",
  bg: "surface",
  color: "text",
  border: "control",
  borderRadius: "md",
});
const toastLayer = css({
  position: "fixed",
  insetBlockEnd: "4",
  insetInlineEnd: "4",
  zIndex: "toast",
});

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport className={toastLayer}>
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast} className={layer}>
            <Toast.Title />
            <Toast.Close render={<Button variant="text">Dismiss</Button>} />
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

function ToastButton() {
  const { add } = Toast.useToastManager();
  return (
    <Button variant="text" onClick={() => add({ title: "Book saved", timeout: 0 })}>
      Save Book
    </Button>
  );
}

/** Whether a press in the middle of it would land on it, and not on something above it. */
const isOnTop = (element: Element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return element.contains(document.elementFromPoint(left + width / 2, top + height / 2));
};

/** Stands in for the menu, select and toast that Cubit will have, which open above a dialog. */
export const LayersAbove = meta.story({
  render: () => (
    <Toast.Provider>
      <Example opener="Edit Book" title="Edit this book">
        <Menu.Root>
          <Menu.Trigger render={<Button variant="text">More Actions</Button>} />
          <Menu.Portal>
            <Menu.Positioner className={css({ zIndex: "overlay" })}>
              <Menu.Popup className={layer}>
                <Menu.Item onClick={onPick}>Duplicate</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        <Select.Root>
          <Select.Trigger
            aria-label="Shelf"
            render={<Button variant="text">Pick a Shelf</Button>}
          />
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false} className={css({ zIndex: "overlay" })}>
              <Select.Popup className={layer}>
                <Select.Item value="history" onClick={onPick}>
                  <Select.ItemText>History</Select.ItemText>
                </Select.Item>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <ToastButton />
        <Example opener="Delete Book" title="Delete this book?" closeText="Keep It" />
      </Example>
      <ToastList />
    </Toast.Provider>
  ),
  play: async ({ canvas, userEvent }) => {
    onPick.mockClear();
    await userEvent.click(canvas.getByRole("button"));
    const dialog = await screen.findByRole("dialog", { name: "Edit this book" });
    const press = (name: string) =>
      userEvent.click(within(dialog).getByText(name, { selector: "button" }));

    await press("More Actions");
    const item = await screen.findByRole("menuitem", { name: "Duplicate" });
    await waitFor(() => expect(isOnTop(item)).toBe(true));
    // Escape only closes what is on top.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(item).not.toBeInTheDocument());
    await expect(dialog).toBeVisible();
    await press("More Actions");
    await userEvent.click(await screen.findByRole("menuitem", { name: "Duplicate" }));
    await expect(onPick).toHaveBeenCalledTimes(1);

    await press("Pick a Shelf");
    const option = await screen.findByRole("option", { name: "History" });
    await waitFor(() => expect(isOnTop(option)).toBe(true));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(option).not.toBeVisible());

    await press("Save Book");
    // By text, because Base UI hides a toast's buttons from screen readers until it has focus.
    const dismiss = await screen.findByText("Dismiss");
    await waitFor(() => expect(isOnTop(dismiss)).toBe(true));
    await userEvent.click(dismiss);
    await waitFor(() => expect(dismiss).not.toBeInTheDocument());

    await press("Delete Book");
    const confirm = await screen.findByRole("dialog", { name: "Delete this book?" });
    await waitFor(() => expect(isOnTop(confirm)).toBe(true));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(confirm).not.toBeInTheDocument());
    await expect(dialog).toBeVisible();
  },
});
