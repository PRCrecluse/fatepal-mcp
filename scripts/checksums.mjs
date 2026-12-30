import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const dir = new URL('../data/',import.meta.url)
const list = readdirSync(dir).filter(f=>!f.startsWith('.') && f!=='SHA256SUMS').sort()
const sums = list.map(f=>createHash('sha256').update(readFileSync(new URL(f,dir))).digest('hex')+'  '+f).join('\n')+'\n'
const out = new URL('SHA256SUMS',dir)
if (process.argv[2] === '--write') writeFileSync(out,sums)
else assert.equal(readFileSync(out,'utf8'),sums)
console.log(list.length+' data files verified')
