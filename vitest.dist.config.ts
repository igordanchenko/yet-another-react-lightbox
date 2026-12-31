import { defineConfig, mergeConfig } from "vitest/config";

import baseConfig from "./vitest.config.js";

/** Runs the public API specs against the build output. Requires `npm run build`. */
export default mergeConfig(
  baseConfig,
  defineConfig({
    resolve: {
      // goes through `exports` in package.json
      alias: [
        { find: /^(?:\.\.\/)+src(\/.+)?\/index\.js$/, replacement: "yet-another-react-lightbox$1" },
        // internal modules must not resolve, otherwise the specs would silently test the sources
        { find: /^(?:\.\.\/)+src(?=\/)/, replacement: "yet-another-react-lightbox" },
      ],
    },
    test: {
      dir: "test/api",
      coverage: { enabled: false },
      // cached transforms keep resolved paths, so changes to `exports` would go unnoticed
      fsModuleCache: false,
    },
  }),
);
