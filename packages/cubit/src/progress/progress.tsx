import { useId } from "react";
import {
  amount,
  bar,
  hidden,
  key,
  keyLine,
  line,
  name,
  overlay,
  root,
  row,
  track,
} from "./progress.styles.ts";
import type { RootProps } from "../props.ts";

export interface ProgressProps extends Omit<
  RootProps<"progress">,
  "aria-describedby" | "aria-label" | "aria-labelledby" | "aria-valuetext" | "children" | "id"
> {
  /** What is moving forward, such as "Books read". */
  label: string;
  /** Hides the label and amount, for when the text around it already shows both. They're still read out. */
  hideLabel?: boolean;
  value: number;
  max?: number;
  /** The amount in words, such as "12 of 40 books". Without it, this is a percentage. */
  valueText?: string;
  /** Marks a point to compare with, such as where you'd be at a steady pace. */
  marker?: {
    value: number;
    label: string;
    /** Hides the label, for when text nearby already says it. It's still read out. */
    hideLabel?: boolean;
  };
}

/**
 * Shows how far along something is, such as a goal or an upload.
 *
 * For an action of one button, use `Button` with `pending`. It doesn't announce changes by itself, so
 * when reaching the end matters, also say so in an element with `role="status"`.
 */
export function Progress({
  label,
  hideLabel = false,
  value,
  max = 100,
  valueText,
  marker,
  ...props
}: ProgressProps) {
  const id = useId();
  const shareOf = (part: number) => (max > 0 ? Math.min(Math.max(part / max, 0), 1) * 100 : 0);
  // Rounded down, so it never says 100% before it gets there.
  const text = valueText ?? `${Math.floor(shareOf(value))}%`;

  return (
    <div className={root}>
      <div className={hideLabel ? hidden : row}>
        <label htmlFor={id} className={name}>
          {label}
        </label>
        {/* The bar itself already tells a screen reader the amount. */}
        <span aria-hidden className={amount}>
          {text}
        </span>
      </div>
      <div className={track}>
        <progress
          {...props}
          id={id}
          className={bar}
          value={shareOf(value)}
          max={100}
          aria-valuetext={text}
          aria-describedby={marker && `${id}-marker`}
        />
        {marker && (
          <svg aria-hidden className={overlay}>
            <rect
              x={`${shareOf(marker.value)}%`}
              transform="translate(-1.5)"
              width="3"
              height="100%"
              className={line}
            />
          </svg>
        )}
      </div>
      {marker && (
        <p id={`${id}-marker`} className={marker.hideLabel ? hidden : key}>
          <svg aria-hidden width="3" className={keyLine}>
            <rect width="3" height="100%" className={line} />
          </svg>
          {marker.label}
        </p>
      )}
    </div>
  );
}
