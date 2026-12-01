// @ts-check
import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["node_modules/**"] },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/naming-convention": [
        "error",

        // Methods and functions: camelCase
        { selector: ["method", "function"], format: ["camelCase"] },

        // Variables: camelCase, UPPER_CASE for constants, PascalCase for
        // variables holding a class/constructor
        {
          selector: "variable",
          format: ["camelCase", "UPPER_CASE", "PascalCase"],
          leadingUnderscore: "allow",
        },
        {
          selector: "parameter",
          format: ["camelCase"],
          leadingUnderscore: "allow",
        },

        // Classes, interfaces, type aliases, enums, type parameters: PascalCase
        { selector: "typeLike", format: ["PascalCase"] },
      ],
      curly: "error",
      "padding-line-between-statements": [
        "error",

        // After directives (like 'use-strict'), expect between directives
        { blankLine: "always", prev: "directive", next: "*" },
        { blankLine: "any", prev: "directive", next: "directive" },

        // Before and after every sequence of variable declarations
        { blankLine: "always", prev: "*", next: ["const", "let", "var"] },
        { blankLine: "always", prev: ["const", "let", "var"], next: "*" },
        {
          blankLine: "any",
          prev: ["const", "let", "var"],
          next: ["const", "let", "var", "expression"],
        },
        {
          blankLine: "always",
          prev: ["multiline-const", "multiline-let", "multiline-var"],
          next: "expression",
        },

        // Before and afer class declaration, if, while, switch, try
        {
          blankLine: "always",
          prev: "*",
          next: ["class", "if", "while", "switch", "try"],
        },
        {
          blankLine: "always",
          prev: ["class", "if", "while", "switch", "try"],
          next: "*",
        },

        // Before return statements
        { blankLine: "always", prev: "*", next: "return" },
      ],
    },
  },
);
