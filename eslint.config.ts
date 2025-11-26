// eslint.config.ts
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig({
  extends: [
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    "@remix-run/eslint-config",
    "@remix-run/eslint-config/node",
    "plugin:prettier/recommended",
  ],
  // Add your custom rules or configurations here
  rules: {},
});
