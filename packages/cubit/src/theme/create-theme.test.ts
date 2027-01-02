import { expect, test, vi } from "vitest";
import { colors } from "./colors.ts";
import { contrastRatio, findContrastProblems } from "./contrast.ts";
import { createTheme } from "./create-theme.ts";

test("measures contrast the way WCAG does", () => {
  expect(contrastRatio("#000000", "#ffffff")).toBe(21);
  // The lightest gray that passes on white, and the first one that doesn't.
  expect(contrastRatio("#767676", "#ffffff")).toBeGreaterThan(4.5);
  expect(contrastRatio("#777777", "#ffffff")).toBeLessThan(4.5);
});

test("Cubit's own colors are readable in light and dark", () => {
  expect(findContrastProblems(colors)).toEqual([]);
});

test("a theme only changes the colors it names", () => {
  const accent = { light: "#7a3fb8", dark: "#c9a2f2" };
  const theme = createTheme({ colors: { accent } });

  expect(theme.theme.extend.tokens).toEqual({
    fonts: {},
    radii: {},
    fontSizes: {},
    lineHeights: {},
    fontWeights: {},
    letterSpacings: {},
  });
  expect(theme.theme.extend.semanticTokens).toEqual({
    colors: {
      accent: {
        DEFAULT: { value: { base: accent.light, _dark: accent.dark, _light: accent.light } },
      },
    },
    sizes: {},
  });
});

test("a theme that is hard to read gets a warning, even for only one mode", () => {
  const warn = vi.spyOn(console, "warn").mockReturnValue();

  createTheme({ colors: { "text.muted": { light: "#6b5f58", dark: "#6b5f58" } } });
  expect(warn).toHaveBeenCalledWith(
    expect.stringMatching(/dark: text\.muted on page is 3\.\d+, needs 4\.5/),
  );
  expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("light:"));

  createTheme({ colors: { text: { light: "oklch(0.2 0 0)", dark: "#ffffff" } } });
  expect(warn).toHaveBeenLastCalledWith(expect.stringContaining("can't be measured"));
});

test("a progress bar without its outline gets a warning when its colors are too close", () => {
  const warn = vi.spyOn(console, "warn").mockReturnValue();
  warn.mockClear();

  createTheme({ progress: { height: "20px", rounded: true, slide: { duration: "600ms" } } });
  expect(warn).not.toHaveBeenCalled();

  createTheme({ progress: { outline: false } });
  expect(warn).toHaveBeenCalledWith(
    expect.stringMatching(/light: surface\.hover on surface is 1\.\d+, needs 3/),
  );
});

test("a theme can change one kind of button and leave the other alone", () => {
  const { tokens, semanticTokens } = createTheme({
    text: { button: { size: "1rem", lineHeight: "1.25" } },
    button: { primary: { height: "3.5rem", size: "1.0625rem", weight: 700 } },
  }).theme.extend;

  expect(tokens.fontSizes).toEqual({
    button: { value: "1rem" },
    primaryButton: { value: "1.0625rem" },
  });
  expect(tokens.fontWeights).toEqual({ primaryButton: { value: "700" } });
  expect(tokens.letterSpacings).toEqual({});
  expect(semanticTokens.sizes).toEqual({ primaryButton: { value: "3.5rem" } });
});

test("a theme gets a warning when its controls are too small to tap", () => {
  const warn = vi.spyOn(console, "warn").mockReturnValue();
  warn.mockClear();

  createTheme({ controlHeight: { default: "2.75rem", compact: "2rem" } });
  createTheme({ controlHeight: { default: "calc(3rem + 1px)", compact: "2rem" } });
  expect(warn).not.toHaveBeenCalled();

  createTheme({ controlHeight: { default: "2.5rem", compact: "2rem" } });
  expect(warn).toHaveBeenCalledWith(expect.stringContaining("2.5rem is 40px, needs 44px"));

  createTheme({ button: { primary: { height: "3.5rem" }, text: { height: "40px" } } });
  expect(warn).toHaveBeenCalledTimes(2);
  expect(warn).toHaveBeenLastCalledWith(
    expect.stringContaining("button.text.height is too small to tap: 40px is 40px"),
  );
});
