import { readFile, writeFile } from 'node:fs/promises'
import { useTheme } from '@primeuix/themes'
import BaseStyle from '@primevue/core/base/style'
import IconFieldStyle from 'primevue/iconfield/style'
import InputIconStyle from 'primevue/inputicon/style'
import InputTextStyle from 'primevue/inputtext/style'
import SelectStyle from 'primevue/select/style'
import { primeVueTheme } from '../src/process/primeVueTheme.ts'

// The catalog is rendered by Nest before Vue hydrates the search and group controls.
useTheme(primeVueTheme)
const styles = [BaseStyle, IconFieldStyle, InputIconStyle, InputTextStyle, SelectStyle]
const css =
  BaseStyle.getCommonThemeStyleSheet() +
  styles.map((style) => style.getStyleSheet() + style.getThemeStyleSheet()).join('')
const template = new URL('../dist/index.html', import.meta.url)
const html = await readFile(template, 'utf8')
await writeFile(
  template,
  html.replace('</head>', () => css + '</head>'),
)
