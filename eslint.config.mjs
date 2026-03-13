// =============================================================================
// 📏 ESLint 配置 — 针对 vibe coding 代码质量优化
// =============================================================================
// 在标准 Next.js ESLint 基础上，增加了针对 vibe coding 常见问题的规则
// =============================================================================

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
      // =====================================================================
      // 🔴 错误级别 — vibe coding 必须修复的问题
      // =====================================================================

      // 禁止 any 类型（vibe coding 最常见问题）
      "@typescript-eslint/no-explicit-any": "error",

      // 禁止未使用的变量（vibe coding 经常留下）
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],

      // 禁止 console.log（开发残留）
      "no-console": ["error", { allow: ["warn", "error"] }],

      // React Hooks 规则必须严格遵守
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",

      // 禁止在 JSX 中使用 index 作为 key
      "react/no-array-index-key": "error",

      // =====================================================================
      // 🟡 警告级别 — 建议修复
      // =====================================================================

      // 组件函数过长警告（超过 50 行）
      "max-lines-per-function": [
        "warn",
        {
          max: 80,
          skipBlankLines: true,
          skipComments: true,
        },
      ],

      // 文件过长警告（超过 300 行）
      "max-lines": [
        "warn",
        {
          max: 300,
          skipBlankLines: true,
          skipComments: true,
        },
      ],

      // 嵌套过深警告
      "max-depth": ["warn", 3],

      // 圈复杂度警告
      complexity: ["warn", 10],

      // 要求函数有返回类型注解
      "@typescript-eslint/explicit-function-return-type": [
        "warn",
        {
          allowExpressions: true,
          allowTypedFunctionExpressions: true,
          allowHigherOrderFunctions: true,
          allowDirectConstAssertionInArrowFunctions: true,
        },
      ],

      // 优先使用 const
      "prefer-const": "warn",

      // 要求使用模板字面量而非字符串拼接
      "prefer-template": "warn",

      // 禁止嵌套三元表达式
      "no-nested-ternary": "warn",
    },
  },
  {
    // 测试文件放宽规则
    files: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "max-lines-per-function": "off",
      "max-lines": "off",
    },
  },
];

export default eslintConfig;
