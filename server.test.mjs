import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const input=readFileSync(new URL('./examples.jsonl',import.meta.url),'utf8')
const run=s=>execFileSync(process.execPath,['server.mjs'],{input:s,encoding:'utf8'}).trim().split('\n').map(x=>JSON.parse(x))
test('Initialize and replay the original three tools over stdio',()=>{
 const a=run(input)
 assert.deepEqual(a.map(x=>x.id),[1,2,3,4,5])
 assert.equal(a[1].result.tools.length,5)
 assert.equal(a[2].result.structuredContent.candidates.length,2)
 assert.equal(a[3].result.structuredContent.ok,false)
 assert.deepEqual(a[4].result.structuredContent.completeChannels,['1-8','2-14'])
 for(const {result} of a.slice(2))assert.deepEqual(JSON.parse(result.content[0].text),result.structuredContent)
})
test('Reject extra fields, bad input and uninitialized calls',()=>{
 const lines=input.trim().split('\n')
 const a=run([lines[2],lines[0],'bad',lines[5].replace('36','66'),lines[4].replace('"pillars":','"person":1,"pillars":'),lines[2]].join('\n'))
 assert.equal(a[0].error.code,-32002)
 assert.equal(a[2].error.code,-32700)
 assert(a[3].result.isError)
 assert.equal(a[4].error.code,-32602)
 assert.equal(a[5].result.tools.length,5)
})
