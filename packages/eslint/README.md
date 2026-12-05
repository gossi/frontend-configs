# `@gossi/config-eslint`

Add eslint to your packages.

## Installation

### 1) Install these packages

```sh
pnpm add -D @gossi/config-eslint eslint
```

### 2) Add scripts to execute linting

```json
{
  "scripts": {
    "lint:js": "eslint . --cache",
    "lint:js:fix": "eslint . --fix"
  }
}
```

### 3) Create Config

Create a `eslint.config.js` file with your desired config (see below)

## Configs

### Base

The shared common configs. It's good way to start your own config.

```js
// eslint.config.js
import base from '@gossi/config-eslint/base';

export default configs.base(import.meta.dirname);
```

### Node

For all node projects.

```js
// eslint.config.js
import node from '@gossi/config-eslint/node';

export default node(import.meta.dirname);
```

### Ember

For all ember projects.

```js
// eslint.config.js
import ember from '@gossi/config-eslint/ember';

export default ember(import.meta.dirname);
```

overriding with storybook (install `eslint-plugin-storybook`):

```js
import ember from '@gossi/config-eslint/ember';
import storybook from 'eslint-plugin-storybook';

export default [
  ...ember(import.meta.dirname),
  ...storybook.configs['flat/recommended'],
  ...storybook.configs['flat/csf']
];
```

#### Templates

`ember-template-lint` is deprecated. Its rules have been ported to
[`eslint-plugin-ember`](https://github.com/ember-cli/eslint-plugin-ember), and the Ember
config applies them for you, so `lint:js` lints the templates in your `*.gjs`/`*.gts`
files. `*.hbs` files are not supported.

This means `.template-lintrc.(m)js` and the `lint:hbs` scripts are no longer needed:

```json
{
  "scripts": {
    "lint:js": "eslint . --cache",
    "lint:js:fix": "eslint . --fix"
  }
}
```

Templates are formatted by Prettier through `eslint-plugin-prettier`, which is part of the
base config.

Inline `template-lint` directives have to become ESLint directives.
`ember/template-no-template-lint-directives` reports them and rewrites them for you when
you run `lint:js:fix`:

```gjs
{{! template-lint-disable no-inline-styles }}
{{! is rewritten into }}
{{! eslint-disable ember/template-no-inline-styles }}
```

### JSON

If you wish, use it for json.

```js
// eslint.config.js
import json from '@gossi/config-eslint/json';

export default json();
```

## Oxlint migration

oxlint does not parse `.gjs`/`.gts` yet, and skips them by extension (oxfmt likewise).
That allows a hybrid split: oxlint and oxfmt cover the codebase, ESLint runs only over
the template-tag files, and formats them too. See
[`testing/ember-app`](../../testing/ember-app) for a working setup, alongside its
classic sibling [`testing/ember-app-eslint`](../../testing/ember-app-eslint).

`@gossi/config-eslint/oxlint-migration` is the ESLint-side half: a `globalIgnores`
config for the extensions oxlint/oxfmt own plus the usual build directories. You then
place a facade in a block per template-tag extension. The block's `files` restricts
everything the facade extends (ESLint ANDs the patterns), so the facade's js/ts parts
resolve to nothing and only the `.gjs`/`.gts` behavior stays effective:

```js
import ember from '@gossi/config-eslint/ember';
import oxlintMigration from '@gossi/config-eslint/oxlint-migration';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  ...oxlintMigration,
  { name: 'app/gjs', files: ['**/*.gjs'], extends: [ember(import.meta.dirname)] },
  { name: 'app/gts', files: ['**/*.gts'], extends: [ember(import.meta.dirname)] }
]);
```

```json
{
  "scripts": {
    "fmt": "oxfmt --check .",
    "fmt:fix": "oxfmt .",
    "lint:js": "oxlint . && eslint .",
    "lint:js:fix": "oxlint . --fix && eslint . --fix"
  }
}
```

Coverage gaps of this split: eslint-plugin-ember rules on plain `.js`/`.ts` files,
eslint-plugin-qunit on non template-tag tests and eslint-plugin-n on node files have no
oxlint counterpart, those files keep their non-Ember oxlint ruleset and lose the rest.
The rules that only make sense inside `<template>` still run, since they live in
`.gjs`/`.gts` files. When oxlint parses the extensions natively, the blocks and the
migration import are all you delete.

Internals: the facades compose private rule packs from `src/packs/`. They are not a
public API; scoped extension of the facades covers the composition needs they were
built for.

## Debugging

To see what the resolved config looks like for a file

```sh
ppx @eslint/config-inspector
```

## Utils

Some utilities to help you writing/customizing rules.

### `hasBabelConfig()`

Find out, if a babel config is used:

```js
import { utils } from '@gossi/config-eslint';

const usesBabelWithAConfig = utils.hasBabelConfig(import.meta.dirname);
```

### `hasTypescript()`

Find out, if typescript is being used.

```js
import { utils } from '@gossi/config-eslint';

const usesTypescript = utils.hasTypescript(import.meta.dirname);
```

### `hasTypeModule()`

Find out, if package is using [`"type": "module"`](https://nodejs.org/api/packages.html#type).

```js
import { utils } from '@gossi/config-eslint';

const usesESM = utils.hasTypeModule(import.meta.dirname);
```

### `hasDep()`

Figure, if a given dependency is present

```js
import { utils } from '@gossi/config-eslint';

const usesStorybook = utils.hasDep(import.meta.dirname, 'storybook');
```
