const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { articles } = require('../src/articles/content')

test('У каждой статьи уникальный адрес', () => {
  assert.equal(new Set(articles.map((article) => article.slug)).size, articles.length)
})

test('Каждая статья дополняет описание пояснением из спецификации', () => {
  for (const article of articles) {
    const notes = article.specNotes
    assert.ok(notes?.length, article.slug)
    assert.equal(new Set(notes.map((note) => note.title)).size, notes.length, article.slug)
    for (const note of notes) {
      assert.ok(note.title.trim() && note.text.trim(), article.slug)
      if (note.reference) {
        const url = new URL(note.reference.url)
        assert.equal(url.origin, 'https://tc39.es')
        assert.ok(url.pathname.startsWith('/ecma262/2025/') && url.hash, note.reference.url)
      }
    }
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
