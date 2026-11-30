import { describe, expect, test } from 'vitest'

import { articleSchema, catalogSchema } from '../contract-service'

describe('Контракт API статей', () => {
  const summary = { slug: 'array-map', title: 'map', group: 'Массивы', summary: 'Описание', clause: '23.1.3.21' }
  test('читает краткие записи каталога', () => {
    expect(catalogSchema.parse([summary])).toEqual([summary])
  })
  test('отклоняет неполную статью при открытии карточки', () => {
    expect(articleSchema.safeParse(summary).success).toBe(false)
  })
  const article = {
    ...summary,
    source: 'https://tc39.es/ecma262/',
    syntax: 'map(fn)',
    details: 'Map',
    examples: [{ title: 'Example', code: '1', output: '1' }],
  }

  test('retains the code and output of a complete example', () => {
    expect(articleSchema.parse(article)).toEqual(article)
    expect(articleSchema.safeParse({ ...article, examples: [{ code: '1' }] }).success).toBe(false)
  })

  test('preserves both structured notes and older article payloads', () => {
    const reference = { label: 'HasProperty', url: 'https://tc39.es/ecma262/2025/#sec-hasproperty' }
    const specNotes = [
      { title: 'Проверка индекса', text: 'Алгоритм проверяет свойство в цепочке прототипов.', reference },
    ]
    expect(articleSchema.parse({ ...article, specNotes }).specNotes).toEqual(specNotes)
    expect(articleSchema.parse({ ...article, specNote: 'Старое пояснение' }).specNote).toBe('Старое пояснение')
  })

  test.for(['http', 'xhttps', 'httpsx'])('rejects %s source links', (protocol) => {
    expect(articleSchema.safeParse({ ...article, source: protocol + '://example.org/' }).success).toBe(false)
  })
})
