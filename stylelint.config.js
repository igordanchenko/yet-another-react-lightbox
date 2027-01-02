/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-recommended"],
  // Only the library styles ship
  ignoreFiles: ["dev/**"],
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
    // :hover and :disabled styles rely on the source order, and sorting by specificity would break them
    "no-descending-specificity": null,
    // Keep in sync with the Baseline year in .browserslistrc
    "plugin/use-baseline": [
      true,
      {
        available: 2022,
        ignoreProperties: {
          // Baseline 2023 covers outlines following border-radius; "none" works everywhere
          outline: ["none"],
          // lightningcss adds the -webkit- prefix Safari needs
          hyphens: [/./],
          "user-select": [/./],
          // progressive enhancement; the lightbox works without it
          "overscroll-behavior": [/./],
        },
      },
    ],
  },
};
