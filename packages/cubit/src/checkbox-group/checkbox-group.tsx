import { type ChangeEventHandler, type FocusEventHandler, type RefCallback, useId } from "react";
import { legend, options as optionsStyle, root } from "./checkbox-group.styles.ts";
import { CheckboxRow } from "../checkbox/checkbox.tsx";
import { describe, FieldError, type FieldProps, Hint } from "../field/field.tsx";

export interface CheckboxGroupProps extends FieldProps {
  id?: string;
  /** Every box sends its value under this name. Read them with `formData.getAll(name)`. */
  name: string;
  options: { value: string; label: string; disabled?: boolean }[];
  /** The values that are checked. Needs `onChange`. To let the form keep track, use `defaultValue`. */
  value?: string[];
  /** The values that start checked. */
  defaultValue?: string[];
  /** Runs for the box that changed. Its `event.target` has the `value` and whether it's `checked`. */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  disabled?: boolean;
  /** Runs for every box. */
  ref?: RefCallback<HTMLInputElement>;
}

/**
 * Asks one question with several answers, where people can pick any number of them.
 *
 * For a single box, use `Checkbox`. To pick only one, use `Select`.
 *
 * With React Hook Form, `{...register("days")}` gives an array of the checked values, if its default value
 * is an array too.
 */
export function CheckboxGroup({
  id: ownId,
  label,
  hint,
  error,
  name,
  options,
  value,
  defaultValue,
  onChange,
  onBlur,
  disabled,
  ref,
}: CheckboxGroupProps) {
  const newId = useId();
  const id = ownId ?? newId;
  const { "aria-describedby": describedBy, "aria-invalid": invalid } = describe(id, {
    hint,
    error,
  });
  return (
    <fieldset id={id} aria-describedby={describedBy} className={root}>
      <legend className={legend}>{label}</legend>
      <Hint id={id} hint={hint} />
      <div className={optionsStyle}>
        {options.map((option) => (
          // Each prop by name, because a form library may also pass `required`, which would be for every box.
          <CheckboxRow
            key={option.value}
            ref={ref}
            name={name}
            label={option.label}
            value={option.value}
            checked={value?.includes(option.value)}
            defaultChecked={value ? undefined : defaultValue?.includes(option.value)}
            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled === true || option.disabled}
            aria-invalid={invalid}
          />
        ))}
      </div>
      <FieldError id={id} error={error} />
    </fieldset>
  );
}
