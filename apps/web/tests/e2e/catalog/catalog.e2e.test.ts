import { expect, test } from '@playwright/test'

test('Поиск по методу открывает статью и сохраняется при возврате', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('catalog-search').fill('array.map')
  const method = page.getByTestId('catalog-method')
  await expect(method).toHaveCount(1)
  await method.click()
  await expect(page.getByTestId('article-title')).toHaveText('Array.prototype.map()')
  await page.getByTestId('article-example').nth(1).click()
  await expect(page.getByTestId('example-output')).toHaveText('false')
  await page.goBack()
  await expect(page.getByTestId('catalog-search')).toHaveValue('array.map')
})
