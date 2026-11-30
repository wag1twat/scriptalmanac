import { describe, expect, it } from 'vitest'
import { catalogQuerySchema } from '../model/catalogQuerySchema'

describe('Параметры каталога', () => {
  it('сохраняет поисковую строку и выбранный раздел', () => {
    expect(catalogQuerySchema.parse({ q: 'Array.map', group: 'Массивы' })).toEqual({ q: 'Array.map', group: 'Массивы' })
  })
  it('игнорирует пустые и повторяющиеся параметры из ссылки', () => {
    expect(catalogQuerySchema.parse({ q: ['map', 'trim'], group: null })).toEqual({ q: '', group: '' })
  })
})
