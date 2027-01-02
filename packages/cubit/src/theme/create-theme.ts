import { type Colors, colors, perTheme, toColorTokens } from "./colors.ts";
import { findContrastProblems } from "./contrast.ts";
import { findTapProblem, toControlHeights } from "./control-heights.ts";

export type { ColorName, ThemeColor } from "./colors.ts";

type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "button";

export interface Theme {
  /** Each color needs a light and a dark value. The ones left out keep Cubit's. */
  colors?: Partial<Colors>;
  /** CSS font stacks. The app loads the fonts itself. */
  fonts?: { body?: string; mono?: string };
  /** Text sizes, each with its line height. Use rem, so they follow the reader's own setting. */
  text?: Partial<Record<TextSize, { size: string; lineHeight: string }>>;
  /** Heights of the things you press. Compact grows to the default one on a touch screen. */
  controlHeight?: { default: string; compact: string };
  /** The bar in `Progress`. What's left out keeps Cubit's look. */
  progress?: {
    /** As a CSS length. */
    height?: string;
    /**
     * False drops the line around the bar and its marker. The line is what makes the empty part easy
     * to see, so this warns when the colors aren't clear enough without it.
     */
    outline?: boolean;
    /** Rounds the end of the filled part and of the marker. */
    rounded?: boolean;
    /**
     * Slides to a new amount instead of jumping, such as `{ duration: "600ms" }`. It never slides for
     * people who ask for less motion, or in Firefox, which can't do it.
     */
    slide?: { duration: string; easing?: string };
  };
  /** Corner sizes, as CSS lengths. */
  radii?: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl" | "2xl", string>>;
}

function toTokens(values: Record<string, string | undefined> = {}) {
  return Object.fromEntries(
    Object.entries(values).flatMap(([name, value]) =>
      value === undefined ? [] : [[name, { value }]],
    ),
  );
}

/**
 * A Panda preset that gives an app its own look. Cubit only guarantees contrast for its own colors,
 * so this warns when the theme's are too close to read, and leaves the decision to its author.
 */
export function createTheme(theme: Theme) {
  const problems = findContrastProblems(
    { ...colors, ...theme.colors },
    { barOutline: theme.progress?.outline },
  );
  if (problems.length > 0) {
    console.warn(
      `Cubit: this theme has colors that may be hard to read:\n- ${problems.join("\n- ")}`,
    );
  }

  const tapProblem = theme.controlHeight && findTapProblem(theme.controlHeight.default);
  if (tapProblem) {
    console.warn(`Cubit: this theme's controlHeight.default is too small to tap: ${tapProblem}`);
  }

  const text = Object.entries(theme.text ?? {});
  const { controlHeight, progress } = theme;
  const noOutline = progress?.outline === false;

  return {
    name: "cubit-theme",
    theme: {
      extend: {
        tokens: {
          fonts: toTokens(theme.fonts),
          radii: {
            ...toTokens(theme.radii),
            ...(progress?.rounded && {
              bar: { fill: { value: "999px" }, marker: { value: "1.5px" } },
            }),
          },
          fontSizes: toTokens(Object.fromEntries(text.map(([name, { size }]) => [name, size]))),
          lineHeights: toTokens(
            Object.fromEntries(text.map(([name, { lineHeight }]) => [name, lineHeight])),
          ),
          ...(progress?.height && { sizes: toTokens({ bar: progress.height }) }),
          ...(noOutline && { borderWidths: toTokens({ marker: "0" }) }),
          ...(progress?.slide && {
            durations: toTokens({ bar: progress.slide.duration }),
            easings: toTokens({ bar: progress.slide.easing }),
          }),
        },
        semanticTokens: {
          colors: toColorTokens(theme.colors ?? {}),
          ...(controlHeight && { sizes: { control: toControlHeights(controlHeight) } }),
          ...(noOutline && { borders: { bar: perTheme("none", "none") } }),
        },
      },
    },
  };
}
