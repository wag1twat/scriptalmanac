export const maxSourceLength = 32_768
export const executionTimeout = 1_000
export type ExecutionResult =
  { kind: 'success' | 'exception'; text: string } | { kind: 'timeout' | 'outputLimit' | 'sourceLimit' | 'runnerError' }
export type WorkerMessage = ExecutionResult | { kind: 'ready' }
