import ts from '@typescript-eslint/parser'
import vue from 'eslint-plugin-vue'
import { boundaries } from './eslint/boundaries.js'

export default [
  ...vue.configs['flat/essential'],
  { files: ['src/**/*.ts'], languageOptions: { parser: ts } },
  {
    files: ['src/**/*.vue'],
    languageOptions: { parserOptions: { parser: ts } },
    rules: {
      'vue/no-bare-strings-in-template': [
        'error',
        {
          allowlist: ['⌘ K', '§', '/', '·', '· §', '↗'],
          attributes: {
            '/.*/': [
              'aria-label',
              'aria-description',
              'aria-placeholder',
              'aria-valuetext',
              'title',
              'alt',
              'placeholder',
              'label',
              'header',
            ],
          },
        },
      ],
    },
  },
  {
    files: ['src/**/*.{vue,ts}'],
    ignores: ['**/*.generated.ts'],
    plugins: { architecture: { rules: { boundaries } } },
    rules: { 'architecture/boundaries': 'error', 'no-restricted-syntax': ['error', 'ExportAllDeclaration'] },
  },
  {
    files: ['src/{pages,features}/**/*.{vue,ts}'],
    rules: {
      'no-restricted-globals': ['error', { name: 'fetch', message: 'Используйте composable репозитория.' }],
      'no-restricted-imports': ['error', { paths: ['i18next', 'i18next-vue', '@tanstack/vue-query'] }],
    },
  },
]
