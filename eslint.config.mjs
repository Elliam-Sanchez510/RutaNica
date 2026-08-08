import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,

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
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",

      "@next/next/no-img-element": "off",
    },
  },

  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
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
