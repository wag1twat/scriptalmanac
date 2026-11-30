import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.integration.test.ts',
  reporter: [['list'], ['html', { outputFolder: new URL('./.report', import.meta.url).pathname, open: 'never' }]],
  use: { baseURL: process.env.SMOKE_ORIGIN || 'http://127.0.0.1:4310', channel: process.env.BROWSER_CHANNEL },
})
