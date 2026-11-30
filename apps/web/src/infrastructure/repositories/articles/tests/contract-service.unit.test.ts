import { describe, expect, it } from 'vitest'
import { articleSchema, catalogSchema } from '../contract-service'

describe('Контракт API статей', () => {
  const summary = { slug: 'array-map', title: 'map', group: 'Массивы', summary: 'Описание', clause: '23.1.3.21' }
  it('читает краткие записи каталога', () => {
    expect(catalogSchema.parse([summary])).toEqual([summary])
  })
  it('отклоняет неполную статью при открытии карточки', () => {
    expect(articleSchema.safeParse(summary).success).toBe(false)
  })
})
