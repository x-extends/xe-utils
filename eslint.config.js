import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import eslintConfigFlat from 'eslint-config-flat'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  eslintConfigFlat.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest
      }
    }
  },
  {
    ignores: ['**/node_modules/', '.git/', 'dist', 'es', 'lib']
  },
  tseslint.configs.recommended,
  {
    rules: {
      'no-debugger': 'warn',
      'no-var': 'off',
      'one-var': 'off',
      'no-redeclare': 'off',
      'no-proto': 'off',
      'space-before-function-paren': 'off',
      '@typescript-eslint/no-this-alias': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  }
])
