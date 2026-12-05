# ember-app

The hybrid toolchain dogfood: **oxlint + oxfmt** on everything they understand,
**ESLint** only on what they don't.

- `js`, `cjs`, `mjs`, `ts`, `json` are owned by oxlint (`oxlint.config.ts`,
  `@gossi/config-oxlint/node`) and oxfmt (`oxfmt.config.ts`, `@gossi/config-oxfmt`).
- `gjs`/`gts` template-tag files are owned by ESLint (`eslint.config.js`). Linting and
  formatting of those files happen there, `eslint --fix` includes Prettier.

Both ox tools skip `gjs`/`gts` by extension (verified on oxlint 1.92, oxfmt 0.77), so the
halves cannot overlap. `eslint.config.js` extends the `@gossi/config-eslint/ember` facade
inside `files: ['**/*.gjs']` and `['**/*.gts']` blocks, which restricts its js/ts parts to
nothing, and starts with `@gossi/config-eslint/oxlint-migration` to drop the extensions
oxlint owns from ESLint's traversal.

## Commands

```sh
pnpm lint:js      # oxlint . && eslint .
pnpm lint:js:fix  # formats gjs/gts through ESLint, everything else through oxfmt
pnpm fmt          # oxfmt --check .
pnpm test         # vite build --mode test && testem ci
```

## What this setup tracks

1. Disjointness: a violation planted in `src/router.ts` is reported by oxlint only, one
   planted in a `.gts` template by ESLint only.
2. Coverage lost on the oxlint side: `eslint-plugin-ember` rules on plain `.ts`/`.js`,
   `eslint-plugin-qunit` on non template-tag test files and `eslint-plugin-n` beyond the
   ported subset. See the
   [oxlint README](../../packages/oxlint/README.md#known-gaps-no-oxlint-equivalent-rules-dropped)
   for the exact gap list.
3. Typed `.gts` rules resolve their tsconfig per file through `projectService`, and the
   facade anchors `tsconfigRootDir` from the project root. Verified from the package cwd,
   the repo root cwd and the editor.
4. Directive comments migrated: `eslint-disable` entries whose rules oxlint does not
   implement became "unused directive" errors and were removed from the `.ts` files
   (`unicorn/no-top-level-side-effects`, `unicorn/no-unsafe-string-replacement`,
   `import-x/namespace`).
5. When oxlint learns `gjs`/`gts`, this app deletes `eslint.config.js` and the migration
   import, `lint:js` becomes `oxlint .`, done.

The classic ESLint-only sibling lives in [`ember-app-eslint`](../ember-app-eslint) and
keeps proving the full `@gossi/config-eslint` facade (and everything it covers beyond
what oxlint ports) on the same codebase.
