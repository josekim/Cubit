import { fileURLToPath } from "node:url";

// The elements that jsx-a11y has something to say about. It only knows lowercase tags, so without
// this it skips `styled.button`. Cubit components belong here too, so that a button without a label is
// reported.
const styledElements = `
  a area article aside audio blockquote button canvas dd details dialog div dl dt em
  fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr iframe img input label
  legend li main menu meter nav object ol optgroup option output p pre progress section
  select span strong summary svg table tbody td textarea tfoot th thead time tr ul video
`
  .trim()
  .split(/\s+/);

/**
 * The oxlint config that apps and Cubit itself extend.
 *
 * oxlint doesn't pass `settings` on through `extends`, so they have to be repeated:
 * `defineConfig({ extends: [cubit], settings: cubit.settings })`
 */
const config = {
  plugins: ["jsx-a11y", "react"],
  jsPlugins: [
    fileURLToPath(new URL("plugin.js", import.meta.url)),
    fileURLToPath(import.meta.resolve("@pandacss/eslint-plugin/oxlint")),
  ],
  settings: {
    "jsx-a11y": {
      components: {
        ...Object.fromEntries(styledElements.map((name) => [`styled.${name}`, name])),
        Button: "button",
        ButtonLink: "a",
        Checkbox: "input",
        // Not Select, because the rules miss its label when its options are in groups. Leaving out the
        // label is a type error anyway.
        TextArea: "textarea",
        TextField: "input",
      },
    },
  },
  rules: {
    "jsx-a11y/alt-text": "error",
    "jsx-a11y/anchor-has-content": "error",
    "jsx-a11y/anchor-is-valid": "error",
    "jsx-a11y/aria-activedescendant-has-tabindex": "error",
    "jsx-a11y/aria-props": "error",
    "jsx-a11y/aria-proptypes": "error",
    "jsx-a11y/aria-role": "error",
    "jsx-a11y/aria-unsupported-elements": "error",
    "jsx-a11y/autocomplete-valid": "error",
    "jsx-a11y/click-events-have-key-events": "error",
    "jsx-a11y/control-has-associated-label": "error",
    "jsx-a11y/heading-has-content": "error",
    "jsx-a11y/html-has-lang": "error",
    "jsx-a11y/iframe-has-title": "error",
    "jsx-a11y/img-redundant-alt": "error",
    "jsx-a11y/interactive-supports-focus": "error",
    "jsx-a11y/label-has-associated-control": "error",
    "jsx-a11y/lang": "error",
    "jsx-a11y/media-has-caption": "error",
    "jsx-a11y/mouse-events-have-key-events": "error",
    "jsx-a11y/no-access-key": "error",
    "jsx-a11y/no-aria-hidden-on-focusable": "error",
    "jsx-a11y/no-autofocus": "error",
    "jsx-a11y/no-distracting-elements": "error",
    "jsx-a11y/no-interactive-element-to-noninteractive-role": "error",
    "jsx-a11y/no-noninteractive-element-interactions": "error",
    "jsx-a11y/no-noninteractive-element-to-interactive-role": "error",
    "jsx-a11y/no-noninteractive-tabindex": "error",
    "jsx-a11y/no-redundant-roles": "error",
    "jsx-a11y/no-static-element-interactions": "error",
    "jsx-a11y/prefer-tag-over-role": "error",
    "jsx-a11y/role-has-required-aria-props": "error",
    "jsx-a11y/role-supports-aria-props": "error",
    "jsx-a11y/scope": "error",
    "jsx-a11y/tabindex-no-positive": "error",

    "cubit/no-focus-removal": "error",
    "cubit/no-raw-color": "error",
    "cubit/prefer-component": "error",

    // Ways to run injected scripts.
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error",
    "react/no-danger": "error",
    "react/jsx-no-script-url": "error",
    // A framed page can do less to this one, and a new tab can't see where it came from.
    "react/iframe-missing-sandbox": "error",
    "react/jsx-no-target-blank": "error",

    // Styles that Panda would silently leave out of the CSS.
    "@pandacss/file-not-included": "error",
    "@pandacss/no-dynamic-styling": "error",
    "@pandacss/no-invalid-nesting": "error",
    "@pandacss/no-invalid-token-paths": "error",
    // Only a warning, so an upgrade doesn't break an app before it had time to change.
    "@pandacss/no-deprecated": "warn",
    // Ways around the tokens that the type check allows.
    "@pandacss/no-important": "error",
    "@pandacss/no-primitive-token": ["error", { categories: ["colors"] }],
    "@pandacss/prefer-token": ["error", {}],
  },
  overrides: [
    // Where an app defines its theme, so raw colors are the point.
    { files: ["**/panda.config.ts"], rules: { "cubit/no-raw-color": "off" } },
  ],
};

export default config;
