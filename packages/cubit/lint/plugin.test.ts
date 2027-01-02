import { RuleTester } from "oxlint/plugins-dev";
import { describe, it } from "vitest";
import plugin from "./plugin.js";

RuleTester.describe = describe;
RuleTester.it = it;

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });

tester.run("no-raw-color", plugin.rules["no-raw-color"], {
  valid: [
    `css({ color: "text", bg: { base: "surface", _hover: "surface.hover" } })`,
    // Looks like a hex color, but is a link.
    `<a href="#face">Face</a>`,
    `const link = { href: "#add" }`,
    `css({ color: "var(--from-server)" })`,
  ],
  invalid: [
    { code: `css({ color: "[#fff]" })`, errors: 1 },
    { code: `css({ bg: { _hover: "rgb(0 0 0)" } })`, errors: 1 },
    { code: `<p style={{ color: dark ? "#ffffff" : undefined }} />`, errors: 1 },
    { code: `css({ "--tone": "#fff" })`, errors: 1 },
    { code: "css({ backgroundImage: `linear-gradient(${angle}, #fff, #000)` })", errors: 1 },
    { code: `<path fill="#fff" />`, errors: 1 },
  ],
});

tester.run("no-focus-removal", plugin.rules["no-focus-removal"], {
  valid: [
    `css({ outlineColor: "focus", outlineWidth: "thick" })`,
    `css({ border: "none" })`,
    `css({ outlineOffset: "0" })`,
  ],
  invalid: [
    { code: `css({ outline: "none" })`, errors: 1 },
    { code: `css({ outline: 0 })`, errors: 1 },
    { code: `css({ outline: "none !important" })`, errors: 1 },
    { code: `css({ outlineStyle: { base: "solid", _focusVisible: "none" } })`, errors: 1 },
    { code: `<button style={{ outline: "0" }} />`, errors: 1 },
  ],
});

tester.run("prefer-component", plugin.rules["prefer-component"], {
  valid: [
    `<Button>Save</Button>`,
    `<styled.button type="button">Save</styled.button>`,
    `<input type="hidden" name="id" value="4" />`,
    `<input type="range" />`,
    // Could be any type.
    `<input type={type} />`,
    `<input type={many ? "checkbox" : "radio"} />`,
    `<input {...props} />`,
  ],
  invalid: [
    { code: `<button type="button">Save</button>`, errors: [{ message: /Use `Button`/ }] },
    { code: `<progress value={1} />`, errors: 1 },
    { code: `<dialog open />`, errors: 1 },
    { code: `<select />`, errors: [{ message: /Use `Select`/ }] },
    { code: `<textarea />`, errors: [{ message: /Use `TextArea`/ }] },
    { code: `<input name="title" />`, errors: [{ message: /Use `TextField`/ }] },
    { code: `<input type="date" />`, errors: [{ message: /Use `TextField`/ }] },
    { code: `<input type={"checkbox"} />`, errors: [{ message: /Use `Checkbox`/ }] },
  ],
});
