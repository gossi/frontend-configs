import stylistic from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';

import typescript from '../configs/rules/typescript.js';
import { retargetTypescript, typescriptFiles } from './utils.js';

/**
 * The TypeScript domain pack (syntax-level rules, no type information needed).
 *
 * Ships the `files` superset including `.gts`, so a block scoped to `.gts` can
 * extend it. Pairs with `packs/ember` for `.gts` files, extend this one first
 * so `ember-eslint-parser` (set by the ember pack) wins the parser slot.
 *
 * `defineConfig` resolves the internal `extends` at module load, so this pack
 * stays extendable from configs that themselves use `extends` (ESLint forbids
 * nested `extends`).
 */
export default defineConfig([
  {
    name: 'gossi/packs/typescript',
    files: typescriptFiles,
    // the rule set references `@stylistic/lines-between-class-members`, so the
    // plugin must be registered here for the pack to stay self-contained
    plugins: {
      '@stylistic': stylistic
    },
    extends: [...retargetTypescript(typescript)]
  }
]);
