import { expect, test } from '@playwright/test'

test('catalog delivers its methods in the initial document', async ({ page }) => {
  const response = await page.goto('/')
  expect(await response?.text()).toContain('data-testid="catalog-method"')
  const navigation = await page.evaluate(() => performance.getEntriesByType('navigation')[0]?.toJSON())
  expect(navigation.responseStart).toBeGreaterThan(0)
  expect(navigation.domContentLoadedEventEnd - navigation.startTime).toBeLessThan(5000)
})
