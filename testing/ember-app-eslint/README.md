# ember-app-eslint

The classic ESLint-only sibling of [`ember-app`](../ember-app). Same app codebase, one
toolchain for everything:

- ESLint through the [`@gossi/config-eslint/ember`](../../packages/eslint/README.md#ember)
  facade, which lints `js`, `ts` and the template-tag files `gjs`/`gts`, including
  `eslint-plugin-ember`, `eslint-plugin-qunit` and `eslint-plugin-n` in full.
- Formatting inside ESLint via `eslint-plugin-prettier`, there is no separate `fmt`
  script.

It exists to measure the hybrid against: every rule the hybrid drops for oxlint's sake
still runs here on the identical codebase. When oxlint parses `gjs`/`gts` and closes the
remaining rule gaps, this package retires and `ember-app` stands alone.

## Commands

```sh
pnpm lint:js   # eslint . --cache
pnpm lint:js:fix
pnpm test      # vite build --mode test && testem ci
```
