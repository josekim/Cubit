/** The heights of anything you press. Compact grows back on a touch screen, where a finger needs it. */
export function toControlHeights(heights: { default: string; compact: string }) {
  return {
    DEFAULT: { value: heights.default },
    compact: { value: { base: heights.compact, _touch: heights.default } },
  };
}
