"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { type ReactNode, useRef } from "react";
import { css } from "../../styled-system/css/index.js";
import { Button } from "../button/button.tsx";

const fade = {
  transitionProperty: "[opacity]",
  transitionDuration: "base",
  "&[data-starting-style], &[data-ending-style]": { opacity: "0" },
} as const;

const backdrop = css({
  position: "fixed",
  inset: "0",
  zIndex: "overlay",
  bg: "backdrop",
  ...fade,
});
const viewport = css({
  position: "fixed",
  inset: "0",
  zIndex: "overlay",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  p: "4",
});
const popup = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  w: "container.md",
  maxW: "full",
  maxH: "full",
  p: { base: "6", sm: "12" },
  overflow: "auto",
  overscrollBehavior: "contain",
  bg: "surface",
  color: "text",
  _highContrast: { border: "control" },
  borderRadius: "xl",
  ...fade,
});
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
 * It keeps keyboard focus inside and puts it back on closing. Pressing outside doesn't close it, so a
 * stray tap can't lose someone's work. Its contents start fresh each time.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  action,
  closeText = "Close",
}: DialogProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  return (
    <Base.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
      disablePointerDismissal
    >
      <Base.Portal>
        <Base.Backdrop className={backdrop} />
        <Base.Viewport className={viewport}>
          <Base.Popup
            ref={popupRef}
            className={popup}
            initialFocus={(openedBy) => {
              const element = popupRef.current;
              // In a long dialog the first control could be below the text, so start at the top. On a
              // touch screen, focusing a field would bring up the keyboard.
              const isLong = element && element.scrollHeight > element.clientHeight;
              return isLong || openedBy === "touch" ? element : true;
            }}
          >
            <Base.Title className={titleStyle}>{title}</Base.Title>
            {children}
            {/* Closing comes first, so that focus starts on the safe choice. */}
            <div className={buttons}>
              <Base.Close
                render={<Button variant={action ? "text" : "primary"}>{closeText}</Button>}
              />
              {action}
            </div>
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Base.Root>
  );
}
