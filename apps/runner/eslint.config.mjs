import { defineConfig } from "eslint/config";
import reactPlugin from "@eslint-react/eslint-plugin";

export default defineConfig([
  {
    files: ["**/*.ts", "**/*.tsx"],
    ...reactPlugin.configs["recommended-type-checked"],
  },
]);
