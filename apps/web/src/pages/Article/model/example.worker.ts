import variant from '@jitl/quickjs-singlefile-browser-release-sync'
import { newQuickJSWASMModuleFromVariant, Scope, type QuickJSWASMModule } from 'quickjs-emscripten-core'
import consoleSetup from './exampleConsole.js?raw'
import { executionTimeout, maxSourceLength, type ExecutionResult, type WorkerMessage } from './exampleExecution'

function execute(engine: QuickJSWASMModule, source: string): ExecutionResult {
  if (source.length > maxSourceLength) return { kind: 'sourceLimit' }
  return Scope.withScope((scope) => {
    const runtime = scope.manage(engine.newRuntime())
    runtime.setMemoryLimit(8 * 1024 * 1024)
    runtime.setMaxStackSize(256 * 1024)
    runtime.removeModuleLoader()
    const deadline = performance.now() + executionTimeout
    const expired = () => performance.now() >= deadline
    runtime.setInterruptHandler(expired)
    const vm = scope.manage(runtime.newContext())
    const readOutput = scope.manage(vm.unwrapResult(vm.evalCode(consoleSetup)))
    const result = vm.evalCode(source, 'example.js', { type: 'global' })
    let error = result.error
    if ('value' in result) result.value.dispose()
    while (!error && !expired() && runtime.hasPendingJob()) {
      error = runtime.executePendingJobs(32).error
    }
    if (error) scope.manage(error)
    if (expired()) return { kind: 'timeout' }
    const rendered = vm.callFunction(readOutput, vm.undefined, error ? [error] : [])
    if (rendered.error) {
      rendered.error.dispose()
      return { kind: expired() ? 'timeout' : 'runnerError' }
    }
    const value = scope.manage(rendered.value)
    if (vm.eq(value, vm.null)) return { kind: 'outputLimit' }
    return { kind: error ? 'exception' : 'success', text: vm.getString(value) }
  })
}

function send(result: WorkerMessage) {
  self.postMessage(result)
}

self.onmessage = async ({ data }: MessageEvent<string>) => {
  try {
    const engine = await newQuickJSWASMModuleFromVariant(variant)
    send({ kind: 'ready' })
    send(execute(engine, data))
  } catch {
    send({ kind: 'runnerError' })
  }
}
