import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  // Global ignores
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/.expo/**",
      "**/.turbo/**",
      "**/.source/**",
      "**/coverage/**",
      "**/packages/ui/registry/**",
      "**/storybook.requires.ts",
    ],
  },

  // Base JS recommended rules
  js.configs.recommended,

  // TypeScript recommended
  ...tseslint.configs.recommended,

  // Project-wide overrides
  {
    rules: {
      // Allow unused vars prefixed with _
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      // Allow require() for RN/Expo configs
      "@typescript-eslint/no-require-imports": "off",
      // Allow explicit any in some cases (component libraries need flexibility)
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },

  // React Native specific files
  {
    files: ["packages/ui/src/**/*.{ts,tsx}", "apps/showcase/**/*.{ts,tsx}"],
    rules: {
      // RN components often use default exports
      "no-restricted-exports": "off",
    },
  },

  // CommonJS config files — more relaxed
  {
    files: ["**/*.config.js", "**/metro.config.js", "**/babel.config.js"],
    languageOptions: {
      globals: {
        module: "readonly",
        require: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        process: "readonly",
        exports: "readonly",
      },
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Auto-generated declaration files
  {
    files: ["**/next-env.d.ts"],
    rules: {
      "@typescript-eslint/triple-slash-reference": "off",
    },
  }
);
