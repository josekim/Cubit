# Changelog

What changed for apps in each version. Before 1.0, a new middle number, such as 0.2.0, can need changes in
your app. They're listed under **Breaking**. Anything being removed is under **Deprecated** first.

## 0.1.1

### Added

- `createTheme` takes `button`, with a height, text size, line height, weight and letter spacing for `primary`
  and for `text` buttons. What's left out follows `text.button` and `controlHeight`, as before. If your app
  changed the `button` text style in its own Panda config to get this, move those values here, because
  `Button` and `ButtonLink` no longer read that style.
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
