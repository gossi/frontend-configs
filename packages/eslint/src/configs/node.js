import { defineConfig } from 'eslint/config';

import packNodeModule from '../packs/node-module.js';
import packNodeScript from '../packs/node-script.js';
import packTypescriptTyped from '../packs/typescript-typed.js';
import packTypescript from '../packs/typescript.js';
import * as parserOptions from '../parser-options.js';
import { hasTypeModule, hasTypescript } from '../utils.js';
import base from './base.js';

/**
 * @param {string} root the directory of the ESLint config file. can be import.meta.dirname
 */
export default function config(root) {
  let hasTS = hasTypescript(root);
  let esm = parserOptions.esm(root);
  let isTypeModule = hasTypeModule(root);

  return defineConfig(
    [
      ...base(root),
      /**
       * ESM node files
       */
      {
        name: 'gossi/node/esm',
        files: ['**/*.mjs', ...(isTypeModule ? ['**/*.js'] : [])],
        extends: [packNodeModule],
        languageOptions: {
          parserOptions: esm.js
        }
      },

      /**
       * CJS node files
       */
      {
        name: 'gossi/node/cjs',
        files: ['**/*.cjs', ...(isTypeModule ? [] : ['**/*.js'])],
        extends: [packNodeScript]
      },

      /**
       * TS node files
       */
      hasTS
        ? {
            name: 'gossi/node/typescript',
            files: ['**/*.ts'],
            languageOptions: {
              parserOptions: esm.ts
            },
            extends: [packTypescript, packTypescriptTyped]
          }
        : undefined

      /**
       * Since this config is dynamically created, we create null entries when a situation doesn't apply.
       * For example, we use `null` in the place where the TypeScript configs would go if a consumer isn't using TypeScript.
       */
    ].filter(Boolean)
  );
}
