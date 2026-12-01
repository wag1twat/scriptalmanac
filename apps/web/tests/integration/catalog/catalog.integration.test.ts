import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'

test('catalog handles an unavailable article after client navigation', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Каталог методов', { exact: true }).click()
  await expect(page.getByTestId('catalog-method').first()).toBeVisible()
  await page.route('**/api/articles/*', (route) => route.fulfill({ status: 404, json: {} }))
  await page.getByTestId('catalog-method').first().click()
  await expect(page.getByRole('alert').getByRole('heading')).toBeVisible()
})

test('catalog has accessible control names', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Каталог методов', { exact: true }).click()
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

for (const width of [320, 820, 1101, 1440]) {
  test(`method names and clause references fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/articles/string-includes')
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    const citation = page.locator('aside .spec-citation')
    await expect(citation).toBeVisible()
    expect(await citation.evaluate((el) => el.getClientRects().length)).toBe(1)
    expect(
      await citation.evaluate(
        (el) => el.getBoundingClientRect().right <= el.parentElement!.getBoundingClientRect().right,
      ),
    ).toBe(true)
    await page.keyboard.press('Control+k')
    await expect(page.getByTestId('catalog-search')).toBeFocused()
    const method = page.getByRole('link', { name: 'String.prototype.includes()', exact: true })
    await expect(method).toBeVisible()
    const fits = await method.evaluate((link) => {
      const range = document.createRange()
      range.selectNodeContents(link)
      const bounds = link.getBoundingClientRect()
      const text = range.getBoundingClientRect()
      return text.height <= parseFloat(getComputedStyle(link).lineHeight) + 1 && text.right <= bounds.right
    })
    expect(fits).toBe(true)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
    ).toBe(true)
  })
}

test('mobile article contents support keyboard navigation below the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/articles/array-map')
  const contents = page.locator('.compact-contents')
  await contents.locator('summary').press('Enter')
  await contents.getByRole('link', { name: 'Примеры' }).press('Enter')
  const heading = page.getByRole('heading', { name: 'Примеры', exact: true })
  await expect(heading).toBeFocused()
  await expect(page).toHaveURL(/#examples$/)
  await expect(contents.locator('summary strong')).toHaveText('Примеры')
  await expect
    .poll(async () => {
      const [section, menu] = await Promise.all([heading.boundingBox(), contents.boundingBox()])
      return section!.y >= menu!.y + menu!.height - 1
    })
    .toBe(true)
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(result.violations).toEqual([])
})

test('пункт спецификации находится по имени и открывается по прямой ссылке', async ({ page }) => {
  await page.goto('/')
  await page.getByText('Язык JavaScript', { exact: true }).click()
  await page.getByRole('link', { name: 'Все темы и поиск' }).click()
  const search = page.getByRole('searchbox', { name: 'Поиск по теме, имени или номеру пункта' })
  await search.fill('Promise.allSettled')
  await page.getByRole('link', { name: /Promise\.allSettled \( iterable \)/ }).click()
  await expect(page).toHaveURL(/#clause-27\.2\.4\.2$/)
  const entry = page.locator('[id="clause-27.2.4.2"]')
  await expect(entry).toBeInViewport()
  await expect(entry).toContainText('Ждёт исхода всех элементов')
  await page.reload()
  await expect(entry).toBeInViewport()
  await page.goBack()
  await expect(search).toHaveValue('Promise.allSettled')
  await search.fill('13.15')
  await expect(page.getByRole('link', { name: /13\.15 · Присваивание и деструктуризация/ })).toBeVisible()
})

test('переход к теме учитывает раскрытое оглавление и обе закреплённые панели', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 720 })
  await page.goto('/articles/expressions#clause-13.13')
  const contents = page.locator('.compact-contents')
  await contents.locator('summary').click()
  const menu = page.getByRole('navigation', { name: 'Разделы справочника' })
  const item = menu.getByRole('link', { name: 'Присваивание и деструктуризация', exact: true })
  await item.click()
  await expect(page).toHaveURL(/#clause-13\.15$/)
  const heading = page.locator('[id="clause-13.15"] h3')
  await expect
    .poll(async () => {
      const [target, overlay] = await Promise.all([heading.boundingBox(), contents.boundingBox()])
      return target!.y >= overlay!.y + overlay!.height && target!.y < 720
    })
    .toBe(true)
  await expect(item).toBeInViewport()
})

for (const { width, openMenu } of [
  { width: 390, openMenu: (page: Page) => page.getByRole('button', { name: 'Меню', exact: true }).click() },
  { width: 1280, openMenu: () => Promise.resolve() },
]) {
  test(`каталог и статьи используют оформление методов при ширине ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    async function readAppearance(slug: string, group: string) {
      await page.goto('/articles/' + slug)
      const article = page.getByRole('article')
      await expect(article).toHaveAttribute('aria-busy', 'false')
      const blocks = await Promise.all(
        ['h1', '.lead', 'pre.syntax', '.spec-note h3'].map((selector) =>
          article
            .locator(selector)
            .first()
            .evaluate((element) => {
              const css = getComputedStyle(element)
              return [css.font, css.color, css.padding, css.backgroundColor, css.borderRadius]
            }),
        ),
      )
      await openMenu(page)
      const menu = page.getByRole('navigation', { name: 'Разделы справочника' })
      const toggle = menu.getByRole('button', { name: group, exact: true })
      const current = menu.locator('a[aria-current="page"]')
      await expect(current).toBeVisible()
      await toggle.press('Enter')
      await expect(current).toBeHidden()
      await toggle.press('Space')
      await expect(current).toBeVisible()
      const rows = await Promise.all(
        [toggle, current].map((item) =>
          item.evaluate((element) => {
            const css = getComputedStyle(element)
            return [
              css.font,
              css.padding,
              css.color,
              css.backgroundColor,
              css.borderInlineStart,
              css.minHeight,
              element.getBoundingClientRect().x,
            ]
          }),
        ),
      )
      return { blocks, rows }
    }
    const method = await readAppearance('array-map', 'Массивы')
    expect(await readAppearance('expressions', 'Синтаксис и выполнение')).toEqual(method)
  })
}
