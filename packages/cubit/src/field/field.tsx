import type { ReactNode } from "react";
import { hintStyle, labelStyle, root } from "./field.styles.ts";
import { ErrorMessage } from "../error-message/error-message.tsx";

/** What every form field takes, next to the props of its own element. */
export interface FieldProps {
  /** Always visible. Name what goes in, such as "Due date". Say so here if it's optional. */
  label: string;
  /** Anything else to know before answering, such as "They will see this." */
  hint?: string;
  /** What is wrong and how to fix it. It's read out when it appears. Leave it empty when all is well. */
  error?: string | null;
}

/** Props that a field sets by itself, from its label, hint and error. */
export type OwnedByField =
  | "aria-describedby"
  | "aria-errormessage"
  | "aria-invalid"
  | "aria-label"
  | "aria-labelledby"
  | "children";

/** Ties a control to the hint and error that `Hint` and `FieldError` show. */
export function describe(id: string, { hint, error }: Pick<FieldProps, "error" | "hint">) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return {
    "aria-describedby": describedBy || undefined,
    "aria-invalid": error ? true : undefined,
  };
}

export function Hint({ id, hint }: Pick<FieldProps, "hint"> & { id: string }) {
  return hint ? (
    <p id={`${id}-hint`} className={hintStyle}>
      {hint}
    </p>
  ) : null;
}

export function FieldError({ id, error }: Pick<FieldProps, "error"> & { id: string }) {
  return error ? <ErrorMessage id={`${id}-error`}>{error}</ErrorMessage> : null;
}

/** The label, hint and error around a control. Not exported from Cubit: use `TextField` and the like. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={root}>
      <label htmlFor={id} className={labelStyle}>
        {label}
      </label>
      <Hint id={id} hint={hint} />
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}
