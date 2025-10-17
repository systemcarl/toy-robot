// @ts-check
import eslint from '@eslint/js';
import globals from 'globals';
import stylistic from '@stylistic/eslint-plugin';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config'

export default defineConfig(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  stylistic.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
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
      }],
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unused-vars' : [
        'error',
        {
          argsIgnorePattern : '^_',
          varsIgnorePattern : '^_',
          caughtErrorsIgnorePattern : '^_',
        },
      ],
      '@typescript-eslint/no-unsafe-argument': 'warn',
      'no-undef' : 'off',
    },
  },
);
