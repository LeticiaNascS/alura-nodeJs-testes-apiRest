import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],

    plugins: { js },

    extends: ["js/recommended"],

    languageOptions: {
      globals: globals.node
    },

    rules: {
      // obrigar ponto e vírgula
      semi: ["error", "always"],

      // usar aspas simples
      quotes: ["error", "single"],

      // indentação de 2 espaços
      indent: ["error", 2],

      // remover espaços no final da linha
      "no-trailing-spaces": "error",

      // limitar linhas vazias
      "no-multiple-empty-lines": ["error", { max: 1 }],

      // exigir === ao invés de ==
      eqeqeq: ["error", "always"],

      // avisar variáveis não usadas
      "no-unused-vars": ["warn"],

      // exigir espaço antes de blocos
      "space-before-blocks": ["error", "always"],

      // exigir espaço dentro das chaves
      "object-curly-spacing": ["error", "always"],

      // obrigar quebra de linha no final
      "eol-last": ["error", "always"]
    }
  }
]);
