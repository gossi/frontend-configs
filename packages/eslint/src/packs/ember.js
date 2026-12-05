import ember from 'eslint-plugin-ember/recommended';
import { defineConfig } from 'eslint/config';

import emberTemplates from '../configs/rules/ember-templates.js';
import emberRules from '../configs/rules/ember.js';

/**
 * The Ember domain pack.
 *
 * Bundles `eslint-plugin-ember`'s base/gjs/gts configs, the house rule tweaks
 * and the template-lint port. The template-tag parts are file-scoped (`.gjs`
 * and `.gts`), which makes the pack safe to extend from mixed blocks: plain
 * `.js` and `.ts` files only receive what upstream scopes to them.
 *
 * The pack sets `ember-eslint-parser` for `.gjs`/`.gts` files. Extend it after
 * `packs/typescript` in `.gts` blocks so this parser wins.
 */
export default defineConfig([
  ember.configs.base,
  ember.configs.gjs,
  ember.configs.gts,
  emberRules,
  {
    name: 'gossi/packs/ember/templates',
    files: ['**/*.gjs', '**/*.gts'],
    languageOptions: {
      // eslint-disable-next-line import-x/no-named-as-default-member
      parser: ember.parser
    },
    extends: [emberTemplates]
  }
]);
