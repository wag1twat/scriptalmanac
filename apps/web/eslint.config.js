import ts from '@typescript-eslint/parser'
import vue from 'vue-eslint-parser'

const layers = (files, paths) => ({
  files,
  rules: { 'no-restricted-imports': ['error', { patterns: paths }] },
})
export default [
  { files: ['src/**/*.ts'], languageOptions: { parser: ts } },
  { files: ['src/**/*.vue'], languageOptions: { parser: vue, parserOptions: { parser: ts } } },
  layers(['src/pages/**/*.{ts,vue}'], ['@pages/*', '**/articles/hook', '**/articles/repository']),
  layers(['src/features/**/*.{ts,vue}'], ['@pages/*', '**/articles/hook', '**/articles/repository']),
  layers(['src/{shared,infrastructure}/**/*.{ts,vue}'], ['@pages/*', '@features/*']),
]
