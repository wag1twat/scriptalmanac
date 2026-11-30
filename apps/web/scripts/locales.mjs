import { globSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'

const destination = 'src/process/i18next/namespaces.generated.ts'
const files = globSync('src/**/locales/{ru,en}.json').sort()
const modules = [...new Set(files.map((file) => path.dirname(file)))]
const entries = []
for (const directory of modules) {
  const read = (language) => JSON.parse(readFileSync(path.join(directory, language + '.json'), 'utf8'))
  const ru = read('ru')
  const en = read('en')
  assert.deepEqual(Object.keys(ru).sort(), Object.keys(en).sort(), directory)
  assert.ok(
    [...Object.values(ru), ...Object.values(en)].every((text) => typeof text === 'string' && text.trim()),
    directory,
  )
  const folder = path.relative('src', path.dirname(directory)).split(path.sep).join('/')
  const namespace = folder
    .replace(/([a-z\d])([A-Z])/g, '$1_$2')
    .replaceAll('/', '_')
    .toLowerCase()
  const source = path.relative(path.dirname(destination), directory).split(path.sep).join('/')
  entries.push(`  ${namespace}: typeof import('${source}/ru.json')`)
}
assert.ok(entries.length > 0, 'Локали не найдены')
const result =
  '// Генерируется командой pnpm --filter web i18n:types.\nexport interface Namespaces {\n' +
  entries.join('\n') +
  '\n}\n'
if (process.argv.includes('--check')) assert.equal(readFileSync(destination, 'utf8'), result, 'Обновите типы локалей')
else writeFileSync(destination, result)
