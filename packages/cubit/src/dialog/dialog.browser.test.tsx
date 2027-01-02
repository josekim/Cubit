import { useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import "../../.storybook/preview.css";
import { Button } from "../button/button.tsx";
import { Dialog } from "./dialog.tsx";

let root: Root;

function Example() {
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(0);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete Library</Button>
      <Button variant="text">Behind</Button>
      <p>Closed {closed} times</p>
      <Dialog
        open={open}
        onClose={() => {
          setClosed((count) => count + 1);
          setOpen(false);
        }}
        title="Delete this library?"
        closeText="Cancel"
        action={<Button>Delete</Button>}
      />
    </>
  );
}

beforeEach(() => {
  root = createRoot(document.body.appendChild(document.createElement("div")));
  root.render(<Example />);
});

afterEach(() => {
  root.unmount();
  document.body.replaceChildren();
});

const button = (name: string) => page.getByRole("button", { name, exact: true });
const dialog = page.getByRole("dialog", { name: "Delete this library?" });

test("Escape closes it once and puts focus back", async () => {
  await expect.element(button("Delete Library")).toBeVisible();
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect.element(button("Cancel")).toHaveFocus();

  await userEvent.keyboard("{Escape}");
  await expect.element(dialog).not.toBeInTheDocument();
  await expect.element(button("Delete Library")).toHaveFocus();
  await expect.element(page.getByText("Closed 1 times")).toBeVisible();
});

test("Tab never reaches the page behind it", async () => {
  await expect.element(button("Behind")).toBeVisible();
  const behind = [button("Delete Library").element(), button("Behind").element()];
  await userEvent.click(button("Delete Library"));
  await expect.element(button("Cancel")).toHaveFocus();
  await userEvent.tab();
  await expect.element(button("Delete")).toHaveFocus();

  // Past the last button, focus may leave for the browser's own controls, but not for the page.
  for (let press = 0; press < 4; press++) {
    await userEvent.tab();
    expect(behind).not.toContain(document.activeElement);
  }
});

test("a click outside doesn't close it", async () => {
  await userEvent.click(button("Delete Library"));
  await expect.element(dialog).toBeVisible();
  await userEvent.click(document.documentElement, { position: { x: 5, y: 5 }, force: true });
  await expect.element(dialog).toBeVisible();
  await expect.element(page.getByText("Closed 0 times")).toBeInTheDocument();
});
