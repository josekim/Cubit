import { root, text } from "./error-message.styles.ts";
import type { RootProps } from "../props.ts";

export type ErrorMessageProps = Omit<RootProps<"div">, "aria-live" | "role">;

/**
 * Says what went wrong with a form or a row, and what to do next. Screen readers read it out as soon as
 * it appears, so only render it when there is an error: `{error && <ErrorMessage>{error}</ErrorMessage>}`.
 *
 * Put it right after the button that caused it. Remove it when the person tries again, or the same
 * message isn't read out a second time.
 *
 * For one field, pass `error` to that field. For good news, use a `Badge` in an element with
 * `role="status"`.
 */
export function ErrorMessage({ children, ...props }: ErrorMessageProps) {
  return (
    <div {...props} role="alert" className={root}>
      <div className={text}>{children}</div>
    </div>
  );
}
