import emberTypescript from '../configs/rules/ember-typescript.js';

/**
 * Ember TypeScript additions on top of `packs/ember` and `packs/typescript`.
 *
 * Unscoped on purpose: the rules are `@typescript-eslint` overrides, so the
 * block that extends this decides where they apply (`.ts` and `.gts` in the
 * facades today).
 */
export default [emberTypescript];
