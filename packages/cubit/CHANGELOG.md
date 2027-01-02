# Changelog

What changed for apps in each version. Before 1.0, a new middle number, such as 0.2.0, can need changes in
your app. They're listed under **Breaking**. Anything being removed is under **Deprecated** first.

## Unreleased

### Fixed

- `CheckboxGroup`: in React Hook Form with `progressive` on, a required group no longer makes every box
  required.

## 0.2.0

### Breaking

- Lint rejects `<input>`, `<select>` and `<textarea>`, and names the component to use instead. Inputs without
  a component, such as `type="hidden"` and `type="range"`, are fine.
- `Button` and `ButtonLink` no longer read the `button` text style. If your app changed it in its own Panda
  config, move those values to `button` in `createTheme`.

### Added

- Form fields with a visible label, a hint and an error: `TextField`, `TextArea`, `Select`, `Checkbox` and
  `CheckboxGroup`. They work in a plain form, in React Hook Form and in TanStack Form.
- `ErrorMessage` says what went wrong with a form or a row, and screen readers read it out.
- `createTheme` takes `button`, with a height, text size, line height, weight and letter spacing for `primary`
  and for `text` buttons. What's left out follows `text.button` and `controlHeight`, as before.
- The supported browsers are now fixed: Chrome and Edge 111, Safari 16.4 and Firefox 128, or newer.
- Lint warns about tokens that will be removed.
- `createTheme` warns when `controlHeight.default` or a button's height is under 44px, which is too small to tap.

### Fixed

- `Progress`: on a narrow screen or with large text, a long amount moves below the label instead of off the
  screen.
- `Button` and `ButtonLink` break a word that is wider than the screen, and so does text in the app itself.
- `Badge`, `SkipLink` and the marker label of `Progress` break such a word too.
- `ButtonLink` centers its text when it takes more than one line, as `Button` does.

## 0.1.0

The first release: tokens, themes, accessibility rules, `Badge`, `Button`, `ButtonLink`, `Card`, `Dialog`,
`Progress` and `SkipLink`.
