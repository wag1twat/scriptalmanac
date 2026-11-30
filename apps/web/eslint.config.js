import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import { configureVueProject, defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import vitest from '@vitest/eslint-plugin'
import { importX, createNodeResolver } from 'eslint-plugin-import-x'
import perfectionist from 'eslint-plugin-perfectionist'
import playwright from 'eslint-plugin-playwright'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import vue from 'eslint-plugin-vue'
import { boundaries } from './eslint/boundaries.js'

configureVueProject({ rootDir: import.meta.dirname })
const unit = ['src/**/tests/**/*.unit.test.ts']
const browser = ['tests/**/*.test.ts']
export default [
  ...defineConfigWithVueTs(
    {
      ignores: [
        'dist/**',
        '**/.report/**',
        '**/.stryker-tmp/**',
        '**/coverage/**',
        '**/reports/**',
        'test-results/**',
        '**/components.d.ts',
        '**/*.generated.ts',
      ],
    },
    ...vue.configs['flat/recommended'],
    vueTsConfigs.recommended,
    skipFormatting,
    {
      files: ['**/*.{vue,ts}'],
      plugins: { import: importX },
      rules: {
        '@typescript-eslint/no-explicit-any': ['error', { ignoreRestArgs: true }],
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            args: 'all',
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_',
            ignoreRestSiblings: true,
          },
        ],
        '@typescript-eslint/max-params': ['error', { max: 10 }],
        'import/first': 'error',
        'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
        'import/order': [
          'error',
          {
            groups: ['builtin', 'external', 'internal', ['sibling', 'parent', 'index'], ['object', 'unknown'], 'type'],
            pathGroups: [
              {
                pattern: '@{assets,features,infrastructure,pages,process,shared,unit}/**',
                group: 'internal',
                position: 'before',
              },
            ],
            pathGroupsExcludedImportTypes: ['type'],
            alphabetize: { order: 'asc' },
          },
        ],
      },
    },
    {
      files: ['src/infrastructure/**/*.ts'],
      plugins: { 'simple-import-sort': simpleImportSort },
      settings: {
        'import-x/resolver-next': [
          createNodeResolver({
            extensions: ['.ts', '.js'],
            tsconfig: { configFile: new URL('./tsconfig.json', import.meta.url).pathname },
          }),
        ],
      },
      rules: {
        'import/order': 'off',
        'simple-import-sort/imports': [
          'error',
          {
            groups: [
              ['^\\u0000'],
              ['^node:'],
              ['^@?\\w'],
              ['^@(assets|features|infrastructure|pages|process|shared)/'],
              ['^\\.'],
            ],
          },
        ],
        'simple-import-sort/exports': 'error',
        'import/no-cycle': 'error',
        '@typescript-eslint/parameter-properties': [
          'error',
          { prefer: 'parameter-property', allow: ['public', 'private', 'protected', 'readonly'] },
        ],
      },
    },
    {
      ...vitest.configs.recommended,
      files: unit,
      rules: {
        ...vitest.configs.recommended.rules,
        'vitest/consistent-test-it': ['error', { fn: 'test', withinDescribe: 'test' }],
        'vitest/prefer-import-in-mock': 'error',
        'vitest/hoisted-apis-on-top': 'error',
      },
    },
    { ...playwright.configs['flat/recommended'], files: browser },
    {
      files: [...unit, ...browser],
      plugins: { perfectionist },
      rules: { 'perfectionist/sort-named-imports': ['error', { type: 'alphabetical', order: 'asc' }] },
    },
    {
      files: ['src/**/*.vue'],
      rules: {
        'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
        'vue/attributes-order': [
          'warn',
          {
            alphabetical: true,
            order: [
              'DEFINITION',
              'LIST_RENDERING',
              'CONDITIONALS',
              'RENDER_MODIFIERS',
              'TWO_WAY_BINDING',
              'OTHER_DIRECTIVES',
              'CONTENT',
              'EVENTS',
              ['UNIQUE', 'SLOT'],
              'ATTR_DYNAMIC',
              'ATTR_STATIC',
              'GLOBAL',
              'ATTR_SHORTHAND_BOOL',
            ],
          },
        ],
        'vue/block-lang': ['error', { script: { lang: ['ts', 'tsx'] } }],
        'vue/require-default-prop': 'off',
        'vue/define-props-declaration': ['error', 'type-based'],
        'vue/multi-word-component-names': 'off',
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
        'no-restricted-imports': ['error', { paths: ['axios', 'i18next', 'i18next-vue', '@tanstack/vue-query'] }],
      },
    },
  ),
  {
    files: [...unit, ...browser],
    languageOptions: {
      parserOptions: {
        projectService: false,
        project: [
          './tests/unit/tsconfig.json',
          './tests/integration/tsconfig.json',
          './tests/e2e/tsconfig.json',
          './tests/perf/tsconfig.json',
        ],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'separate-type-imports' }],
    },
  },
]
