import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import tailwind from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '../../', 'API_')
  return {
    plugins: [vue(), tailwind()],
    build: { cssCodeSplit: false },
    resolve: {
      alias: Object.fromEntries(
        ['', 'assets', 'pages', 'features', 'process', 'infrastructure', 'shared'].map((layer) => [
          '@' + layer,
          fileURLToPath(new URL('./src/' + layer, import.meta.url)),
        ]),
      ),
    },
    server: { port: 5173, proxy: { '/api': 'http://127.0.0.1:' + (env.API_PORT || 4310) } },
  }
})
