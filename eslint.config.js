import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const restrictImports = (...patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
});

const noFrontend = {
  regex: '(^|/)frontend/|^(react|react-dom|@mui)(/|$)',
  message: 'Only frontend/ may use UI code.',
};
const noBackend = {
  regex: '(^|/)backend/|^@nestjs/',
  message: 'Only backend/ may use server code. Share contracts through @app/shared.',
};

export default defineConfig(
  { ignores: ['**/dist/', '**/coverage/'] },
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: { parserOptions: { projectService: true } },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      complexity: ['error', 10],
      'max-lines': ['error', 200],
      'no-console': 'error',
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
    },
  },
  { files: ['shared/**/*.ts'], rules: restrictImports(noFrontend, noBackend) },
  { files: ['backend/**/*.ts'], rules: restrictImports(noFrontend) },
  { files: ['frontend/**/*.{ts,tsx}'], ...reactHooks.configs.flat.recommended },
  { files: ['frontend/**/*.{ts,tsx}'], rules: restrictImports(noBackend) },
  {
    files: ['frontend/src/features/**/*.{ts,tsx}'],
    rules: restrictImports(noBackend, {
      regex: '^\\.\\./(?!\\.\\./)|/features/',
      message: 'Features must not import each other. Move shared code out of features/.',
    }),
  },
  {
    files: ['**/*.{js,mjs}'],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': 'off' },
  },
);
