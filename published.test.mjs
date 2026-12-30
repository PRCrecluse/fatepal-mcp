import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {callTool, tools, version, createSession} from './tools.mjs'
import {rows,branches} from './lib/fragment.mjs'
import {selection, presets, cards, results} from './web/view.mjs'

const data=f=>readFileSync(new URL('./'+f,import.meta.url))
const read=f=>data(f).toString('utf8')
const json=f=>JSON.parse(read(f))
const table=n=>read('data/'+n+'.jsonl').trim().split('\n').map(JSON.parse)
const compare=(p,hourPillar,basis)=>callTool('compare_bazi_ziwei_hour',{clues:{life:p.life,body:p.body},hourPillar,basis})
const charts=table('chart-pairs')
const summary=json('data/summary.json')
const placements=new Map(rows.map(r=>[r.id,r]))
const languages=['en','zh-CN','zh-TW','ja','ko','vi','id','es','de','it','fr','pt-BR']

test('distribution and citation versions, tool inventory and per-file checksums',()=>{
  const ext=json('extension/manifest.json')
  assert.equal(summary.version,version)
  assert.equal(json('package.json').version,version)
  assert.equal(ext.version,version)
  assert.deepEqual(ext.tools.map(t=>t.name),tools.map(t=>t.name))
  assert.equal(ext.server.entry_point,'server/server.mjs')
  for(const f of ['CITATION.cff','data/CITATION.cff'])assert(read(f).includes('\nversion: "'+version+'"'))
  const hashes=read('data/SHA256SUMS').trimEnd().split('\n')
  assert.equal(hashes.length,10)
  for(const row of hashes){
    const [hash,file]=row.split('  ')
    assert.equal(createHash('sha256').update(data('data/'+file)).digest('hex'),hash)
  }
})

test('each published hour probe has the correct forward offset, witness and branch',()=>{
  const probes=table('hours')
  assert.equal(probes.length,1728)
  assert.equal(new Set(probes.map(p=>p.id)).size,1728)
  const counts={original:0,alternative:0,none:0}
  for(const q of probes) {
    const p=placements.get(q.placement)
    assert(p)
    for(const k of ['month','hour','life','body','wenchang'])assert.equal(q[k],p[k])
    assert.equal(q.probePillar[1],q.probeBranch)
    assert.equal(q.offset,(branches.indexOf(q.probeBranch)-branches.indexOf(p.hour)+12)%12)
    const id=compare(p,q.probePillar,'shared').matches[0]?.id??null
    assert.equal(id,q.selected)
    const category=id===q.placement?'original':id?'alternative':'none'
    assert.equal(q.result,category)
    counts[category]++
    if(category==='alternative'){
      const other=placements.get(id)
      assert.equal(q.offset,6)
      assert.equal((other.month-p.month+12)%12,6)
      assert.notEqual(other.wenchang,p.wenchang)
    }
    assert.equal(q.withWenchang,category==='original'?p.id:null)
  }
  assert.deepEqual(counts,{original:144,alternative:144,none:1440})
})

test('all 336 chart sides replay the day, hour, same-side and swapped checks',()=>{
  assert.equal(charts.length,336)
  assert.equal(new Set(charts.map(q=>q.id)).size,336)
  let swaps=0,seconds=0,flags=0
  for(const [i,q] of charts.entries()){
    const partner=charts[i^1]
    assert.equal(q.pair,partner.pair)
    assert.notEqual(q.side,partner.side)
    assert.equal(q.crossPillar,partner.hourPillar)
    const row=placements.get(q.placement)
    for(const k of ['month','hour','life','body','wenchang'])assert.equal(q[k],row[k])
    const args={pillars:q.pillars.split(' '),clock:{
      baziClock:q.baziClock,dayBoundary:q.dayBoundary,hourBasis:'next-at-23'}}
    const check=callTool('check_pillars',args)
    assert.equal(check.printed.ok,q.printedOK)
    assert.equal(check.ok,q.clockOK)
    assert(check.ok)
    assert.equal(check.clock.hour,q.hourPillar)
    assert.equal((Date.parse(q.ziweiClock+'Z')-Date.parse(q.baziClock+'Z'))/1000,q.deltaSeconds)
    const own=compare(q,q.hourPillar,'shared')
    const swapped=compare(q,q.crossPillar,'shared')
    assert.equal(own.matches[0].id,q.aligned)
    assert.equal(q.aligned,q.placement)
    assert.equal(swapped.matches[0]?.id??null,q.crossed)
    assert.equal(compare(q,q.crossPillar,'unknown').count,2)
    assert.equal(compare(q,q.crossPillar,'separate').count,2)
    swaps+=Number(!swapped.count)
    flags+=Number(!check.printed.ok)
    seconds+=q.deltaSeconds
  }
  assert.deepEqual({swaps,seconds,flags},{swaps:76,seconds:11,flags:35})
  assert.equal(summary.cases.crossedRejected,swaps)
  assert.equal(summary.cases.oneSecondApart,seconds)
  assert.equal(summary.cases.clockOK-summary.cases.printedOK,flags)
})

test('the two annotated counterexamples preserve their evidence',()=>{
  const pair=id=>charts.filter(q=>q.pair===id)
  assert.deepEqual(pair('FPX-009').map(r=>[r.hourPillar,r.wenchang,r.placement,r.ziweiDate]),
    [['壬子','戌','ZW-07-00','2007-09-10'],['壬子','戌','ZW-08-00','2007-09-11']])
  assert.deepEqual(pair('FPX-025').map(r=>[r.hourPillar,r.baziClock,r.crossed]),
    [['癸丑','2024-02-29T01:04:00',null],['壬子','2024-02-29T00:31:26',null]])
  assert.equal(pair('FPX-026')[1].deltaSeconds,1)
})

test('all localized examples and static results match the tools',()=>{
  const strings=l=>({locale:l,...json('web/text/'+l+'.json')})
  const labels=new Set()
  for(const l of languages){
    const t=strings(l)
    assert.deepEqual(Object.keys(t),Object.keys(strings('en')))
    assert.equal(t.b.length,12)
    labels.add(t.title)
    assert.deepEqual(presets.map(p=>{
      const r=selection(t,p)
      const text=results(t,r)
      assert(text.includes(r.note))
      assert(!text.includes('undefined'))
      assert.equal((text.match(/data-row=/g)||[]).length,r.outcome.count)
      return r.outcome.count
    }),[2,1,1,0,1,0])
    const example=cards(t,...charts.filter(q=>q.pair==='FPX-025'))
    assert(example.includes('ZW-01-01')&&example.includes('ZW-01-00')&&example.includes('∅'))
  }
  assert.equal(labels.size,12)
})

test('stdio request sizes are measured as UTF-8 bytes',()=>{
  const replies=[]
  const send=createSession(x=>replies.push(x))
  const body=JSON.stringify({id:9,jsonrpc:'2.0',method:'ping',params:{memo:'命'.repeat(300)}})
  const line=body+' '.repeat(65536-Buffer.byteLength(body))
  send(line)
  send(line+' ')
  send(body)
  assert.deepEqual(replies.map(q=>q.error?.code??q.id),[9,-32600,9])
})
