# Cubit

A personal React design system, built on [Panda CSS](https://panda-css.com). It comes with
tokens, themes, accessibility rules and its first components.

## Setup

Needs Node 22.18 or newer and pnpm.

```sh
pnpm install
pnpm exec playwright install chromium firefox webkit # once, for the browser tests
```

## Commands

| Command               | What it does                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| `pnpm check`          | Runs lint, types, format and tests                                                                 |
| `pnpm check:examples` | Builds Cubit, checks its size, and opens it in a Next.js app and a Vite app                        |
| `pnpm storybook`      | Opens Storybook on port 6006                                                                       |
| `pnpm test`           | Runs unit tests in Node and every story in Chromium, Firefox and WebKit, in light and dark         |
| `pnpm test:visual`    | The same, and compares every story with its saved screenshots and screen reader text. Needs Docker |
| `pnpm lint:fix`       | Fixes the lint problems that can be fixed automatically                                            |
| `pnpm format`         | Formats every file                                                                                 |

The same checks, plus a Storybook build, run on every pull request.

## Browsers

Every story runs in Chromium, Firefox and WebKit, in light and dark, with accessibility checks. Its
look is compared with the screenshots in `packages/cubit/screenshots`, and the names and roles it gives
screen readers with the text in `packages/cubit/screen-reader`. Any change to either fails the pull
request.

- **You didn't mean to change it:** open the failed run and download `screenshots`. It has the old
  image, the new one and the difference.
- **You did:** run `pnpm test:visual --update`, look at what changed, and commit it.

Both are only compared in the container that CI uses, because text looks slightly different on each
system. Plain `pnpm test` skips them.

WebKit is the engine in Safari, but not Safari itself. Before a release, try these on a Mac and an
iPhone: moving through links with Tab, which Safari skips by default, where focus goes after closing a
dialog with the mouse, and VoiceOver.

## Components

| To…                                             | Use          | Instead, for…                                       |
| ----------------------------------------------- | ------------ | --------------------------------------------------- |
| start an action on this page                    | `Button`     | going to another page: `ButtonLink`                 |
| go to another page as the main next step        | `ButtonLink` | a link within a sentence: a normal `<a>`            |
| group one item or a few related facts           | `Card`       | many similar records: a list                        |
| show how far along something is                 | `Progress`   | one button's action: `Button` with `pending`        |
| label something with a short status or category | `Badge`      | something to press: `Button`                        |
| ask for a decision or a short task              | `Dialog`     | anything that can be undone: do it, then offer Undo |
| let keyboard users skip the navigation          | `SkipLink`   | other links: a normal `<a>`                         |

`pnpm storybook` shows each one in all its states. `ButtonLink` takes your router's link, so pages change
without a reload: `<ButtonLink as={Link} href="/log">`.

## What Cubit takes care of

| For people who…             | Cubit…                                                                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| need readable contrast      | tests every color pairing in light and dark, and warns when an app's own theme is too hard to read              |
| use a keyboard              | puts one focus ring on every element, including the app's own, and lint stops it from being removed             |
| use a screen reader         | lints for missing labels, alt text and keyboard handlers, on `styled.*` elements too                            |
| are sensitive to motion     | turns off animations and transitions when the device asks for it                                                |
| use dark mode               | follows the device, unless `data-theme="light"` or `data-theme="dark"` is set on `<html>`, or on just one panel |
| have trouble hitting things | uses 44px controls, grows compact ones back on touch screens, and fails stories with targets smaller than 24px  |

Automatic checks find only part of the problems. Try each new component with a keyboard and a screen
reader too.

## Spacing

Spacing tokens are plain names, as in Panda, so `p: "4"` is 16px and not 4. They're in rem, so they grow
with the reader's text size. These are the pixels at the usual size:

| Token  | `0` | `0.5` | `1` | `1.5` | `2` | `2.5` | `3` | `3.5` | `4` | `6` | `8` | `12` | `16` |
| ------ | --- | ----- | --- | ----- | --- | ----- | --- | ----- | --- | --- | --- | ---- | ---- |
| Pixels | 0   | 2     | 4   | 6     | 8   | 10    | 12  | 14    | 16  | 24  | 32  | 48   | 64   |

The missing steps, such as `5`, are left out on purpose, to keep spacing consistent. The type check rejects
them, and raw values like `"20px"` too.

## Using Cubit in an app

[`examples/next`](examples/next) and [`examples/vite`](examples/vite) are complete, small setups. In
short:

1. Set `designSystem: "cubit"` in `panda.config.ts`, and add Panda's PostCSS or Vite plugin.
2. Put `@layer reset, base, tokens, recipes, utilities;` in the main CSS file.
3. Extend `cubit/lint` in `oxlint.config.ts`.
4. Run `tsc` and `oxlint` in CI, because a Vite build checks neither.

The default look is warm neutrals, near-black buttons and big rounded panels, in Archivo. Cubit
doesn't ship the font, so load it in the app, for example with `next/font`, and pass it on:
`createTheme({ fonts: { body: "var(--font-archivo), Arial, sans-serif" } })`.

For its own look, an app passes its colors, fonts, text sizes, control heights and corners to `createTheme`. Anything left out keeps
Cubit's value. See [the Vite example](examples/vite/panda.config.ts).

```ts
import { createTheme } from "cubit/theme";

export default defineConfig({
  designSystem: "cubit",
  presets: [createTheme({ colors: { focus: { light: "#5f25b0", dark: "#d0b2ff" } } })],
});
```

`createTheme` can also change the bar in `Progress`: its height, outline, rounded ends and whether it
slides. It warns when a bar without an outline is too hard to see.

An app that only has a light look sets `data-theme="light"` on `<html>`, so that dark mode doesn't mix in.

An app that already has global styles moves them into a layer, or they override Cubit's: a plain
`button { color: inherit }` beats every color Cubit sets on a button.

```css
@layer reset, base, app, tokens, recipes, utilities;
@import "./app.css" layer(app);
```

## Security

- Cubit works with a strict content security policy. It adds no inline styles or scripts, and CI checks
  that in both example apps.
- The shared lint setup blocks raw HTML, `eval` and `javascript:` links.
- Install scripts are off, new releases of a dependency wait three days, and CI fails on known serious
  vulnerabilities.
