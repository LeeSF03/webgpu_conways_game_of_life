import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Base JS/TS configuration
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Apply browser globals to `static/` directory only
  {
    files: ["static/**/*.{js,ts}"],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // TypeScript-specific config
  ...tseslint.configs.recommended,
]);
