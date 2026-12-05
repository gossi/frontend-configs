import js from '@eslint/js';

import base from '../configs/rules/base.js';
import importSorting from '../configs/rules/import-sorting.js';
import imports from '../configs/rules/imports.js';
import { resolvePrettier } from '../configs/rules/prettier.js';
import stylistic from '../configs/rules/stylistic.js';

/**
 * The base domain pack: recommended JS rules, unicorn, import plugin and import
 * sorting, plus formatting enforced through ESLint (stylistic + prettier).
 *
 * Formatting of `gjs`/`gts` files is intentionally part of ESLint here: the ox
 * tools skip both extensions, so this pack is what template-tag files run with.
 */
export default [
  {
    name: 'gossi/packs/base/linter-options',
    linterOptions: {
      reportUnusedDisableDirectives: 'error'
    }
  },
  js.configs.recommended,
  ...base,
  ...stylistic,
  ...importSorting,
  ...imports,
  ...resolvePrettier()
];
