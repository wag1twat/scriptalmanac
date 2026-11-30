import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import path from 'node:path'

const componentNames = new Map()
for (const file of globSync('src/{features,shared}/**/*.vue')) {
  const name = path.basename(file, '.vue')
  assert.ok(!componentNames.has(name), 'Duplicate component: ' + [componentNames.get(name), file].join(', '))
  componentNames.set(name, file)
}
for (const file of globSync('src/pages/**/index.ts')) {
  const slice = path.dirname(file)
  if (!existsSync(path.join(slice, 'ui'))) continue
  assert.ok(existsSync(path.join(slice, 'README.md')), 'Missing page documentation: ' + slice)
  assert.match(readFileSync(file, 'utf8'), /export\s*\{[^}]*default[^}]*\}\s*from\s*['"]\.\/ui\//, file)
}
for (const file of globSync('src/infrastructure/repositories/*/repo.ts')) {
  const directory = path.dirname(file)
  for (const required of [
    'module.ts',
    'hook.ts',
    'contract-service.ts',
    'routes-service.ts',
    'composables/index.ts',
    'README.md',
  ]) {
    assert.ok(existsSync(path.join(directory, required)), directory + '/' + required)
  }
  assert.match(
    readFileSync(path.join(directory, 'index.ts'), 'utf8').trim(),
    /^export\s*\{\s*get\w+\s*\}\s*from ['"]\.\/hook['"]$/,
    directory,
  )
}
for (const file of globSync('{src,tests}/**/*.{test,spec}.ts')) {
  const expected = file.startsWith('src/')
    ? /\/tests\/.*\.unit\.test\.ts$/
    : /^tests\/(e2e|integration|perf)\/.+\.\1\.test\.ts$/
  assert.match(file, expected)
}
