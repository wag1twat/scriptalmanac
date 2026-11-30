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

test('article navigation keeps the heading and contents visible while details load', async ({ page }) => {
  await page.goto('/articles/array-map')
  let release!: () => void
  const pending = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/articles/array-filter', async (route) => {
    await pending
    await route.continue()
  })
  await page.getByRole('link', { name: 'Array.prototype.filter()', exact: true }).click()
  try {
    await expect(page.getByTestId('article-title')).toHaveText('Array.prototype.filter()')
    await expect(page.getByRole('article')).toHaveAttribute('aria-busy', 'true')
    await expect(page.getByRole('article').locator('[data-pc-name="skeleton"]').first()).toBeVisible()
    await expect(page.getByRole('heading', { name: 'На этой странице' })).toBeVisible()
  } finally {
    release()
  }
  await expect(page.getByRole('article')).toHaveAttribute('aria-busy', 'false')
  await expect(page.getByTestId('example-output')).toBeVisible()
})
