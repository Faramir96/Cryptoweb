
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  // Archivos que ESLint debe ignorar
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "node_modules/**",
    ],
  },

  // Configuración general de JavaScript
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
    },
  },

  // Reglas recomendadas de JavaScript
  js.configs.recommended,

  // Reglas recomendadas de TypeScript
  ...tseslint.configs.recommended,

  // Reglas específicas de React
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },

  // Configuración de archivos de configuración de Node
  {
    files: [
      "vite.config.*",
      "vitest.config.*",
    ],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Evita conflictos entre ESLint y Prettier
  prettier
);
