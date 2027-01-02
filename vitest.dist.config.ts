import { defineConfig, mergeConfig } from "vitest/config";

import baseConfig from "./vitest.config.ts";

/** Runs the public API specs against the build output. Requires `npm run build`. */
export default mergeConfig(
  baseConfig,
  defineConfig({
    resolve: {
      // goes through `exports` in package.json, so internal modules do not resolve
      alias: [{ find: /^(?:\.\.\/)+src(?=\/|$)/, replacement: "yet-another-react-lightbox" }],
    },
    test: {
      dir: "test/api",
      coverage: { enabled: false },
      // cached transforms keep resolved paths, so changes to `exports` would go unnoticed
      fsModuleCache: false,
    },
  }),
);
