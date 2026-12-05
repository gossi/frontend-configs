import n from 'eslint-plugin-n';
import { defineConfig } from 'eslint/config';

/**
 * Node.js CommonJS domain pack (`eslint-plugin-n` recommended-script).
 *
 * Unscoped, the file kind is decided by the block that extends it
 * (`.cjs` files or `.js` in a CJS package).
 */
export default defineConfig([
  {
    name: 'gossi/packs/node-script',
    extends: [n.configs['flat/recommended-script']]
  }
]);
