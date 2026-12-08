/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-recommended-scss"],
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
    // Conflicts with Prettier's line breaks in long calc() expressions
    "scss/operator-no-newline-after": null,
    // Keep in sync with the Baseline year in .browserslistrc
    "plugin/use-baseline": [
      true,
      {
        available: 2022,
        // Sass constructs compiled away before the CSS ships
        ignoreSelectors: ["nesting"],
        ignoreAtRules: ["function"],
        ignoreProperties: {
          // Baseline 2023 covers outlines following border-radius; "none" works everywhere
          outline: ["none"],
          // autoprefixer adds the -webkit- prefix Safari needs
          hyphens: [/./],
          "user-select": [/./],
          // progressive enhancement; the lightbox works without it
          "overscroll-behavior": [/./],
        },
      },
    ],
  },
};
