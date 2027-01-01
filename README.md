# Cubit

A personal React design system. It has no components yet, only the tooling.

## Setup

Needs Node 22.12 or newer and pnpm.

```sh
pnpm install
pnpm --filter cubit exec playwright install chromium # once, for the story tests
```

## Commands

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm check`     | Runs lint, types, format and tests                                    |
| `pnpm storybook` | Opens Storybook on port 6006                                          |
| `pnpm test`      | Runs unit tests in Node and every story in Chromium, with a11y checks |
| `pnpm lint:fix`  | Fixes the lint problems that can be fixed automatically               |
| `pnpm format`    | Formats every file                                                    |

The same checks, plus a Storybook build, run on every pull request.
