/**
 * Shared `files` superset for the TypeScript packs.
 *
 * Packs own the widest scope their rules could ever apply to. Consumers narrow
 * it by placing the pack in a config block with its own `files` (ESLint ANDs
 * the patterns when a child config extends a parent that has `files`).
 */
export const typescriptFiles = ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts', '**/*.gts'];

/**
 * Retarget the upstream `files` scopes of typescript-eslint configs.
 *
 * `typescript-eslint/eslint-recommended` scopes itself to `ts/tsx/mts/cts`.
 * Native `extends` intersects that with the block scope, which kills the
 * core-rule overrides on `.gts` (the parser turns `no-undef` and friends back
 * on for TypeScript files). Replacing the pattern with the pack superset
 * restores what the facades had under `ts.config()`, which overwrote it.
 */
export function retargetTypescript(entries) {
  return entries.map((entry) => (entry.files ? { ...entry, files: typescriptFiles } : entry));
}
