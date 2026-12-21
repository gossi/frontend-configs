import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

export function hasTypescript(root) {
  return existsSync(path.join(root, 'tsconfig.json'));
}

/**
 * Whether a package is installed for the project.
 *
 * Uses Node's official module resolution anchored at the project root, so it follows
 * regular dependency lookup (direct installs and hoisted layouts alike). Each backend is
 * probed through its `package.json` subpath: `oxlint-tsgolint` is a bin wrapper without a
 * JS entry point, and `tsrs` exports `./package.json`, so this works for both.
 *
 * @param {string} root the project root (the directory of the consumer's config file)
 * @param {string} name the package to look for
 */
function hasPackage(root, name) {
  try {
    createRequire(path.resolve(root, 'package.json')).resolve(`${name}/package.json`);

    return true;
  } catch {
    return false;
  }
}

/**
 * Whether a type-aware linting backend is installed. Oxlint supports two interchangeable
 * ones: `oxlint-tsgolint` and `tsrs` (the Rust port of TypeScript). Oxlint 1.92.0 and later
 * discover `tsrs-lint` on its own, so either package being present is enough to enable
 * `options.typeAware`.
 *
 * @param {string} root the project root (the directory of the consumer's config file)
 */
export function hasTypeAwareBackend(root) {
  return hasPackage(root, 'oxlint-tsgolint') || hasPackage(root, 'tsrs');
}
