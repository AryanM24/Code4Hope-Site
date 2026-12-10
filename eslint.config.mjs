import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import tseslint from "typescript-eslint"
import code4hope from "./quality/eslint-plugin.mjs"
import exceptions from "./quality/exceptions.json" with { type: "json" }

export default tseslint.config(
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "docs/**"] },
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      "@typescript-eslint/no-confusing-void-expression": ["error", { ignoreArrowShorthand: true }],
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { code4hope },
    rules: {
      "code4hope/no-season-range": "error",
      "code4hope/no-eyebrow": "error",
      "code4hope/no-hardcoded-event-facts": "error",
      "code4hope/no-nested-main": "error",
      "code4hope/json-ld-component": "error",
      "code4hope/external-link": "error",
      "code4hope/color-tokens": "error",
      "code4hope/focus-ring": "error",
    },
  },
  {
    files: ["components/**/*.tsx", "lib/**/*.ts"],
    rules: { "import/no-default-export": "error" },
  },
  ...exceptions.lint.map(({ files, rules }) => ({ files, rules: Object.fromEntries(rules.map((rule) => [rule, "off"])) })),
  { linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "error" } },
)
