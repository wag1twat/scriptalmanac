export default {
  'apps/web/**/*.{vue,js,mjs,ts}': ['pnpm --filter web exec eslint --fix', 'pnpm exec prettier --write'],
  'apps/web/**/*.{css,json,md,yaml,yml}': 'pnpm exec prettier --write',
}
