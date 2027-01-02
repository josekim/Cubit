import { css } from "../../styled-system/css/index.js";
import { type ButtonLook, buttonLook } from "./button-look.ts";
import type { RootProps } from "../props.ts";

const announcement = css({ srOnly: true });

type Pending =
  | {
      /** True while the action runs. Pass false when it isn't running, so the change is announced. */
      pending: boolean;
      /** What is happening, such as "Saving…". It replaces the label and is read out. */
      pendingText: string;
    }
  | { pending?: never; pendingText?: never };

export type ButtonProps = ButtonLook &
  Pending &
  Omit<RootProps<"button">, "aria-busy" | "aria-disabled" | "type"> & {
    /** Keeps the button reachable, so people can find it. Say nearby why it can't be used. */
    disabled?: boolean;
    type?: "button" | "submit";
  };

/**
 * Starts an action on this page. Start the label with a verb, such as "Save Changes".
 *
 * To go to another page, use `ButtonLink`. Before something that can't be undone, ask in a `Dialog`
 * whose button names the action.
 *
 * Inside a form, pass `type="submit"` to the button that sends it. A busy or disabled button doesn't
 * send the form, but Enter in a form with a single text field still can.
 */
export function Button({
  variant = "primary",
  type = "button",
  disabled = false,
  pending,
  pendingText,
  onClick,
  formAction,
  children,
  ...props
}: ButtonProps) {
  // The disabled attribute would drop keyboard focus. A plain button with no onClick does nothing
  // when pressed, so this needs no event handler and still works in a server component.
  const inert = disabled || pending === true;

  return (
    <>
      <button
        {...props}
        className={buttonLook(variant)}
        type={type === "submit" && !inert ? "submit" : "button"}
        aria-disabled={inert || undefined}
        aria-busy={pending === true || undefined}
        onClick={inert ? undefined : onClick}
        formAction={inert ? undefined : formAction}
      >
        {pending ? pendingText : children}
      </button>
      {pending !== undefined && <output className={announcement}>{pending && pendingText}</output>}
    </>
  );
}
