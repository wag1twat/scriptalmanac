// Evaluated inside QuickJS. Only the worker holds the returned reader.
;(() => {
  const stringify = JSON.stringify
  const toString = String
  const sameValue = Object.is
  const limit = 8192
  let output = ''
  let lines = 0
  let full = false

  function append(line) {
    if (++lines > 100 || output.length + line.length + (lines > 1 ? 1 : 0) > limit) {
      full = true
      throw new RangeError('Output limit')
    }
    output += (lines > 1 ? '\n' : '') + line
  }

  globalThis.console = {
    log(...values) {
      let line = ''
      for (let i = 0; i < values.length; i++) {
        const value = values[i]
        let formatted
        if (typeof value === 'number') formatted = sameValue(value, -0) ? '-0' : toString(value)
        else if (typeof value === 'bigint') formatted = toString(value) + 'n'
        else {
          try {
            formatted = stringify(value)
          } catch {
            // Circular structures have no JSON representation.
          }
        }
        line += (i ? ' ' : '') + (formatted ?? toString(value))
      }
      append(line)
    },
  }

  return (...errors) => {
    if (!full && errors.length) {
      const message = toString(errors[0])
      if (message.length + output.length + (lines ? 1 : 0) > limit) return null
      output += (lines ? '\n' : '') + message
    }
    return full ? null : output
  }
})()
