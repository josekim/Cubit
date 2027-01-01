import { type Colors, colors, toColorTokens } from "./colors.ts";
import { findContrastProblems } from "./contrast.ts";

export type { ColorName, ThemeColor } from "./colors.ts";

export interface Theme {
  /** Each color needs a light and a dark value. The ones left out keep Cubit's. */
  colors?: Partial<Colors>;
  /** CSS font stacks. The app loads the fonts itself. */
  fonts?: { body?: string; mono?: string };
  /** Corner sizes, as CSS lengths. */
  radii?: { sm?: string; md?: string; lg?: string };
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

  return {
    name: "cubit-theme",
    theme: {
      extend: {
        tokens: { fonts: toTokens(theme.fonts), radii: toTokens(theme.radii) },
        semanticTokens: { colors: toColorTokens(theme.colors ?? {}) },
      },
    },
  };
}
