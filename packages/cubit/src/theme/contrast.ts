import type { Colors, ColorName } from "./colors.ts";

interface Pairing {
  minimum: 4.5 | 3;
  foreground: ColorName[];
  background: ColorName[];
}

/** What may sit on what. WCAG AA asks for 4.5 for text, and 3 for control borders and focus rings. */
const pairs: Pairing[] = [
  {
    minimum: 4.5,
    foreground: [
      "text",
      "text.muted",
      "accent.text",
      "danger.text",
      "success.text",
      "warning.text",
    ],
    background: ["page", "surface", "surface.hover", "surface.sunken"],
  },
  { minimum: 4.5, foreground: ["onAccent"], background: ["accent", "accent.hover"] },
  { minimum: 4.5, foreground: ["onDanger"], background: ["danger", "danger.hover"] },
  {
    minimum: 4.5,
    foreground: ["text", "text.muted", "accent.text"],
    background: ["accent.subtle"],
  },
  { minimum: 4.5, foreground: ["text", "danger.text"], background: ["danger.subtle"] },
  { minimum: 4.5, foreground: ["text", "success.text"], background: ["success.subtle"] },
  { minimum: 4.5, foreground: ["text", "warning.text"], background: ["warning.subtle"] },
  {
    minimum: 3,
    foreground: ["focus", "border.control", "accent", "danger"],
    background: ["page", "surface", "surface.hover", "surface.sunken", "accent.subtle"],
  },
  {
    minimum: 3,
    foreground: ["category.1", "category.2", "category.3", "category.4"],
    background: ["page", "surface", "surface.sunken", "accent.subtle"],
  },
  // The words in a pill, on its own tint and on the plain one.
  { minimum: 4.5, foreground: ["category.1"], background: ["categorySubtle.1", "surface"] },
  { minimum: 4.5, foreground: ["category.2"], background: ["categorySubtle.2", "surface"] },
  { minimum: 4.5, foreground: ["category.3"], background: ["categorySubtle.3", "surface"] },
  { minimum: 4.5, foreground: ["category.4"], background: ["categorySubtle.4", "surface"] },
  // A line of this color goes around the marker.
  { minimum: 3, foreground: ["marker"], background: ["surface"] },
];

/** Without its outline, a progress bar's empty part and marker have to stand out by themselves. */
const pairsWithoutBarOutline: Pairing[] = [
  { minimum: 3, foreground: ["surface.hover"], background: ["page", "surface", "surface.sunken"] },
  { minimum: 3, foreground: ["marker"], background: ["surface.hover", "accent"] },
];

const canMeasure = (color: string) => /^#[\da-f]{6}$/i.test(color);

/** WCAG relative luminance, from 0 for black to 1 for white. */
function luminance(hex: string) {
  const channel = (start: number) => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

export function contrastRatio(a: string, b: string) {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** One line for every pairing that is too close or can't be measured, in light and in dark. */
export function findContrastProblems(colors: Colors, { barOutline = true } = {}) {
  const problems: string[] = [];
  for (const { minimum, foreground, background } of [
    ...pairs,
    ...(barOutline ? [] : pairsWithoutBarOutline),
  ]) {
    for (const mode of ["light", "dark"] as const) {
      for (const front of foreground) {
        for (const back of background) {
          const pairing = `${mode}: ${front} on ${back}`;
          const [frontColor, backColor] = [colors[front][mode], colors[back][mode]];
          if (!canMeasure(frontColor) || !canMeasure(backColor)) {
            problems.push(`${pairing} can't be measured, because it isn't written as #rrggbb`);
            continue;
          }
          const ratio = contrastRatio(frontColor, backColor);
          if (ratio < minimum) {
            // Rounded down, so 4.49 doesn't read as a passing 4.5.
            const shown = Math.floor(ratio * 100) / 100;
            problems.push(`${pairing} is ${shown}, needs ${minimum}`);
          }
        }
      }
    }
  }
  return problems;
}
