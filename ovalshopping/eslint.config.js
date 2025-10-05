import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'   // 👈 add this
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    ignores: ['dist'],
    plugins: {
      react, // 👈 register React plugin
    },
    extends: [
      js.configs.recommended,
      react.configs.recommended, // 👈 enable React linting
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: {
        version: 'detect', // 👈 auto-detect your React version
      },
    },
    rules: {
      'no-unused-vars': [
        'warn',
        { varsIgnorePattern: 'motion' }, // 👈 ignore "motion" specifically
      ],
    },
  },
])

