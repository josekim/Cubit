# Changelog

What changed for apps in each version. Before 1.0, a new middle number, such as 0.2.0, can need changes in
your app. They're listed under **Breaking**. Anything being removed is under **Deprecated** first.

## Unreleased

### Added

- The supported browsers are now fixed: Chrome and Edge 111, Safari 16.4 and Firefox 128, or newer.
- Lint warns about tokens that will be removed.
- `createTheme` warns when `controlHeight.default` is under 44px, which is too small to tap.

### Fixed

- `Progress`: on a narrow screen or with large text, a long amount moves below the label instead of off the
  screen.
- `Button` and `ButtonLink` break a word that is wider than the screen, and so does text in the app itself.
- `Badge`, `SkipLink` and the marker label of `Progress` break such a word too.
- `ButtonLink` centers its text when it takes more than one line, as `Button` does.

## 0.1.0

The first release: tokens, themes, accessibility rules, `Badge`, `Button`, `ButtonLink`, `Card`, `Dialog`,
`Progress` and `SkipLink`.
