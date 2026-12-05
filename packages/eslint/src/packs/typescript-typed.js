import { defineConfig } from 'eslint/config';

import typescriptTyped from '../configs/rules/typescript-typed.js';
import { retargetTypescript, typescriptFiles } from './utils.js';

/**
 * The type-aware TypeScript pack, on top of `packs/typescript`.
 *
 * Carries `projectService` so typed rules resolve the applicable `tsconfig.json`
 * per linted file. When files fall outside every tsconfig scope, add an anchor
 * block in your config:
 *
 * ```js
 * { languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } }
 * ```
 */
export default defineConfig([
  {
    name: 'gossi/packs/typescript-typed',
    files: typescriptFiles,
    extends: [...retargetTypescript(typescriptTyped)],
    languageOptions: {
      parserOptions: {
        projectService: true
      }
    }
  }
]);
