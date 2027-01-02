import { useId } from "react";
import { describe, Field, type FieldProps, type OwnedByField } from "../field/field.tsx";
import { control } from "../field/field.styles.ts";
import type { RootProps } from "../props.ts";

export interface TextFieldProps
  extends FieldProps, Omit<RootProps<"input">, OwnedByField | "type"> {
  type?: "date" | "email" | "number" | "password" | "search" | "tel" | "text" | "time" | "url";
}

/**
 * Asks for something short: a name, a number with `type="number"`, or a date with `type="date"`.
 *
 * For more than one line, use `TextArea`. To choose from a list, use `Select`. For digits that aren't an
 * amount, such as a code, use `inputMode="numeric"` instead of `type="number"`.
 *
 * It passes `name`, `value`, `onChange`, `onBlur` and `ref` to the input, so it works in a plain form, in
 * React Hook Form with `{...register("name")}`, and in TanStack Form.
 */
export function TextField({
  id: ownId,
  label,
  hint,
  error,
  type = "text",
  ...props
}: TextFieldProps) {
  const newId = useId();
  const id = ownId ?? newId;
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <input
        {...props}
        {...describe(id, { hint, error })}
        id={id}
        type={type}
        className={control}
      />
    </Field>
  );
}
