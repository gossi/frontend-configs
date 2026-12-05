import packBase from '../packs/base.js';

/**
 * The `base` facade: global ignores plus the `base` pack, which carries
 * recommended JS rules, unicorn, imports, import sorting and formatting
 * enforced through ESLint (stylistic + prettier).
 *
 * @param {string} [_root] accepted for API compatibility, unused since formatting
 * detection moved into the pack
 */
export default function config() {
  return [
    /**
     * Ignores must be in their own object
     * https://eslint.org/docs/latest/use/configure/ignore
     */
    {
      name: 'gossi/base/ignores',
      ignores: ['dist/', 'dist-tests/', 'tmp/', 'declarations/', 'coverage/', '!**/.*']
    },
    ...packBase
  ];
}
