/** The smallest comfortable size for a finger, in pixels. */
const TAP_SIZE = 44;

/** Says what is wrong with a height that is too small to tap. Only px and rem can be measured. */
export function findTapProblem(height: string) {
  const [, number, unit] = /^([\d.]+)(px|rem)$/.exec(height) ?? [];
  const pixels = Number(number) * (unit === "rem" ? 16 : 1);
  return pixels < TAP_SIZE ? `${height} is ${pixels}px, needs ${TAP_SIZE}px` : undefined;
}

/** The heights of anything you press. Compact grows back on a touch screen, where a finger needs it. */
export function toControlHeights(heights: { default: string; compact: string }) {
  return {
    DEFAULT: { value: heights.default },
    compact: { value: { base: heights.compact, _touch: heights.default } },
  };
}
