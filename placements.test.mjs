import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {callTool, checkArguments, createSession, tools} from './tools.mjs'
import {branches, fields, rows, solve, values} from './lib/fragment.mjs'
import {checkColumns, hourBranch} from './lib/columns.mjs'

const lab = 'check_ziwei_placements', join = 'compare_bazi_ziwei_hour'
const source = readFileSync(new URL('./palaces.jsonl',import.meta.url),'utf8')
const samples = source.trim().split('\n').map(JSON.parse)
const pair = {life:'丑',body:'卯'}
const check = (clues,opts={}) => callTool(lab,{clues,...opts})
const compare = (clues,hourPillar,basis) => callTool(join,{clues,hourPillar,basis})
const response = s => execFileSync(process.execPath,['server.mjs'],{
  input:s,encoding:'utf8',maxBuffer:4*1024*1024
}).trim().split('\n').map(JSON.parse)

test('12 examples over the actual stdio transport and the browser session agree',()=>{
  const got = response(source)
  const memory = []
  const accept=createSession(m=>memory.push(m))
  for(const frame of samples) accept(JSON.stringify(frame))
  assert.deepEqual(got,memory)
  assert.deepEqual(got.map(r=>r.id),Array.from({length:14},(_,i)=>i+1))
  assert.equal(got[0].result.serverInfo.version,'1.2.0')
  assert.deepEqual(got[1].result.tools.map(q=>q.name),['resolve_civil_time','check_pillars','trace_channels',lab,join])
  assert.ok(Buffer.byteLength(JSON.stringify(got[1])) < 24576)
  const states=got.slice(2).map(({result:v})=>{
    assert.deepEqual(v.structuredContent,JSON.parse(v.content[0].text))
    return v.structuredContent
  })
  assert.deepEqual(states.map(x=>x.count),[2,2,1,0,1,1,0,2,2,1,1,0])
  assert.equal(states[0].checkNext[0].field,'wenchang')
  assert.deepEqual(states[1].checkNext,[])
  assert.equal(states[2].matches[0].id,'ZW-01-01')
  assert.equal(states[3].distance,1)
  assert.equal(states[4].matches[0].id,'ZW-01-01')
  assert.deepEqual(states.slice(5).map(x=>x.status),['compatible-hour','incompatible-hour',
    'keep-separate','keep-separate','compatible-hour','compatible-hour','inconsistent-ziwei'])
  assert.deepEqual(states.slice(9,11).map(t=>t.matches[0].id),['ZW-07-00','ZW-08-00'])
})

test('The matching branch only narrows a confirmed common clock',()=>{
  for (const basis of ['separate','unknown']) {
    for (const hour of ['癸丑','壬子']) {
      const r=compare(pair,hour,basis)
      assert.equal(r.applied,false)
      assert.deepEqual(r.matches,check(pair).matches)
      assert.equal(r.sameBranchCount,Number(hour==='癸丑'))
    }
  }
  const resolved=compare(pair,'癸丑','shared')
  assert.equal(resolved.count,1)
  assert.deepEqual(resolved.ziweiHours,['丑','未'])
  assert.equal(resolved.matches[0].id,'ZW-01-01')
  const impossible=compare(pair,'壬子','shared')
  assert.equal(impossible.status,'incompatible-hour')
  assert.equal(impossible.ziweiCount,2)
  assert.equal(impossible.count,0)
  const fixed=compare({hour:'子'},'壬子','shared')
  assert.equal(fixed.count,12)
  assert.equal(compare({hour:'子'},'癸丑','shared').count,0)
})

test('Life, Body and Wen Chang exhaust the 1,728 branch triples',()=>{
  const groups={unique:0,'life-body':0,extra:0}
  for (const life of branches)for(const body of branches) {
    const result=check({life,body})
    const l=branches.indexOf(life), b=branches.indexOf(body)
    assert.equal(result.count,(l+b)%2?0:2)
    if(result.count===2){
      assert.equal(result.checkNext[0].field,'wenchang')
      assert.equal(result.checkNext[0].worst,1)
      assert.equal(result.fixed.wealth,result.matches[0].wealth)
      assert.equal(result.fixed.wealth,result.matches[1].wealth)
      assert.deepEqual(result.without,{life:12,body:12})
    }
    for(const wenchang of branches){
      const clues={life,body,wenchang}, r=check(clues)
      // Recover an hour first from the printed star, then infer the effective month.
      const h=(10-branches.indexOf(wenchang)+12)%12
      const m=(l+h+10)%12+1
      const compatible=(l+2*h)%12===b
      if (compatible) {
        groups.unique++
        assert.equal(r.count,1)
        assert.equal(r.matches[0].month,m)
        assert.equal(r.matches[0].hour,branches[h])
        assert.equal(r.without.wenchang,2)
        assert.equal(r.distance,0)
        assert.equal(r.matches[0].wenchang,wenchang)
      } else {
        groups[result.count?'extra':'life-body']++
        assert.equal(r.count,0)
        assert.equal(r.distance,1)
        assert.equal(r.status,'conflict')
        assert.equal(r.checkNext.length,0)
        const conflict=Object.fromEntries(r.conflict.map(k=>[k,clues[k]]))
        assert.equal(solve(conflict).count,0)
        for(const k in conflict) {
          const less={...conflict};delete less[k]
          assert.ok(solve(less).count>0)
        }
        assert.ok(r.examples.length>0 && r.examples.length<=3)
        for(const group of r.examples){
          assert.deepEqual(Object.keys(group.example.set),group.change)
          const corrected=solve({...clues,...group.example.set})
          assert.ok(corrected.matches.some(x=>x.id===group.example.id))
        }
      }
    }
  }
  assert.deepEqual(groups,{unique:144,'life-body':864,extra:720})
})

test('Every single field, fixed clue, and next-question bucket is reproducible',()=>{
  let max=0
  for(const key of fields) for(const value of values(key)){
    const input={[key]:value},r=check(input)
    const hits=rows.filter(row=>row[key]===value)
    assert.equal(r.count,hits.length)
    assert.equal(r.without[key],144)
    max=Math.max(max,r.count)
    for(const [field,fixed] of Object.entries(r.fixed))assert(hits.every(x=>x[field]===fixed))
    for(const suggestion of r.checkNext){
      assert(!Object.hasOwn(input,suggestion.field))
      assert.equal(suggestion.worst,Math.max(...suggestion.options.map(o=>o.count)))
      assert.equal(suggestion.options.reduce((sum,o)=>sum+o.count,0),hits.length)
      for(const part of suggestion.options)assert.equal(hits.filter(x=>x[suggestion.field]===part.value).length,part.count)
    }
  }
  assert.equal(max,24)
  assert.equal(check(pair,{readable:['wealth']}).checkNext.length,0)
  assert.equal(check(pair,{readable:['wealth','wenqu']}).checkNext[0].field,'wenqu')
  assert.equal(check(pair,{readable:[]}).checkNext.length,0)
})

test('All 60 legal pillars across every placement. No silent shared-clock assumption.',()=>{
  let accepted=0,conflicts=0
  for(let i=0;i<60;i++){
    const branch=branches[i%12],pillar='甲乙丙丁戊己庚辛壬癸'[i%10]+branch
    for(const {month,hour,id} of rows){
      const r=compare({month,hour},pillar,'shared')
      if(hour===branch){
        accepted++
        assert.deepEqual(r.sameBranchIDs,[id])
      }else{
        conflicts++
        assert.equal(r.status,'incompatible-hour')
        assert.deepEqual(r.matches,[])
      }
    }
  }
  assert.deepEqual([accepted,conflicts],[720,7920])
})

test('Localized results and reproducible conflicts do not mutate the input',()=>{
  const clues=Object.freeze({life:'丑',body:'卯',wenchang:'午',month:12,hour:'戌'})
  const scores = rows.map(r=>Object.entries(clues).filter(([k,v])=>r[k]!==v).length)
  const seen=new Set()
  for(const language of ['en','zh-CN','zh-TW']){
    const r=check(clues,{language})
    assert.equal(r.distance,Math.min(...scores))
    assert.equal(r.status,'conflict')
    assert.equal(r.repairGroups,solve(clues).repairs.length)
    assert.equal(r.examples.length,Math.min(3,r.repairGroups))
    assert.ok(!r.summary.includes('undefined'))
    seen.add(r.summary)
    assert.deepEqual(r.clues,clues)
  }
  assert.equal(seen.size,3)
})

test('No missing values, malformed clues, private keys or inherited object fields',()=>{
  assert.equal(tools[3].inputSchema.additionalProperties,false)
  assert.equal(tools[4].inputSchema.additionalProperties,false)
  assert(!checkArguments(lab,{clues:pair,birthDate:'2024-01-01'}))
  assert(!checkArguments(join,{clues:pair,hourPillar:'癸丑'}))
  const invalid=[{},null,[],{month:'1'},{month:0},{hour:'丑时'},{month:13},{month:1.5},{life:'子丑'},
    {bodyIn:'命宮'},{body:'命宮'},{id:'ZW-01-01'},{unknown:'unknown'},{personalNotes:'x'},JSON.parse('{"__proto__":{}}')]
  for(const clues of invalid)assert.throws(()=>check(clues))
  for(const readable of [['x'],null,['life','life'],[13],{},'body'])assert.throws(()=>check(pair,{readable}))
  assert.throws(()=>check(pair,{language:'unknown'}))
  for(const args of [[pair,'子','shared'],[pair,'甲丑','shared'],[pair,'癸丑',''],[pair,'癸丑','SHARED']])
    assert.throws(()=>compare(...args))
  const calls=invalid.map((clues,i)=>({jsonrpc:'2.0',id:i+50,method:'tools/call',params:{name:lab,arguments:{clues}}}))
  const got=response([...samples.slice(0,2),...calls,samples[3]].map(x=>JSON.stringify(x)).join('\n'))
  assert(got.slice(1,-1).every(x=>x.result.isError))
  assert.equal(got.at(-1).result.structuredContent.count,2)
})

test('Printed pair checks preserve the Python field order, whitespace and sexagenary cycle',()=>{
  let valid=0
  for(const s of '甲乙丙丁戊己庚辛壬癸')for(const b of branches){
    const hour=s+b, printed=checkColumns(['甲子','丙寅','甲子',hour])
    assert.deepEqual(printed.checks.map(c=>c.rule),['year','month','day','hour','year_month','day_hour'])
    if(printed.checks[3].status==='pass'){
      valid++
      assert.equal(hourBranch(hour),b)
    }else assert.throws(()=>hourBranch(hour))
  }
  assert.equal(valid,60)
  assert(checkColumns([' 甲子 ','\u001c丙寅','甲子\u0085','甲子']).ok)
  assert(!checkColumns(['\ufeff甲子','丙寅','甲子','甲子']).ok)
  assert.equal(checkColumns(['𠮷','丙寅','甲子','甲子']).checks[0].reason,'年柱应有两个字，实际为 1 个。')
})
