import { type Colors, colors, toColorTokens } from "./colors.ts";
import { findContrastProblems } from "./contrast.ts";
import { toControlHeights } from "./control-heights.ts";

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
  const problems = findContrastProblems({ ...colors, ...theme.colors });
  if (problems.length > 0) {
    console.warn(
      `Cubit: this theme has colors that may be hard to read:\n- ${problems.join("\n- ")}`,
    );
  }

  const text = Object.entries(theme.text ?? {});
  const { controlHeight } = theme;

  return {
    name: "cubit-theme",
    theme: {
      extend: {
        tokens: {
          fonts: toTokens(theme.fonts),
          radii: toTokens(theme.radii),
          fontSizes: toTokens(Object.fromEntries(text.map(([name, { size }]) => [name, size]))),
          lineHeights: toTokens(
            Object.fromEntries(text.map(([name, { lineHeight }]) => [name, lineHeight])),
          ),
        },
        semanticTokens: {
          colors: toColorTokens(theme.colors ?? {}),
          ...(controlHeight && { sizes: { control: toControlHeights(controlHeight) } }),
        },
      },
    },
  };
}
