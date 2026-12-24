const wasi = (files, args, put) => {
  let memory; const open = {}, enc = new TextEncoder, v = () => new DataView(memory.buffer), b = () => new Uint8Array(memory.buffer)
  const as = args.map(a => enc.encode(a + '\0')), tidy = p => p.split('/').reduce((d, x) => x === '..' ? d.slice(0, -1) : x === '.' || !x ? d : [...d, x], []).join('/')
  let next = 9
  const at = (p, i) => v().getUint32(p + 4 * i, true), set = (p, x) => { v().setUint32(p, x, true); return 0 }
  return { start: i => { memory = i.exports.memory; i.exports._start() }, wasi_snapshot_preview1: {
    fd_write: (fd, p, _, r) => { put(fd, b().slice(at(p, 0), at(p, 0) + at(p, 1))); return set(r, at(p, 1)) },
    fd_read: (fd, p, _, r) => { const f = open[fd], x = f ? f.bytes.subarray(f.i, f.i + at(p, 1)) : []; b().set(x, at(p, 0)); if (f) f.i += x.length; return set(r, x.length) },
    fd_close: fd => { delete open[fd]; return 0 },
    path_open: (_, __, p, n, ___, ____, _____, ______, r) => { const f = tidy(new TextDecoder().decode(b().slice(p, p + n))); if (!(f in files)) return 44; open[next] = { bytes: enc.encode(files[f]), i: 0 }; return set(r, next++) },
    args_sizes_get: (n, s) => { set(n, as.length); return set(s, as.reduce((t, a) => t + a.length, 0)) },
    args_get: (p, to) => { for (const a of as) { set(p, to); p += 4; b().set(a, to); to += a.length } return 0 },
    proc_exit: () => { throw 0 } } }
}
let mold, files = {}
onmessage = async ({ data }) => {
  if (data.wasm) mold = WebAssembly.compile(data.wasm)
  if (data.files) Object.assign(files, data.files)
  if (!data.args) return
  const out = { 1: [], 2: [] }, w = wasi(files, ['mold', ...data.args], (fd, b) => out[fd].push(b)), t = performance.now()
  try { w.start(await WebAssembly.instantiate(await mold, w)) } catch (e) { if (e !== 0) out[2].push(new TextEncoder().encode(String(e))) }
  const said = fd => { const d = new TextDecoder; return out[fd].map(b => d.decode(b, { stream: true })).join('') }
  postMessage({ id: data.id, out: said(1), wrong: said(2), took: performance.now() - t })
}
