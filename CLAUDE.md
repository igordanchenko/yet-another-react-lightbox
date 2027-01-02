# CLAUDE.md

Only what the code and the README do not make obvious. See `package.json` for
the commands; `npm run ci` runs the same checks as CI, except the npm signature
audit.

## Compatibility

- The library supports React 16.8+, so keep `"jsx": "react"` and the
  `import * as React` lines in `src`. `react/jsx-runtime` does not exist in the
  oldest supported versions.
- `typesVersions` in `package.json` is for consumers on `node10` module
  resolution. When adding an entry, update it together with `exports`.
- Raising the `engines` range or the compile target is a breaking change.

## Build

- steamroll flattens `src` into a few files and reads the entries from `exports`
  in `package.json`. Entry modules and stylesheets must keep the same paths in
  `src` as in `dist`; other modules can move freely.
- lightningcss does not add vendor prefixes to some properties, such as
  `user-select`, when the value contains `var()`. Check `dist`, and write the
  missing prefixes by hand.
- Keep the Baseline year in `stylelint.config.js` in sync with
  `.browserslistrc`.

## Tests

- Specs in `test/api` import only the public entries, because `test:dist` also
  runs them against `dist`. Specs that need internal modules go in
  `test/internal`.
- `test:dist` and `test:package` check the existing `dist`, so run the build
  first.
