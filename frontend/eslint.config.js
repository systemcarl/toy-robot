import js from '@eslint/js'
import globals from 'globals'
import stylistic from '@stylistic/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      stylistic.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@stylistic/brace-style' : ['error', '1tbs', { allowSingleLine : true }],
      '@stylistic/key-spacing' : ['error', {
        beforeColon : false,
        afterColon : true,
        ignoredNodes : [
          'TSTypeLiteral',
          'TSInterfaceBody',
        ],
      }],
      '@stylistic/max-len' : ['error', { code : 80 }],
      '@stylistic/max-statements-per-line' : 'off',
      '@stylistic/member-delimiter-style' : ['error', {
        multiline : { delimiter : 'semi' },
        singleline : { delimiter : 'semi', requireLast : true },
      }],
      '@stylistic/operator-linebreak' : ['error', 'before', {
        overrides : { '=' : 'after' },
      }],
      '@stylistic/semi' : ['error', 'always'],
      '@stylistic/type-annotation-spacing' : ['error', {
        before : false,
        after : true,
        overrides: { "arrow": { "before": true, "after": true } },
      }],
      '@typescript-eslint/no-unused-vars' : [
        'error',
        {
          argsIgnorePattern : '^_',
          varsIgnorePattern : '^_',
          caughtErrorsIgnorePattern : '^_',
        },
      ],
      'no-undef' : 'off',
    },
  },
])
