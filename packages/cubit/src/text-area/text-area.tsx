import { useId } from "react";
import { describe, Field, type FieldProps, type OwnedByField } from "../field/field.tsx";
import { control } from "../field/field.styles.ts";
import type { RootProps } from "../props.ts";

export interface TextAreaProps extends FieldProps, Omit<RootProps<"textarea">, OwnedByField> {}

/**
 * Asks for more than one line, such as a message or a list of emails. Set `rows` to about as many lines as
 * you expect. People can drag it taller.
 *
 * For one line, use `TextField`.
 */
export function TextArea({ id: ownId, label, hint, error, rows = 3, ...props }: TextAreaProps) {
  const newId = useId();
  const id = ownId ?? newId;
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <textarea
        {...props}
        {...describe(id, { hint, error })}
        id={id}
        rows={rows}
        className={control}
      />
    </Field>
  );
}
