import assert from 'node:assert/strict'

const base = process.env.SMOKE_ORIGIN || 'http://127.0.0.1:4310'
async function read(path) {
  const response = await fetch(base + path)
  assert.equal(response.status, 200, path)
  return response.text()
}
const articles = JSON.parse(await read('/api/articles'))
assert.ok(articles.length > 0)
const home = await read('/')
const sitemap = await read('/sitemap.xml')
const language = await read('/language')
assert.ok(home.includes('href="/language"') && sitemap.includes('/language</loc>'))
const environments = await read('/environments')
assert.ok(home.includes('href="/environments"'))
assert.ok(sitemap.includes('/environments</loc>'))
assert.match(environments, /<h1[^>]*>Среды выполнения JavaScript<\/h1>/)
assert.ok(environments.includes('sec-hosts-and-implementations'))
for (const item of articles) {
  const path = '/articles/' + encodeURIComponent(item.slug)
  assert.ok((item.kind === 'chapter' ? language : home).includes('href="' + path + '"'))
  assert.ok(sitemap.includes(path + '</loc>'))
  const html = await read(path)
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]
  assert.equal(heading?.replace(/<[^>]+>/g, ''), item.title)
  assert.ok(html.includes('rel="canonical"'))
  assert.ok(html.includes('<meta name="description" content="' + item.summary + '">'))
  assert.match(html, /<pre\b[^>]*><code\b/)
}
assert.ok((await read('/robots.txt')).includes('sitemap.xml'))
for (const path of ['/articles/', '/api/articles/']) {
  assert.equal((await fetch(base + path + 'missing-method')).status, 404)
}
console.log(`Проверены каталог, ${articles.length} статей, sitemap и HTTP 404`)
