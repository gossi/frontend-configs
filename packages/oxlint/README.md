# `@gossi/config-oxlint`

Oxlint configuration, ported from `@gossi/config-eslint`.

## Installation

```sh
pnpm add -D @gossi/config-oxlint oxlint
```

## Usage

Create an `oxlint.config.ts` (auto-discovered) or any `.js` config passed via
`--config`:

```js
// oxlint.config.ts
import base from '@gossi/config-oxlint/base';

export default base(import.meta.dirname);
```

or more verbose for overrides:

```js
// oxlint.config.ts
import base from '@gossi/config-oxlint/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  ...base,
  // your own overrides
  rules: { ...base.rules }
});
```

For Node.js projects (the port of `@gossi/config-eslint/node`):

```js
// oxlint.config.ts
import node from '@gossi/config-oxlint/node';

export default node(import.meta.dirname);
```

or a bit more verbose for overriding rules:

```js
// oxlint.config.ts
import node from '@gossi/config-oxlint/node';
import { defineConfig } from 'oxlint';

export default defineConfig(node(import.meta.dirname));
```

Add your own overrides on top:

```js
// oxlint.config.ts
import node from '@gossi/config-oxlint/node';
import { defineConfig } from 'oxlint';

const config = node(import.meta.dirname);

export default defineConfig({
  ...config,
  rules: { ...config.rules, 'no-console': 'off' }
});
```

## Rule detection

The `node` config is a factory called with the project root (`import.meta.dirname`) because
certain rules can only apply when the project being linted actually supports them:

| Condition (`<root>/…`)                     | Effect                                                                  |
| ------------------------------------------ | ----------------------------------------------------------------------- |
| no `tsconfig.json`                         | `typescript` plugin disabled, **zero** `typescript/*` rules resolve     |
| `tsconfig.json` present                    | `typescript` plugin + ported TS rulesets on `**/*.ts` (not `*.d.ts`)    |
| …and a backend (`oxlint-tsgolint` or `tsrs`) | `options.typeAware: true`, the type-aware rules run                     |
| …but no backend installed                  | type-aware rules stay dormant instead of failing the whole lint run     |

JS-only projects never see a TypeScript rule, not even the syntax-level defaults. Type-aware
linting runs through one of two interchangeable backends: `oxlint-tsgolint` or `tsrs` (the Rust
port of TypeScript, whose `tsrs-lint` Oxlint 1.92.0 and later auto-discovers). Installation
presence is probed with Node's official module resolution.
Under pnpm's virtual store the probe is evaluated in `oxlint`'s module context and can
see a backend provided by a sibling workspace package; in that corner case type-aware rules are
enabled while the `oxlint` runtime may still not locate the executable, so install the backend per
project that lints TypeScript.

> [!TIP]
> The presets ship `.d.ts` files (`OxlintConfig` / `OxfmtConfig`), so editors and `tsc` get
> full types. For type-aware linting of the config file itself, bring it into your tsconfig
> program (`"include": ["*.config.ts"]` + `"types": ["node"]`, so `import.meta.dirname` is
> typed — see [`testing/blog-core`](../../testing/blog-core/tsconfig.json)). If the file
> must stay outside the program, tsgolint checks it without `@types/node` and
> `typescript/no-unsafe-argument` may report; suppress it inline then:
>
> ```ts
> // oxlint-disable-next-line typescript/no-unsafe-argument
> export default node(import.meta.dirname);
> ```

> [!NOTE]
> Spread the config instead of using `extends` only when you also need `env` or
> `ignorePatterns` from the imported config. Oxlint's `extends` merges `rules`, `plugins`
> (union), `categories`, `options` and `overrides` (file scoping preserved) from imported
> config objects, but **not** `env` and `ignorePatterns` (verified on oxlint 1.89 and
> 1.92). Keep `ignorePatterns` in your root config.

> [!NOTE]
> Type-aware linting needs a backend package installed in the consuming project, either
> `oxlint-tsgolint` or `tsrs`. The preset probes for both and keeps type-aware rules dormant
> when neither is present:
>
> ```sh
> # either one is enough
> pnpm add -D oxlint-tsgolint
> pnpm add -D tsrs
> ```

## Known gaps (no oxlint equivalent, rules dropped)

- **Ember**: `configs/ember.js`, `eslint-plugin-ember`, template rules and `eslint-plugin-qunit`
  are intentionally not ported (oxlint does not understand `gjs`/`gts` and skips both
  extensions silently). A hybrid setup runs ESLint over exactly those files by placing
  `@gossi/config-eslint/ember` in `files: ['**/*.gjs', '**/*.gts']` blocks, see
  [`testing/ember-app`](../../testing/ember-app).
- **`json` config**: `eslint-plugin-json` has no oxlint counterpart. JSON syntax validation
  and formatting are covered by oxfmt (which formats `json`/`jsonc`/`json5`).
- `no-invalid-this`, `padding-line-between-statements`, `lines-between-class-members` and
  `simple-import-sort/exports` are not implemented by oxlint/oxfmt.
- `unicorn/prevent-abbreviations` is not implemented by oxlint (it was disabled in the
  ESLint config anyway).
- Of the `typescript-eslint` presets, only the rules oxlint v1.89 implements natively are
  ported; exotic typed rules (e.g. `no-deprecated`, `prefer-readonly` tweaks) map where an
  equivalent exists.
- Of `eslint-plugin-n` recommended, only `no-exports-assign` has an oxlint equivalent;
  rules like `no-deprecated-api`, `no-missing-import`, `hashbang`, `no-unpublished-import`
  and the `no-unsupported-features/*` family are not implemented.
- oxlint's defaults differ from ESLint in some places (e.g. the oxc plugin and many
  `correctness` rules are always on; `no-unused-expressions` reports in JS files where the
  ESLint config only enabled it for TypeScript).
