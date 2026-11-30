import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('catalog handles an unavailable article after client navigation', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('catalog-method').first()).toBeVisible()
  await page.route('**/api/articles/*', (route) => route.fulfill({ status: 404, json: {} }))
  await page.getByTestId('catalog-method').first().click()
  await expect(page.getByRole('alert').getByRole('heading')).toBeVisible()
})

test('catalog has accessible control names', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('catalog-search')).toBeVisible()
  const result = await new AxeBuilder({ page }).withRules(['button-name', 'link-name', 'label']).analyze()
  expect(result.violations).toEqual([])
})
