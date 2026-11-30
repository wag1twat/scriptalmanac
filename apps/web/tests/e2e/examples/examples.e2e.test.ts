import { expect, test } from '@playwright/test'
import type { Article, ArticleSummary } from '@scriptalmanac/contracts'

test('каждый опубликованный пример воспроизводит эталонный вывод в браузере', async ({ page, request }) => {
  test.setTimeout(60_000)
  const catalog: ArticleSummary[] = await (await request.get('/api/articles')).json()
  for (const { slug } of catalog) {
    const article: Article = await (await request.get('/api/articles/' + slug)).json()
    await page.goto('/articles/' + slug)
    for (const [index, example] of article.examples.entries()) {
      await test.step(article.title + ' — ' + example.title, async () => {
        // A single-example article has no selector.
        if (index > 0) await page.getByTestId('article-example').nth(index).click()
        await page.getByRole('button', { name: 'Редактировать' }).click()
        await page.getByRole('textbox', { name: 'Код примера' }).fill(example.code + '\n')
        const output = page.getByTestId('example-output')
        await expect(output).toContainText('Код изменён')
        await page.getByRole('button', { name: 'Запустить' }).click()
        await expect(output).toHaveText(example.output)
      })
    }
  }
})

test('ограничивает доступ и ресурсы, останавливает выполнение и сбрасывает черновик', async ({ page }) => {
  await page.goto('/articles/array-map')
  await page.getByRole('button', { name: 'Редактировать' }).click()
  const editor = page.getByRole('textbox', { name: 'Код примера' })
  const output = page.getByTestId('example-output')
  const run = page.getByRole('button', { name: 'Запустить' })
  await expect(editor).toBeFocused()
  for (const [code, expected] of [
    [
      'globalThis.marker = 1; console.log(typeof fetch, typeof document, typeof indexedDB, typeof postMessage)',
      '"undefined" "undefined" "undefined" "undefined"',
    ],
    ['console.log(NaN, Infinity, -0, 12n)', 'NaN Infinity -0 12n'],
    ['console.log(typeof marker)', '"undefined"'],
    ['Promise.resolve(7).then(value => console.log(value))', '7'],
    ['console.log("<b>text</b>"); throw new Error("test")', '"<b>text</b>"\nError: test'],
    ['console.log("x".repeat(9000))', 'Достигнут лимит вывода.'],
    ['while (true) {}', 'Превышено время выполнения.'],
  ]) {
    await editor.fill(code)
    await run.click()
    await expect(output).toHaveText(expected)
  }
  await run.click()
  await page.getByRole('button', { name: 'Остановить' }).click()
  await expect(output).toHaveText('Выполнение остановлено.')
  await page.getByRole('button', { name: 'Сбросить' }).click()
  await expect(output).toHaveText('[2,4,6]')
  await expect(editor).toBeHidden()
})
