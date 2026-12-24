import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
process.removeAllListeners('warning')
const { WASI } = await import('node:wasi')
const wasi = new WASI({ version: 'preview1', args: process.argv.slice(1), preopens: { '.': '.', '/': '/' } })
const file = process.env.DIGAMMA ? pathToFileURL(process.env.DIGAMMA) : new URL('../gen/digamma.wasm', import.meta.url), bytes = readFileSync(file)
if (bytes[0] === 0) process.exitCode = wasi.start((await WebAssembly.instantiate(bytes, wasi.getImportObject())).instance)
else {
  const memory = new WebAssembly.Memory({ initial: 40 }), { default: run } = await import(file)
  process.exitCode = wasi.start({ exports: { memory, _start: () => run(wasi.wasiImport, memory) } })
}
