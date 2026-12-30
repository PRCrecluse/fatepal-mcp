// Replay only the two published synthetic fixtures. No network or credentials.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { once } from 'node:events'

const paths = process.argv.slice(2)
if (paths.length !== 2) {
  console.error('Usage: node verify.mjs observations.csv cities.json')
  process.exit(2)
}
const content = (i, bytes, expected) => {
  const data = readFileSync(paths[i])
  assert.equal(data.length, bytes, 'Unexpected size for input ' + (i+1))
  assert.equal(createHash('sha256').update(data).digest('hex'), expected, 'Unexpected SHA-256 for input ' + (i+1))
  return data.toString('utf8')
}
// This exact CSV has no embedded commas, quotes or multi-line values.
const [header, ...rows] = content(0, 232613, '65adcb66f9e35487d60bd76ffb8e989e9b8e006a6a90b23ba3bdc56dd8428704').trimEnd().split(/\r?\n/)
const keys = header.split(',')
const {stations,tag} = JSON.parse(content(1, 73744, '6f4357d2620e9be046eca8c0998799f6a6e47cc7b7aa02f5c799bf5bf5b18013'))
assert.equal(rows.length,1841)
assert.equal(stations.length,12)
assert.equal(tag,'local-guide-v1.0.0')
const child = spawn(process.execPath, [fileURLToPath(new URL('server.mjs',import.meta.url))],
  {stdio:['pipe','pipe','inherit'], shell:false})
const closed = once(child,'close')
const output = createInterface({input:child.stdout,crlfDelay:Infinity})[Symbol.asyncIterator]()
let seq = 0, timer
async function request(method, params) {
  const id = ++seq
  timer = setTimeout(()=>child.kill(), 30000)
  child.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')
  const {value,done} = await output.next()
  clearTimeout(timer)
  assert(!done,'Unexpected end of MCP stream at '+id)
  const envelope = JSON.parse(value)
  assert.equal(envelope.jsonrpc,'2.0')
  assert.equal(envelope.id,id)
  assert(!envelope.error,'MCP error at '+id)
  const {result} = envelope
  assert(!result.isError,'Tool reported an error at '+id)
  if (method !== 'tools/call') return result
  assert.deepEqual(JSON.parse(result.content[0].text),result.structuredContent)
  return result.structuredContent
}
async function check(pillars, baziClock, midnight) {
  assert.equal(typeof midnight,'boolean')
  const clock = {baziClock, dayBoundary:midnight?'00:00':'23:00', hourBasis:'next-at-23'}
  const r = await request('tools/call',{name:'check_pillars',arguments:{pillars:pillars.split(' '),clock}})
  assert.equal(r.ok,true,'Clock disagreed at '+seq)
  assert.equal(r.checks.length,7)
  assert(r.checks.every(k=>k.status==='pass'))
  assert.equal(r.clock.day+' '+r.clock.hour,pillars.split(' ').slice(2).join(' '))
  return r.printed
}
const counts = {rows:0,printedFlags:0,flaggedInstants:0,flaggedStrings:0,cityCharts:0,cityFlags:0,
  civil:{unique:0,fold:0,gap:0},noClock:0}
try {
  const info = await request('initialize',{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'fatepal-clock-audit',version:'1.0.0'}})
  assert.equal(info.protocolVersion,'2025-11-25')
  child.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n')
  const {tools} = await request('tools/list',{})
  assert.deepEqual(tools.map(t=>t.name),['resolve_civil_time','check_pillars','trace_channels','check_ziwei_placements','compare_bazi_ziwei_hour'])
  const instants = new Set(), strings = new Set()
  for (const line of rows) {
    const fields = line.split(',')
    assert.equal(fields.length,keys.length)
    const v = Object.fromEntries(keys.map((k,i)=>[k,fields[i]]))
    const result = await check(v.pillars,v.clock,v.midnight==='1')
    assert.equal(result.dayHour.expected,v.from_day)
    assert.equal(!result.ok,v.review==='1')
    if (!result.ok) {
      counts.printedFlags++
      instants.add(v.utc)
      strings.add(v.pillars)
    }
    if (++counts.rows % 200 === 0) console.error('Checked '+counts.rows+' observations')
  }
  counts.flaggedInstants=instants.size
  counts.flaggedStrings=strings.size
  for (const station of stations) for (const {name,request:msg,checks} of station.rows) {
    const val = field=>checks.find(k=>k.pointer===field).equals
    const args = msg.params.arguments
    if (name==='local_relationship') {
      assert.equal(val('/rule/ruleId'),'hour-unknown')
      assert(args.input.time == null)
      counts.noClock++
      continue
    }
    const gap = name==='local_resolve_time'
    const input = args.input
    const civil = await request('tools/call',{name:'resolve_civil_time',arguments:gap?args:
      {local:input.date+'T'+input.time,timeZone:input.timeZone}})
    assert.equal(civil.status,val(gap?'/status':'/zoneChecks/input/status'))
    counts.civil[civil.status]++
    if (gap) {
      assert.equal(civil.candidates.length,0)
      continue
    }
    assert.equal(name,'local_chart')
    assert.equal(civil.candidates.length,civil.status==='fold'?2:1)
    const instant = val('/clocks/instant')
    assert(civil.candidates.some(k=>k.offsetSeconds===input.offset*3600 && new Date(k.utc).toISOString()===instant))
    const p = await check(val('/summary/pillars'),val('/clocks/baziClock'),input.midnight)
    if (!p.ok) counts.cityFlags++
    counts.cityCharts++
  }
  assert.deepEqual(counts,{rows:1841,printedFlags:93,flaggedInstants:61,flaggedStrings:1,
    cityCharts:35,cityFlags:10,civil:{unique:27,fold:8,gap:1},noClock:1})
  assert.equal(seq-2,1912)
} finally {
  clearTimeout(timer)
  child.stdin.end()
  const [code] = await closed
  assert.equal(code,0)
}
console.log(JSON.stringify(counts,null,2))
