import { fileURLToPath, URL } from 'node:url'
import { PrimeVueResolver } from '@primevue/auto-import-resolver'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { visualizer } from 'rollup-plugin-visualizer'
import swc from 'unplugin-swc'
import Components from 'unplugin-vue-components/vite'
import { defineConfig, loadEnv } from 'vite'
import svgLoader from 'vite-svg-loader'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '../../', 'API_')
  return {
    plugins: [
      vue(),
      vueJsx(),
      svgLoader(),
      ...(mode === 'analyze' ? [visualizer({ filename: 'dist/stats.html', gzipSize: true, brotliSize: true })] : []),
      swc.vite({
        include: /\.ts(?:$|\?worker_file\b)/,
        jsc: {
          parser: { syntax: 'typescript', decorators: true },
          transform: { legacyDecorator: true, decoratorMetadata: false },
        },
      }),
      Components({ dirs: ['src/shared', 'src/features'], dts: 'src/components.d.ts', resolvers: [PrimeVueResolver()] }),
    ],
    build: { cssCodeSplit: false, minify: 'terser' },
    resolve: {
      alias: Object.fromEntries(
        ['', 'assets', 'pages', 'features', 'process', 'infrastructure', 'shared'].map((layer) => [
          '@' + layer,
          fileURLToPath(new URL('./src/' + layer, import.meta.url)),
        ]),
      ),
    },
    server: { port: 5173, strictPort: true, proxy: { '/api': 'http://127.0.0.1:' + (env.API_PORT || 4310) } },
  }
})
