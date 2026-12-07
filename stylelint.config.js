/** @type {import("stylelint").Config} */
export default {
  customSyntax: "postcss-scss",
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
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
