import js from "@eslint/js";
import globals from "globals";

import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import hooksPlugin from "eslint-plugin-react-hooks";
import refreshPlugin from "eslint-plugin-react-refresh";

import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),

  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: ["./tsconfig.eslint.json"],
        ecmaVersion: 2020,
        sourceType: "module",
      },
      globals: globals.browser,
    },

    plugins: {
      "@typescript-eslint": tsPlugin,
      "react-hooks": hooksPlugin,
      "react-refresh": refreshPlugin,
    },

    rules: {
      ...js.configs.recommended.rules,

      ...tsPlugin.configs.recommended.rules,
      ...hooksPlugin.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      quotes: ["error", "single", { allowTemplateLiterals: true }],
      quotes: "off",
    },
  },
]);
