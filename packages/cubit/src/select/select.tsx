import { type ReactNode, useId } from "react";
import { arrow, select, wrapper } from "./select.styles.ts";
import { describe, Field, type FieldProps, type OwnedByField } from "../field/field.tsx";
import type { RootProps } from "../props.ts";

export interface SelectProps
  extends FieldProps, Omit<RootProps<"select">, OwnedByField | "multiple" | "size"> {
  /** `<option>` elements. Put them in `<optgroup label="…">` to group a long list. */
  children: ReactNode;
}

/**
 * Picks one thing from a list. It's the browser's own dropdown, so a phone shows its usual picker and
 * typing jumps to a match.
 *
 * It starts on the first option. To make people choose, start with `<option value="">Pick a shelf</option>`
 * and set `required`.
 *
 * To pick several, use `CheckboxGroup`. For yes or no, use `Checkbox`.
 */
export function Select({ id: ownId, label, hint, error, children, ...props }: SelectProps) {
  const newId = useId();
  const id = ownId ?? newId;
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className={wrapper}>
        <select {...props} {...describe(id, { hint, error })} id={id} className={select}>
          {children}
        </select>
        <svg viewBox="0 0 16 16" aria-hidden="true" className={arrow}>
          <path d="m3 6 5 5 5-5" />
        </svg>
      </div>
    </Field>
  );
}
