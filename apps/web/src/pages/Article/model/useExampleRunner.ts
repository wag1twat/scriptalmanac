import { onScopeDispose, ref } from 'vue'
import { useTranslation } from '@process/i18next/useTranslation'
import { executionTimeout, maxSourceLength, type WorkerMessage } from './exampleExecution'

export function useExampleRunner() {
  const { t } = useTranslation('pages_article')
  const running = ref(false)
  const output = ref<string>()
  let worker: Worker | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  function stop() {
    clearTimeout(timer)
    worker?.terminate()
    worker = undefined
    running.value = false
  }

  function finish(text: string) {
    stop()
    output.value = text
  }

  function run(source: string) {
    stop()
    if (source.length > maxSourceLength) return finish(t('sourceLimit'))
    try {
      const current = new Worker(new URL('./example.worker.ts', import.meta.url), { type: 'module' })
      worker = current
      running.value = true
      output.value = t('running')
      timer = setTimeout(() => finish(t('runnerError')), 30_000)
      current.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
        if (worker !== current) return
        if (data.kind === 'ready') {
          clearTimeout(timer)
          // Also terminate if a native operation stops polling the VM interrupt handler.
          timer = setTimeout(() => finish(t('timeout')), executionTimeout + 500)
        } else if ('text' in data) {
          finish(data.text || t('noOutput'))
        } else {
          finish(t(data.kind))
        }
      }
      current.onerror = () => {
        if (worker === current) finish(t('runnerError'))
      }
      current.postMessage(source)
    } catch {
      finish(t('runnerError'))
    }
  }

  onScopeDispose(stop)
  return { run, running, output, cancel: () => finish(t('stopped')), stop }
}
