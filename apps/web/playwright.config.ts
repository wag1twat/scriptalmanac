import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/*.e2e.test.ts',
  use: { baseURL: process.env.SMOKE_ORIGIN || 'http://127.0.0.1:4310', channel: process.env.BROWSER_CHANNEL },
})
