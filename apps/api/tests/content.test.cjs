const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { articles } = require('../src/articles/content')

test('У каждой статьи уникальный адрес', () => {
  assert.equal(new Set(articles.map((article) => article.slug)).size, articles.length)
})

test('Каждая статья дополняет описание пояснением из спецификации', () => {
  for (const article of articles) {
    assert.ok(article.specNote?.trim(), article.slug)
    assert.notEqual(article.specNote, article.details, article.slug)
  }
})

for (const article of articles) {
  for (const example of article.examples) {
    test(`${article.title} — ${example.title}`, () => {
      const lines = []
      const console = {
        log(value) {
          lines.push(JSON.stringify(value) ?? String(value))
        },
      }
      vm.runInNewContext(example.code, { console }, { timeout: 1000 })
      assert.equal(lines.join('\n'), example.output)
    })
  }
}
