import n from 'eslint-plugin-n';
import { defineConfig } from 'eslint/config';

/**
 * Node.js ESM domain pack (`eslint-plugin-n` recommended-module).
 *
 * Unscoped, the file kind is decided by the block that extends it
 * (`.mjs` files or `.js` in an ESM package).
 */
export default defineConfig([
  {
    name: 'gossi/packs/node-module',
    extends: [n.configs['flat/recommended-module']]
  }
]);
