import path from 'node:path'

const sourceRoot = path.resolve(import.meta.dirname, '../src')
const rootAliases = new Set(['pages', 'features', 'shared', 'process', 'infrastructure', 'assets'])
const pageOrFeature = (layer) => layer === 'pages' || layer === 'features'

export const boundaries = {
  meta: { type: 'problem', schema: [], messages: { violation: '{{reason}}' } },
  create(context) {
    const file = path.relative(sourceRoot, context.filename).split(path.sep).join('/')
    const [layer, slice] = file.split('/')
    function check(node) {
      const specifier = node.source?.value
      if (typeof specifier !== 'string') return
      const relative = specifier.startsWith('.')
      const target = relative
        ? path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier))
        : specifier.slice(1)
      const [dest, targetSlice] = target.split('/')
      const report = (reason) => context.report({ node, messageId: 'violation', data: { reason } })
      if (specifier.startsWith('@/') && specifier.slice(2).includes('/')) return report('Используйте алиас слоя.')
      if (!relative && (!specifier.startsWith('@') || !rootAliases.has(dest))) return
      if (
        dest === 'pages' &&
        !(file.startsWith('process/router/') || (layer === dest && slice === targetSlice && relative))
      ) {
        return report('Страницы подключаются через ленивые маршруты.')
      }
      if (['shared', 'infrastructure'].includes(layer) && pageOrFeature(dest))
        return report('Импорт направлен в верхний слой.')
      if (relative && dest !== layer && file.includes('/')) return report('Между слоями используйте публичный алиас.')
      if (pageOrFeature(layer) && relative && slice !== targetSlice)
        return report('Относительный импорт вышел за пределы среза.')
      if (
        pageOrFeature(layer) &&
        target.startsWith('infrastructure/repositories/') &&
        !/^infrastructure\/repositories\/[^/]+\/(composables|contract-service)$/.test(target)
      )
        return report('Компоненты получают данные через публичные composables репозитория.')
      if (dest === 'features' && !relative && target.split('/').length > 3)
        return report('Импортируйте публичный API среза фичи.')
      if (pageOrFeature(layer) && layer === dest && slice === targetSlice && !relative)
        return report('Внутри среза используйте относительные импорты.')
      if (layer === 'pages' && file.includes('/model/') && target.endsWith('.vue'))
        return report('Модель страницы не импортирует UI.')
    }
    return { ImportDeclaration: check, ImportExpression: check, ExportNamedDeclaration: check }
  },
}
