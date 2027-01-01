/** Any CSS color, though contrast is only measured for ones written as #rrggbb. */
export interface ThemeColor {
  light: string;
  dark: string;
}

/**
 * Every color in Cubit, named by job. The values are the prototype's proposal, so replace them
 * freely: `pnpm test` checks the contrast of every pairing, and components only use the names.
 */
export const colors = {
  /** Page background. */
  page: { light: "#ffffff", dark: "#15171c" },
  /** Cards, fields, dialogs and menus. */
  surface: { light: "#ffffff", dark: "#1e2128" },
  /** Hovered rows, menu items and quiet buttons. */
  "surface.hover": { light: "#e6e8ec", dark: "#2c313b" },
  /** Recessed areas behind surfaces. */
  "surface.sunken": { light: "#f1f2f4", dark: "#0e1014" },
  /** Main text. */
  text: { light: "#15171c", dark: "#f2f3f5" },
  /** Secondary text. */
  "text.muted": { light: "#535966", dark: "#aeb4c0" },
  /** Dividers and card edges, decoration only. */
  border: { light: "#d9dce2", dark: "#363b46" },
  /** Edges of fields, checkboxes and switches. */
  "border.control": { light: "#727988", dark: "#858d9d" },
  /** Focus ring, the same on every component. */
  focus: { light: "#15171c", dark: "#ffffff" },
  /** Main button and selected controls. */
  accent: { light: "#2443c4", dark: "#a5b6ff" },
  /** Hovered main button. */
  "accent.hover": { light: "#1b34a0", dark: "#c3ceff" },
  /** Info messages and selected items. */
  "accent.subtle": { light: "#e6eafb", dark: "#262f5c" },
  /** Links and accent-colored text. */
  "accent.text": { light: "#2443c4", dark: "#a5b6ff" },
  /** Text and icons on accent. */
  onAccent: { light: "#ffffff", dark: "#10163a" },
  /** Destructive buttons and invalid fields. */
  danger: { light: "#b3261e", dark: "#ffa59d" },
  /** Hovered destructive button. */
  "danger.hover": { light: "#8f1c16", dark: "#ffc4be" },
  /** Error message background. */
  "danger.subtle": { light: "#fdeae8", dark: "#4f201c" },
  /** Error text. */
  "danger.text": { light: "#b3261e", dark: "#ffa59d" },
  /** Text and icons on danger. */
  onDanger: { light: "#ffffff", dark: "#3b0905" },
  /** Success background. */
  "success.subtle": { light: "#e0f3e7", dark: "#1a3d28" },
  /** Success text and icons. */
  "success.text": { light: "#17653a", dark: "#86d9a5" },
  /** Warning background. */
  "warning.subtle": { light: "#fdf0cf", dark: "#45340f" },
  /** Warning text and icons. */
  "warning.text": { light: "#7a4b00", dark: "#f3c768" },
  /** Dims the page behind a dialog. */
  backdrop: { light: "#0b0d1299", dark: "#0b0d1299" },
} as const satisfies Record<string, ThemeColor>;

export type ColorName = keyof typeof colors;
export type Colors = Record<ColorName, ThemeColor>;

/** `"surface.hover"` becomes the nesting Panda expects, with DEFAULT for a name that has children. */
export function toColorTokens(source: Partial<Colors>) {
  const result: Record<string, Record<string, { value: { base: string; _dark: string } }>> = {};
  for (const [name, { light, dark }] of Object.entries(source)) {
    const [group = name, shade = "DEFAULT"] = name.split(".");
    result[group] = { ...result[group], [shade]: { value: { base: light, _dark: dark } } };
  }
  return result;
}
