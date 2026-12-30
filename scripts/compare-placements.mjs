// Rebuild the two tables from the three public fixtures named in data/README.md.
// Never fetch anything here. Refuse different versions before parsing their rows.
import assert from 'node:assert/strict'
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {callTool,version} from '../tools.mjs'
import {branches,rows,model} from '../lib/fragment.mjs'

const paths=process.argv.slice(2)
if (paths.length!==3 && paths.length!==4) {
  console.error('Usage: node scripts/compare-placements.mjs pairs.jsonl placements.jsonl reference.csv [NEW_DIRECTORY]')
  process.exit(2)
}
const inputs={}
function read(i, name, size, sha256) {
  const data=readFileSync(paths[i])
  assert.equal(data.length,size,name+' size')
  assert.equal(createHash('sha256').update(data).digest('hex'),sha256,name+' SHA-256')
  inputs[name]=sha256
  return data.toString('utf8').trimEnd().split('\n')
}
const pairs=read(0,'pairs.jsonl',311777,'a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5').map(JSON.parse)
const placements=read(1,'placements.jsonl',66612,'8fa34d43d39213df113e35f1037ca194beeb8002447a2453c33b4836bb0f2f8a').map(JSON.parse)
const [header,...lines]=read(2,'reference.csv',67977,'0ed156fbd9306931d89a782b3fb5a33b721116fc75e9ad60d73bf03fad32a27a')
assert.equal(pairs.length,168)
assert.deepEqual(placements, rows)
assert.equal(lines.length,768)
const keys=header.split(',')
// These exact reference bytes contain no quoted or multi-line values.
const ref=new Map(lines.map(line=>{
  const values=line.split(',')
  assert.equal(values.length,keys.length)
  const item=Object.fromEntries(keys.map((key,i)=>[key,values[i]]))
  return [item.sample,item]
}))
assert.equal(ref.size,768)
const compare=(clues,hourPillar,basis='shared')=>
  callTool('compare_bazi_ziwei_hour',{clues,hourPillar,basis})
const stems=[...'甲乙丙丁戊己庚辛壬癸']
const cycle=Array.from({length:60},(_,i)=>stems[i%10]+branches[i%12])
const hours=[], charts=[]
let exhaustive=0
function known(clues) {
  const matches=placements.filter(p=>p.life===clues.life && p.body===clues.body)
  const result=callTool('check_ziwei_placements',{clues})
  assert.deepEqual(result.matches.map(m=>m.id),matches.map(m=>m.id))
  assert.equal(matches.length,2)
  assert.equal(result.checkNext[0].field,'wenchang')
  assert.equal(result.checkNext[0].worst,1)
  return matches
}
// Each known row is the positive control for one branch and a negative control
// for eleven others. The opposite branch produces an alternate explanation.
for (const p of placements) {
  const clues={life:p.life,body:p.body}
  const candidates=known(clues)
  for (const [i,branch] of branches.entries()) {
    const offset=(i-branches.indexOf(p.hour)+12)%12
    const target=candidates.find(q=>q.hour===branch)
    assert.equal(!!target,offset===0||offset===6)
    const result=compare(clues,cycle[i])
    const status=!target?'none':target.id===p.id?'original':'alternative'
    assert.equal(result.count,Number(!!target))
    assert.equal(result.matches[0]?.id,target?.id)
    if (offset===6) assert.equal((target.month-p.month+12)%12,6)
    for (const basis of ['unknown','separate']) {
      const kept=compare(clues,cycle[i],basis)
      assert.equal(kept.count,2)
      assert.equal(kept.applied,false)
      assert.deepEqual(kept.sameBranchIDs,target?[target.id]:[])
    }
    for (const pillar of cycle.filter(q=>q[1]===branch)) {
      const test=compare(clues,pillar)
      assert.deepEqual(test.matches,result.matches)
      exhaustive++
    }
    const marked=compare({...clues,wenchang:p.wenchang},cycle[i])
    assert.equal(marked.count,Number(offset===0))
    hours.push({id:p.id+'-'+String(i).padStart(2,'0'),placement:p.id,month:p.month,hour:p.hour,
      ...clues,wenchang:p.wenchang,probePillar:cycle[i],probeBranch:branch,offset,
      result:status,selected:target?.id??null,withWenchang:marked.matches[0]?.id??null})
  }
}
const clockBranch=clock=>branches[Math.floor((Number(clock.slice(11,13))+1)/2)%12]
for(const pair of pairs) {
  for (const [side,inKey,key,other] of [['A','a','left','right'],['B','b','right','left']]) {
    const id=pair.id+'-'+side
    const z=ref.get(id), src=pair[key], neighbor=pair[other]
    const obs=pair[inKey]
    const {pillars,baziClock,ziweiClock,ziweiDate}=src
    const clock={baziClock,dayBoundary:obs.midnight?'00:00':'23:00',hourBasis:'next-at-23'}
    const checked=callTool('check_pillars',{pillars:pillars.split(' '),clock})
    assert(checked.ok,id)
    assert.equal(checked.clock.hour,src.hour)
    assert.equal(z.placementDate,ziweiDate)
    assert.equal(src.hour[1],clockBranch(baziClock))
    assert.equal(z.hour,clockBranch(ziweiClock))
    assert.equal(src.hour[1],z.hour)
    assert.equal(z.life,src.lifeBranch)
    assert.equal(z.body,src.bodyBranch)
    const clues={life:z.life,body:z.body}
    const candidates=known(clues)
    const placement=candidates.find(p=>p.id===z.id)
    assert.equal(placement.month,Number(z.month))
    assert.equal(placement.hour,z.hour)
    assert.equal(placement.wenchang,z.wenchang)
    // Counterfactuals. "Shared" is a comparison condition, never inferred from the output.
    const aligned=compare(clues,src.hour)
    const crossed=compare(clues,neighbor.hour)
    assert.equal(aligned.count,1)
    assert.equal(aligned.matches[0].id,z.id)
    assert.equal(crossed.count,Number(src.hour[1]===neighbor.hour[1]))
    assert.equal(crossed.matches[0]?.id,crossed.count?z.id:undefined)
    for(const basis of ['unknown','separate']) {
      for(const pillar of [src.hour,neighbor.hour]) assert.equal(compare(clues,pillar,basis).count,2)
    }
    const deltaSeconds=(Date.parse(ziweiClock+'Z')-Date.parse(baziClock+'Z'))/1000
    assert([0,1].includes(deltaSeconds))
    charts.push({id,pair:pair.id,side,topic:pair.topic,solar:obs.solar,dayBoundary:clock.dayBoundary,
      baziClock,ziweiClock,deltaSeconds,ziweiDate,pillars,hourPillar:src.hour,printedOK:checked.printed.ok,
      clockOK:checked.ok,placement:z.id,month:placement.month,hour:z.hour,...clues,wenchang:z.wenchang,
      aligned:aligned.matches[0].id,crossPillar:neighbor.hour,crossed:crossed.matches[0]?.id??null})
  }
}
const n=(a,f)=>a.filter(f).length
const delta=(key,f)=>n(charts,(x,i)=>x.side==='A'&&f(x[key],charts[i+1][key]))
const changed=k=>delta(k,(x,y)=>x!==y)
const summary={version,model,inputs,
  grid:{rows:hours.length,allLegalPillars:exhaustive,original:n(hours,x=>x.result==='original'),
    alternative:n(hours,x=>x.result==='alternative'),none:n(hours,x=>x.result==='none'),
    withWenchang:n(hours,x=>x.withWenchang!==null)},
  cases:{pairs:pairs.length,sides:charts.length,printedOK:n(charts,x=>x.printedOK),clockOK:n(charts,x=>x.clockOK),
    sameSecond:n(charts,x=>!x.deltaSeconds),oneSecondApart:n(charts,x=>x.deltaSeconds===1),
    aligned:n(charts,x=>x.aligned===x.placement),crossedCompatible:n(charts,x=>x.crossed!==null),
    crossedRejected:n(charts,x=>x.crossed===null),differentHourPairs:changed('hour'),differentMonthPairs:changed('month'),
    differentPlacementPairs:changed('placement'),
    byTopic:Object.fromEntries([...new Set(pairs.map(q=>q.topic))].map(t=>[t,{
      sides:n(charts,x=>x.topic===t),rejected:n(charts,x=>x.topic===t&&x.crossed===null)}]))}}
assert.deepEqual([summary.grid.original,summary.grid.alternative,summary.grid.none,summary.grid.withWenchang],[144,144,1440,144])
assert.deepEqual([summary.cases.printedOK,summary.cases.clockOK,summary.cases.crossedRejected,summary.cases.oneSecondApart],[301,336,76,11])
assert.equal(new Set(charts.map(row=>row.id)).size,336)
const dir=paths[3]
if(dir) mkdirSync(dir) // refuse to overwrite an existing directory
function output(file,body) {
  if(dir) writeFileSync(join(dir,file),body,{flag:'wx'})
  else assert(readFileSync(new URL('../data/'+file,import.meta.url),'utf8')===body,file+' changed')
}
for(const [name,table] of [['hours',hours],['chart-pairs',charts]]) {
  const columns=Object.keys(table[0])
  const csv=[columns.join(',')]
  for(const row of table) {
    assert.deepEqual(Object.keys(row),columns)
    const entries=columns.map(k=>row[k]===null?'':String(row[k]))
    assert(entries.every(v=>!/[,"\r\n]/.test(v)&&!/^[=+\-@]/.test(v)))
    csv.push(entries.join(','))
  }
  output(name+'.csv',csv.join('\n')+'\n')
  output(name+'.jsonl',table.map(x=>JSON.stringify(x)).join('\n')+'\n')
}
output('summary.json',JSON.stringify(summary,null,2)+'\n')
console.log(JSON.stringify(summary))
