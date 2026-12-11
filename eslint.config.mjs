import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  // Regras recomendadas pela equipe do ESLint (no-undef, no-unused-vars etc.).
  {
    name: "clone-tabnews-ia/regras-recomendadas",
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras recomendadas do Vitest, aplicadas só aos arquivos de teste.
  {
    name: "clone-tabnews-ia/vitest",
    files: ["testes/**/*.test.js"],
    plugins: { vitest },
    rules: vitest.configs.recommended.rules,
  },
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
