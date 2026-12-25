// node agar/page/check.mjs dir: is the page that `make` wrote there right?
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
const dir = process.argv[2]
let ok = 0
const is = (what, got, want) => { if (got === want) ok++; else { process.exitCode = 1; console.log(`FAIL ${what}\n  got  ${got}\n  want ${want}`) } }
const page = readFileSync(dir + '/index.html', 'utf8')
const between = (start, end) => new Map(page.split(start).slice(1).map(x => [x.slice(0, x.indexOf('"')), x.slice(x.indexOf('<pre>') + 5, x.indexOf(end))]))
const drawn = between(/<article class="[^"]*" data-file="/, '</pre></article>')
const kept = new Map(page.split('<pre data-kept data-file="').slice(1).map(x => [x.slice(0, x.indexOf('"')), x.slice(x.indexOf('>') + 1, x.indexOf('</pre>'))]))
const text = x => x.replace(/<[^>]*>/g, '').replaceAll('&lt;', '<').replaceAll('&amp;', '&')
// a drawing's text is its file, for every file, and names lead to where they are from
is('drawings are their files', [...drawn].filter(([f, x]) => text(x) !== readFileSync(f, 'utf8')).map(([f]) => f).join(' '), '')
is('and so is what it keeps of gen/', [...kept].filter(([f, x]) => text(x) !== readFileSync(f, 'utf8')).map(([f]) => f).join(' '), '')
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(f => f && !f.endsWith('.woff2') && (!f.startsWith('gen/') || f.endsWith('.vau')))
is('every file is there', files.filter(f => !drawn.has(f) && !kept.has(f)).join(' '), '')
is('nothing is left to fill in', page.startsWith('<!DOCTYPE html>') && !/@(page|looks|files|kept)@/.test(page.slice(0, 200) + page.slice(-400)), true)
is('the page is a program', (await import(resolve(dir, 'page.js'))).default.length, 2)
is("a pattern's names are drawn as names", /<span class="local">v<\/span>, <span class="local">b<\/span><span class="bracket">\]<\/span> <span class="sign">=<\/span>/.test(drawn.get('wasm/core.hypha')), true)
is('ℕ in another file', drawn.get('U/Γ/arithmetic.hypha').includes('<a data-to="U/Π/Π.hypha:5">ℕ</a>'), true)
is('names by what they are', ['<a class="keyword" data-to="hypha/language.hypha:n">def</a>', '<a class="operator" data-to="hypha/prelude.hypha:n">and</a>', '<a class="builtin" data-to="hypha/language.hypha">empty</a>', '<span class="constant">true</span>'].filter(x => !drawn.get('U/Π/rules.hypha').replace(/:\d+"/g, ':n"').includes(x)).join(' '), '')
is('a parameter', drawn.get('hypha/prelude.hypha').includes('<span class="local">f</span>'), true)
console.log(ok, 'ok')
