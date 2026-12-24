// node digamma/digamma.mjs [file argument ...]: runs gen/digamma.wasm, which hypha made of digamma.hypha, or another program
// it made: DIGAMMA=/path/to/program. Programs only need WASI, so other hosts can do without this file.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
process.removeAllListeners('warning')                  // that WASI is experimental
const { WASI } = await import('node:wasi')
const wasi = new WASI({ version: 'preview1', args: process.argv.slice(1), preopens: { '.': '.', '/': '/' } })
const file = process.env.DIGAMMA ? pathToFileURL(process.env.DIGAMMA) : new URL('../gen/digamma.wasm', import.meta.url), bytes = readFileSync(file)
if (bytes[0] === 0) process.exitCode = wasi.start((await WebAssembly.instantiate(bytes, wasi.getImportObject())).instance)
else {                                                 // JavaScript
  const memory = new WebAssembly.Memory({ initial: 40 }), { default: run } = await import(file)
  process.exitCode = wasi.start({ exports: { memory, _start: () => run(wasi.wasiImport, memory) } })
}
