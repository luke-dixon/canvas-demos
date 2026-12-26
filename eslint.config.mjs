import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: [
      "*.{js,mjs}",
      "spec/**/*.{js,mjs,cjs}",
      "src/**/*.{js,mjs,cjs}",
    ],
    plugins: { js },
    extends: [
      "js/recommended",
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
]);
