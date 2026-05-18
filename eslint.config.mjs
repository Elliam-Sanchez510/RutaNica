import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  {
    rules: {
      "dot-notation": "error",
      "no-else-return": "off",
      "no-floating-decimal": "error",
      "no-sequences": "error",
      "array-bracket-spacing": "error",
      "computed-property-spacing": ["error", "never"],
      "curly": "off",
      "no-lonely-if": "error",
      "no-unneeded-ternary": "error",
      "one-var-declaration-per-line": "error",
      "prefer-const": "error",

      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "react/display-name": "off",
      "react/no-deprecated": "error",
      "react/no-unsafe": ["error", { "checkAliases": true }],
      "react/jsx-sort-props": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "off",

      "@next/next/no-img-element": "off",

      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          "varsIgnorePattern": "^_",
          "argsIgnorePattern": "^_"
        }
      ]
    },
  },

  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",

      "prisma/**/*.sql",
      "prisma/**/*.prisma",
      "tsconfig.json",
      "public/uploads/**/*",
      "**/*.png",
      "**/*.jpg",
      "**/*.jpeg",
      "**/*.gif",
      "**/*.svg",
      "**/*.ico",
      "**/*.webp",
      "scripts/supabase-storage-policies.sql"
    ],
  },
];

export default eslintConfig;
