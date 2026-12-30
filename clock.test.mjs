import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {parseClock} from './clock.mjs'

const frames = readFileSync(new URL('clock.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse)
const send = items => execFileSync(process.execPath, ['server.mjs'], {
  input:items.map(v=>JSON.stringify(v)+'\n').join(''),encoding:'utf8',maxBuffer:2*1024*1024
}).trimEnd().split('\n').map(JSON.parse)
const printed = frames[3].params.arguments
const sample = frames[4].params.arguments
const instant = sample.clock
const call = (...items) => send([...frames.slice(0,2),...items.map((args,i)=>({
  jsonrpc:'2.0',id:i+10,method:'tools/call',params:{name:'check_pillars',arguments:args}
}))]).slice(1)

test('Original fields are preserved. Only check_pillars accepts an optional clock.', () => {
  const answers = send(frames)
  assert.deepEqual(answers.map(x=>x.id),[1,2,3,4,5,6,7,8,9,10])
  const [hello,{result:{tools}}] = answers
  assert.deepEqual(hello.result.serverInfo,{name:'fatepal-mcp',version:'1.2.0'})
  assert.equal(tools.length,5)
  const schema = tools[1].inputSchema
  assert.deepEqual(schema.required,['pillars'])
  assert.deepEqual(schema.properties.clock.required,['baziClock','dayBoundary','hourBasis'])
  for (const k of [0,2,3,4]) assert(!Object.hasOwn(tools[k].inputSchema.properties,'clock'))
  const results = answers.slice(2).map(({result})=>{
    assert(!result.isError)
    assert.deepEqual(result.structuredContent,JSON.parse(result.content[0].text))
    return result.structuredContent
  })
  const [legacy,late,alternate,advanced,fromDay,wrongDay,after,badMonth] = results
  assert.deepEqual(Object.keys(legacy),['ok','pillars','checks'])
  assert.equal(legacy.checks.length,6)
  assert.deepEqual(results.map(v=>v.ok),[false,true,false,true,true,false,true,false])
  assert.deepEqual(late.printed,{ok:legacy.ok, dayHour:legacy.checks[5]})
  assert.equal(late.printed.dayHour.expected,'壬子')
  assert.equal(late.clock.day,'癸亥')
  assert.equal(late.clock.hour,'甲子')
  assert.equal(late.clock.hourStemSource,'甲')
  assert.equal(alternate.clock.hour,'壬子')
  assert.equal(advanced.clock.day,'甲子')
  assert.equal(advanced.clock.hour,'甲子')
  assert.equal(advanced.clock.hourAdvance,1)
  assert.equal(fromDay.clock.hour,'壬子')
  assert.equal(after.clock.hourAdvance,0)
  for (const [value,rule] of [[alternate,'clock_hour'],[wrongDay,'clock_day'],[badMonth,'year_month']]) {
    assert.deepEqual(value.checks.filter(c=>c.status!=='pass').map(c=>c.rule),[rule])
  }
})
test('No date, day boundary or hour basis is filled in for the user', () => {
  const invalid = [null,false,[],{},'23:00',{...instant,zone:'UTC'},...Object.keys(instant).map(k=>
    Object.fromEntries(Object.entries(instant).filter(([key])=>key!==k))),
    ...['23',2300,0,null,['23:00']].map(dayBoundary=>({...instant,dayBoundary})),
    ...['default','','next-day',42,true].map(hourBasis=>({...instant,hourBasis})),
    ...['2024-02-29','2024-02-29T23:59','2024-02-29T23:59:59Z','2024-02-29T23:59:59\n',
      '2024-02-29T23:59:59+08:00','2024-02-29 23:59:59','2024-02-29T24:00:00','2024-02-29T23:59:60',
      '2024-02-29T23:60:00','2000-04-31T00:00:00','1900-02-29T00:00:00','2023-02-29T00:00:00',
      '1899-12-31T23:59:59','2100-01-01T00:00:00','2024-01-00T00:00:00','2024-00-01T00:00:00',
      '2024-月月-日日T00:00:00',null,[],90].map(baziClock=>({...instant,baziClock}))]
  for (const clock of invalid) assert.throws(()=>parseClock(clock))
  const results = call(...invalid.map(clock=>({...printed,clock})))
  assert.equal(results.length,invalid.length)
  for (const {result} of results) {
    assert.equal(result.isError,true)
    assert(!Object.hasOwn(result,'structuredContent'))
  }
  for (const answer of call({clock:instant},{...sample,extra:[]},{...sample,baziClock:'2024-03-01T00:00:00'}))
    assert.equal(answer.error.code,-32602)
})
test('A valid-looking string from another date or double hour still fails', () => {
  const answers = call(
    {...sample,pillars:['甲辰','丙寅','甲子','甲子']},
    {...sample,pillars:['甲辰','丙寅','癸亥','癸丑']},
    {...sample,pillars:['甲辰','丙寅','未','甲子']},
    {...sample,pillars:['甲辰','丙寅','癸亥','甲丑']},
    {...sample,pillars:['甲丑','丙寅','癸亥','甲子']},
  ).map(x=>x.result.structuredContent)
  assert.deepEqual(answers.map(x=>x.printed.ok),[true,true,false,false,false])
  assert(answers.every(v=>!v.ok))
  assert.equal(answers[0].checks[5].expected,'癸亥')
  assert.equal(answers[1].checks[6].expected,'甲子')
  assert.equal(answers[2].printed.dayHour.status,'skip')
  assert.equal(answers[3].checks[3].status,'fail')
  assert.equal(answers[4].checks[4].status,'skip')
})

const stems = '甲乙丙丁戊己庚辛壬癸'
const earthly = '子丑寅卯辰巳午未申酉戌亥'
const cycle = Array.from({length:60},(_,k)=>stems[k%10]+earthly[k%12])
function dayIndex(y,m,d) {
  // Independent integer Gregorian Julian day number, followed by the CWA
  // almanac's one-based order minus one. Noon is used to name the date only.
  const a = Math.floor((14-m)/12), year=y+4800-a, month=m+12*a-3
  const jdn = d + Math.floor((153*month+2)/5) + 365*year + Math.floor(year/4)
    - Math.floor(year/100) + Math.floor(year/400) - 32045
  return (jdn-11)%60
}
const fmt = n=>String(n).padStart(2,'0')
test('All 73,049 Gregorian dates and both sides of the 23:00 convention',()=>{
  assert.equal(cycle[dayIndex(2024,3,1)],'甲子')
  assert.equal(cycle[dayIndex(2024,10,10)],'丁未')
  let count=0
  for (let y=1900;y<=2099;y++) {
    const lengths=[31,y%4===0&&(y%100!==0||y%400===0)?29:28,31,30,31,30,31,31,30,31,30,31]
    for (let m=1;m<=12;m++) for (let d=1;d<=lengths[m-1];d++) {
      const s=String(y)+'-'+fmt(m)+'-'+fmt(d)+'T'
      const n=dayIndex(y,m,d)
      for (const [t,dayBoundary,hourBasis,step,roll] of [
        ['00:00:00','00:00','next-at-23',0,0],
        ['23:00:00','00:00','next-at-23',0,1],
        ['23:59:59','23:00','next-at-23',1,1],
        ['23:00:00','00:00','printed-day',0,0]
      ]) {
        const value=parseClock({baziClock:s+t,dayBoundary,hourBasis})
        assert.equal(value.day,cycle[(n+step)%60])
        assert.equal(value.hour,'甲丙戊庚壬'[(n+roll)%5]+'子')
      }
      count++
    }
  }
  assert.equal(count,73049)
})
test('Every hour edge for a full stem-branch cycle, including 22:59:59 and 00:59:59',()=>{
  let cases=0
  for(let d=0;d<60;d++) for(let h=0;h<24;h++){
    const day = new Date(Date.UTC(2024,2,d+1)).toISOString().slice(0,10)
    const branch = '子丑丑寅寅卯卯辰辰巳巳午午未未申申酉酉戌戌亥亥子'[h]
    for (const hourBasis of ['next-at-23','printed-day']) for (const dayBoundary of ['00:00','23:00']) {
      const roll = Number(h===23&&(hourBasis==='next-at-23'||dayBoundary==='23:00'))
      const start = '甲丙戊庚壬'[(d+roll)%5]
      for (const m of [':00:00',':59:59']) {
        const r = parseClock({baziClock:day+'T'+fmt(h)+m,dayBoundary,hourBasis})
        assert.equal(r.hour,stems[(stems.indexOf(start)+earthly.indexOf(branch))%10]+branch)
        cases++
      }
    }
  }
  assert.equal(cases,11520)
})
