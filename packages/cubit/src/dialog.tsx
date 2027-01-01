"use client";

import {
  type ReactNode,
  type SyntheticEvent,
  useId,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { css } from "../styled-system/css/index.js";
import { Button } from "./button.tsx";

const popup = css({
  m: "auto",
  // The browser keeps it a little smaller than the screen.
  w: "container.md",
  p: { base: "6", sm: "12" },
  overflow: "auto",
  overscrollBehavior: "contain",
  bg: "surface",
  color: "text",
  _highContrast: { border: "control" },
  borderRadius: "xl",
  transitionProperty: "[opacity]",
  transitionDuration: "base",
  _starting: { opacity: "0" },
  "&::backdrop": { bg: "backdrop" },
});

const layout = css({ display: "flex", flexDirection: "column", gap: "4" });
const titleStyle = css({ textStyle: "xl" });
const buttons = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "6",
  mt: "4",
});

export interface DialogProps {
  open: boolean;
  /** Runs when the person closes it with its close button or Escape. Set `open` to false here. */
  onClose: () => void;
  /** Names the dialog. Write a short heading, or a question when it asks for a choice. */
  title: string;
  children?: ReactNode;
  /** The `Button` for the main action, named after what it does, such as "Delete Event". */
  action?: ReactNode;
  /** The button that closes it. Without an `action`, it's the main button. */
  closeText?: string;
}

/**
 * Asks for a decision or a short task, or shows something worth stopping for. It blocks the page
 * behind it.
 *
 * Skip it for anything that can be undone: do that right away and offer Undo. For a message that
 * doesn't need an answer, write it on the page.
 *
 * It sits above everything, keeps keyboard focus inside and puts it back on closing. Pressing outside
 * doesn't close it, so a stray tap can't lose someone's work. Its contents start fresh each time.
 */
export function Dialog({ open, ...props }: DialogProps) {
  // On the page's body, so a dark card or a form around it doesn't reach inside.
  const ready = useSyncExternalStore(subscribe, isBrowser, isServer);
  return open && ready ? createPortal(<OpenDialog {...props} />, document.body) : null;
}

// A dialog that starts open can't be in the server's HTML, so this tells React to add it right after
// the page comes alive. Checking for `document` instead would be a hydration mismatch.
const subscribe = () => () => {};
const isBrowser = () => true;
const isServer = () => false;

function OpenDialog({
  onClose,
  title,
  children,
  action,
  closeText = "Close",
}: Omit<DialogProps, "open">) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // A layout effect, because closing only returns focus while the dialog is still on the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const heading = titleRef.current;
    dialog?.showModal();
    // The browser focuses the first control. In a long dialog that could be below the text, so start
    // at the top instead.
    if (dialog && heading && dialog.scrollHeight > dialog.clientHeight) {
      // Only now, or the browser would pick the heading in a short dialog too.
      heading.tabIndex = -1;
      heading.focus();
    }
    return () => dialog?.close();
  }, []);

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    // A file picker inside also sends a cancel event up to here.
    if (event.target === event.currentTarget) {
      // Stays open until `open` changes.
      event.preventDefault();
      onClose();
    }
  }

  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    // Browsers can close it without asking, such as on a second Escape. Skips the closing above.
    if (event.target === dialog && dialog.isConnected && !dialog.open) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={popup}
      onCancel={handleCancel}
      onClose={handleClose}
    >
      <div className={layout}>
        <h2 ref={titleRef} id={titleId} className={titleStyle}>
          {title}
        </h2>
        {children}
        {/* Closing comes first, so that focus starts on the safe choice. */}
        <div className={buttons}>
          <Button variant={action ? "text" : "primary"} onClick={onClose}>
            {closeText}
          </Button>
          {action}
        </div>
      </div>
    </dialog>
  );
}
