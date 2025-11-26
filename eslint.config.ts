// eslint.config.ts
import eslint from "@eslint/js"
import tseslint from "typescript-eslint"
import { defineConfig } from "eslint/config"

export default defineConfig({
  extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
  ignores: [
    "node_modules",
    ".react-router/**/*",
    "**/*/entry.server.tsx",
    "**/*/entry.client.tsx"
  ],
  // Add your custom rules or configurations here
  rules: {}
})
