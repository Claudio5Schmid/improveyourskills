// ESLint flat config. Ersetzt `.eslintrc.json`: Next 16 hat `next lint`
// entfernt, und `eslint-config-next@16` liefert seine Regeln als
// Flat-Config-Array aus. Inhaltlich dasselbe wie vorher — `core-web-vitals`
// plus `typescript`, keine eigenen Regeln.
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

export default [
  ...coreWebVitals,
  ...typescript,
  {
    // Was `next lint` von sich aus übersprungen hat, plus die Ordner im
    // Repository-Wurzelverzeichnis, die nicht zum Quellcode gehören.
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "graphify-out/**",
      ".agents/**",
      ".codex/**",
    ],
  },
];
