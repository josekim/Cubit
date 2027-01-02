/** Any CSS color, though contrast is only measured for ones written as #rrggbb. */
export interface ThemeColor {
  light: string;
  dark: string;
}

/**
 * Every color in Cubit, named by job. Components only use the names, so a theme can change any
 * value, and `pnpm test` checks the contrast of every pairing.
 *
 * The default look is warm neutrals with near-black actions and no red. A state is told by its
 * words and a small `status` dot, never by colored text or a colored background. The dots are too
 * light to stand alone, so always put words next to one.
 */
export const colors = {
  /** Page background. */
  page: { light: "#ffffff", dark: "#0c0a09" },
  /** Cards, fields, dialogs and menus. */
  surface: { light: "#ffffff", dark: "#1d1816" },
  /** Hovered rows, menu items and quiet buttons. */
  "surface.hover": { light: "#e7e5e4", dark: "#2b2522" },
  /** Large rounded panels that cards sit on. */
  "surface.sunken": { light: "#f3f1f1", dark: "#1c1917" },
  /** Main text. */
  text: { light: "#0c0a09", dark: "#fbfaf9" },
  /** Secondary text and small print. */
  "text.muted": { light: "#6b5f58", dark: "#d8d2d0" },
  /** Dividers and card edges, decoration only. */
  border: { light: "#473c391f", dark: "#ffffff1f" },
  /** Edges of fields, checkboxes and switches. */
  "border.control": { light: "#7d726c", dark: "#8f857f" },
  /** Focus ring, the same on every component. */
  focus: { light: "#0c0a09", dark: "#fbfaf9" },
  /** Main button and selected controls. */
  accent: { light: "#0c0a09", dark: "#fbfaf9" },
  /** Hovered main button. */
  "accent.hover": { light: "#292726", dark: "#dedcdb" },
  /** Selected items. */
  "accent.subtle": { light: "#e7e5e4", dark: "#2b2522" },
  /** Links, which are also underlined. */
  "accent.text": { light: "#0c0a09", dark: "#fbfaf9" },
  /** Text and icons on accent. */
  onAccent: { light: "#fbfaf9", dark: "#0c0a09" },
  /** Destructive buttons and the edges of invalid fields. */
  danger: { light: "#0c0a09", dark: "#fbfaf9" },
  /** Hovered destructive button. */
  "danger.hover": { light: "#292726", dark: "#dedcdb" },
  /** Error message background. */
  "danger.subtle": { light: "#e7e5e4", dark: "#2b2522" },
  /** Error text. */
  "danger.text": { light: "#0c0a09", dark: "#fbfaf9" },
  /** Text and icons on danger. */
  onDanger: { light: "#fbfaf9", dark: "#0c0a09" },
  /** Success background. */
  "success.subtle": { light: "#e7e5e4", dark: "#2b2522" },
  /** Success text. */
  "success.text": { light: "#0c0a09", dark: "#fbfaf9" },
  /** Warning background. */
  "warning.subtle": { light: "#e7e5e4", dark: "#2b2522" },
  /** Warning text. */
  "warning.text": { light: "#0c0a09", dark: "#fbfaf9" },
  /** Dot beside words about something finished. */
  "status.done": { light: "#059669", dark: "#059669" },
  /** Dot beside words about something wrong, such as an error. */
  "status.attention": { light: "#f59e0b", dark: "#f59e0b" },
  /** Dot beside words about something still waiting. */
  "status.pending": { light: "#ffb800", dark: "#ffb800" },
  /** Dot beside any other status. */
  "status.info": { light: "#0069a8", dark: "#0069a8" },
  /** Dots and the words in pills, to tell kinds of things apart. They mean nothing by themselves. */
  "category.1": { light: "#0f766e", dark: "#2dbfae" },
  "category.2": { light: "#8b4a86", dark: "#cf8fca" },
  "category.3": { light: "#8a5a3c", dark: "#cf9a78" },
  "category.4": { light: "#4f6390", dark: "#93a8d8" },
  /** The line that `Progress` can draw to compare with. */
  marker: { light: "#0c0a09", dark: "#fbfaf9" },
  /** Behind the words in a category's pill. */
  "categorySubtle.1": { light: "#d8eeeb", dark: "#123330" },
  "categorySubtle.2": { light: "#f3e4f1", dark: "#3b2439" },
  "categorySubtle.3": { light: "#f6e8df", dark: "#3c281c" },
  "categorySubtle.4": { light: "#e3e8f4", dark: "#242d42" },
  /** Dims the page behind a dialog. */
  backdrop: { light: "#0c0a0999", dark: "#0c0a0999" },
} as const satisfies Record<string, ThemeColor>;

export type ColorName = keyof typeof colors;
export type Colors = Record<ColorName, ThemeColor>;

/**
 * Sets a value again wherever `data-theme` is, so a dark panel can sit in a light page and the
 * other way around.
 */
export function perTheme(light: string, dark: string) {
  return { value: { base: light, _dark: dark, _light: light } };
}

/** `"surface.hover"` becomes the nesting Panda expects, with DEFAULT for a name that has children. */
export function toColorTokens(source: Partial<Colors>) {
  const result: Record<string, Record<string, ReturnType<typeof perTheme>>> = {};
  for (const [name, { light, dark }] of Object.entries(source)) {
    const [group = name, shade = "DEFAULT"] = name.split(".");
    result[group] = { ...result[group], [shade]: perTheme(light, dark) };
  }
  return result;
}
