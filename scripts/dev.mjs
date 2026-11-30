import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import path from 'node:path'
import lockfile from 'proper-lockfile'

const webPort = 5173
const apiPort = Number(process.env.API_PORT ?? 4310)
const url = 'http://localhost:' + webPort

async function checkPort(name, host, port) {
  const probe = createServer()
  try {
    probe.listen({ host, port, exclusive: true })
    await once(probe, 'listening')
  } catch (error) {
    if (error.code !== 'EADDRINUSE') throw error
    throw new Error(`Порт ${name} (${host}:${port}) занят. Проверь, запущен ли Script Almanac в другом терминале.`)
  }
  await new Promise((resolve) => probe.close(resolve))
}

async function start() {
  await mkdir('.nx', { recursive: true })
  const release = await lockfile.lock('package.json', { lockfilePath: '.nx/dev.lock' }).catch((error) => {
    if (error.code !== 'ELOCKED') throw error
    console.log(`Script Almanac уже запущен или запускается. Адрес фронтенда — ${url}`)
    return null
  })
  if (!release) return
  try {
    await checkPort('Vite', 'localhost', webPort)
    await checkPort('API', process.env.API_HOST || '127.0.0.1', apiPort)
    const require = createRequire(import.meta.url)
    const manifest = require.resolve('nx/package.json')
    const nx = path.resolve(path.dirname(manifest), require(manifest).bin.nx)
    const child = spawn(
      process.execPath,
      [nx, 'run-many', '-t', 'dev', '-p', 'web', 'api', '--parallel=2', '--outputStyle=stream'],
      { stdio: 'inherit' },
    )
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => child.kill(signal))
    const [code, signal] = await once(child, 'exit')
    process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1)
  } finally {
    await release()
  }
}

start().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
