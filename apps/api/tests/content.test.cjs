const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const { articles } = require('../src/articles/content')

function assertSpecSection(source) {
  const url = new URL(source)
  assert.equal(url.origin, 'https://tc39.es', source)
  assert.ok(url.pathname.startsWith('/ecma262/2025/') && url.hash.length > 1, source)
}

test('У каждой статьи уникальный адрес', () => {
  assert.equal(new Set(articles.map((article) => article.slug)).size, articles.length)
})

test('Каждая статья дополняет описание пояснением из спецификации', () => {
  for (const article of articles) {
    assertSpecSection(article.source)
    assert.match(article.clause, /^(?:[1-9]\d*|[A-F])(?:\.\d+)*$/)
    const notes = article.specNotes
    assert.ok(notes?.length, article.slug)
    assert.equal(new Set(notes.map((note) => note.title)).size, notes.length, article.slug)
    for (const note of notes) {
      assert.ok(note.title.trim() && note.text.trim(), article.slug)
      if (note.reference) assertSpecSection(note.reference.url)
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

test('Редакция 2025 охватывает главы, приложения и вложенные пункты', () => {
  const chapters = articles.filter((item) => item.kind === 'chapter')
  const expected = [...Array.from({ length: 29 }, (_, index) => String(index + 1)), ...'ABCDEF']
  assert.deepEqual(chapters.map((chapter) => chapter.clause), expected)
  const numbers = new Set()
  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      assert.ok(section.title && section.text && section.clause.startsWith(chapter.clause + '.'))
      for (const clause of [section, ...section.entries]) {
        assertSpecSection(clause.url)
        assert.ok(!numbers.has(clause.clause), clause.clause)
        numbers.add(clause.clause)
      }
    }
  }
  assert.equal(numbers.size, 2198)
})
