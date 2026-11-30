import { describe, expect, test } from 'vitest'
import { catalogQuerySchema } from '../model/catalogQuerySchema'

describe('Параметры каталога', () => {
  test('сохраняет поиск и игнорирует устаревший фильтр', () => {
    expect(catalogQuerySchema.parse({ q: 'Array.map', group: 'Массивы' })).toEqual({ q: 'Array.map' })
  })
  test('игнорирует пустые и повторяющиеся параметры из ссылки', () => {
    expect(catalogQuerySchema.parse({ q: ['map', 'trim'], group: null })).toEqual({ q: '' })
  })
})
