import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import wdio from 'eslint-plugin-wdio';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['node_modules/', 'allure-results/', 'allure-report/', 'logs/', 'apps/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      globals: { ...globals.node, ...globals.mocha }
    }
  },
  {
    files: ['tests/**/*.ts', 'pages/**/*.ts', 'core/**/*.ts'],
    extends: [wdio.configs['flat/recommended']]
  }
);
