import { globalIgnores } from 'eslint/config';

/**
 * The ESLint half of an oxlint migration.
 *
 * When oxlint and oxfmt take over the file types they understand, ESLint keeps
 * only what they cannot parse yet (template-tag files like `gjs`/`gts`). Spread
 * this into your `defineConfig` list to hand those extensions and build
 * directories to the ox toolchain:
 *
 * ```js
 * import { defineConfig } from 'eslint/config';
 * import oxlintMigration from '@gossi/config-eslint/oxlint-migration';
 *
 * export default defineConfig([...oxlintMigration, ...myScopedBlocks]);
 * ```
 *
 * The extension list matters twice: rules in file-scoped blocks could match
 * them, and ESLint traverses `js`/`cjs`/`mjs` by default, which would report
 * "no matching configuration" for every file oxlint already linted.
 */
export default [
  globalIgnores([
    '**/*.js',
    '**/*.cjs',
    '**/*.mjs',
    '**/*.jsx',
    '**/*.ts',
    '**/*.tsx',
    'dist/',
    'dist-tests/',
    'tmp/',
    'declarations/',
    'coverage/',
    '!**/.*'
  ])
];
