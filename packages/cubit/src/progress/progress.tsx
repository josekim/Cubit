import { useId } from "react";
import { css } from "../../styled-system/css/index.js";
import type { RootProps } from "../props.ts";

const root = css({ display: "flex", flexDirection: "column", gap: "2", color: "text" });
const row = css({ display: "flex", justifyContent: "space-between", gap: "4" });
const hidden = css({ srOnly: true });
const name = css({ fontWeight: "strong" });
const amount = css({ flexShrink: "0", fontVariantNumeric: "tabular-nums" });

const track = css({ position: "relative", display: "flex" });
// The browser's own progress element. Its fill needs no inline style, which a strict content
// security policy would block.
const bar = css({
  appearance: "none",
  w: "full",
  h: "bar",
  border: "control",
  borderRadius: "full",
  overflow: "hidden",
  bg: "surface.hover",
  "&::-webkit-progress-bar": { bg: "surface.hover" },
  "&::-webkit-progress-value": { bg: "accent" },
  "&::-moz-progress-bar": { bg: "accent" },
  // High contrast mode would drop the fill. These colors already stand out from each other.
  forcedColorAdjust: "none",
});

const overlay = css({
  position: "absolute",
  insetInline: "0",
  top: "-1",
  w: "full",
  h: "icon.md",
  overflow: "visible",
  pointerEvents: "none",
  _rtl: { transform: "scaleX(-1)" },
});
// The outline keeps the line visible on the filled part too.
const line = css({
  stroke: "surface",
  strokeWidth: "thick",
  paintOrder: "stroke",
});
const key = css({ display: "flex", alignItems: "center", gap: "2", textStyle: "sm" });
const keyLine = css({ h: "icon.sm", flexShrink: "0" });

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
  marker?: { value: number; label: string };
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
              fill="currentColor"
              className={line}
            />
          </svg>
        )}
      </div>
      {marker && (
        <p id={`${id}-marker`} className={key}>
          <svg aria-hidden width="3" className={keyLine}>
            <rect width="3" height="100%" fill="currentColor" className={line} />
          </svg>
          {marker.label}
        </p>
      )}
    </div>
  );
}
