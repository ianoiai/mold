// node digamma/wasm.mjs [file argument ...]: as digamma.mjs, but with gen/digamma.wasm, which hypha made of digamma.hypha.
// That only needs WASI, so other hosts can do without this file.
import { readFileSync } from 'node:fs'
process.removeAllListeners('warning')                  // that WASI is experimental
const { WASI } = await import('node:wasi')
const wasi = new WASI({ version: 'preview1', args: ['digamma', ...process.argv.slice(2)], preopens: { '.': '.', '/': '/' } })
const { instance } = await WebAssembly.instantiate(readFileSync(new URL('../gen/digamma.wasm', import.meta.url)), wasi.getImportObject())
process.exitCode = wasi.start(instance)
