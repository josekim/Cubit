import { type ComponentProps, useId } from "react";
import { box, frame, row, tick, words } from "./checkbox.styles.ts";
import { describe, FieldError, type FieldProps, Hint, type OwnedByField } from "../field/field.tsx";
import type { RootProps } from "../props.ts";

/** One box with its label, which `CheckboxGroup` uses as well. Not exported from Cubit. */
export function CheckboxRow({
  label,
  ...props
}: Omit<ComponentProps<"input">, "className" | "type"> & { label: string }) {
  return (
    <label className={row}>
      <span className={frame}>
        <input {...props} type="checkbox" className={box} />
        <svg viewBox="0 0 24 24" aria-hidden="true" className={tick}>
          <path d="m6 12.5 4 4 8-9" />
        </svg>
      </span>
      <span className={words}>{label}</span>
    </label>
  );
}

export interface CheckboxProps
  extends FieldProps, Omit<RootProps<"input">, OwnedByField | "type"> {}

/**
 * Turns one thing on or off, or agrees to something. Word the label so that checking it means yes. It
 * takes effect when the form is sent.
 *
 * For several boxes that answer one question, use `CheckboxGroup`. To pick one of a list, use `Select`.
 *
 * A form sends nothing for a box that isn't checked, and "on" for one that is, unless it has a `value`.
 */
export function Checkbox({ id: ownId, label, hint, error, ...props }: CheckboxProps) {
  const newId = useId();
  const id = ownId ?? newId;
  return (
    <div>
      <CheckboxRow {...props} {...describe(id, { hint, error })} id={id} label={label} />
      <Hint id={id} hint={hint} />
      <FieldError id={id} error={error} />
    </div>
  );
}
