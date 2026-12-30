// Render the same example on the server (static build) and in the browser.
import {branches} from '../lib/fragment.mjs'
import {callTool} from '../tools.mjs'

export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const first='check_ziwei_placements'
export const second='compare_bazi_ziwei_hour'
export const presets=[
  ['丑','卯','','癸丑','unknown'],
  ['丑','卯','','癸丑','shared'],
  ['丑','卯','','己未','shared'],
  ['丑','卯','','壬子','shared'],
  ['丑','卯','酉','','unknown'],
  ['丑','卯','午','','unknown']
]
const stems='甲乙丙丁戊己庚辛壬癸'
const cycle=Array.from({length:60},(_,i)=>stems[i%10]+branches[i%12])
const clocks=['unknown','shared','separate']
const item=(key,label,active=false)=>`<option value="${esc(key)}"${active?' selected':''}>${esc(label)}</option>`
const branchText=(x,t)=>{
  const v=t.b[branches.indexOf(x)]
  return v&&v!==x?x+' · '+v:x
}
function field(key,label,items) {
  return `<label for="${key}"><span>${esc(label)}</span><select id="${key}">${items}</select></label>`
}
export function inputs(t) {
  const [life,body]=presets[0]
  const branchesList=val=>branches.map(k=>item(k,branchText(k,t),k===val)).join('')
  const preset=presets.map((_,i)=>item(i,t['preset'+i])).join('')+`<option value="custom" disabled>${esc(t.manual)}</option>`
  return `<div class="left">
    <div class="preset">${field('preset',t.cases,preset)}</div>
    <div class="clues">${field('life',t.life,branchesList(life))}${field('body',t.body,branchesList(body))}
    ${field('wenchang',t.wenchang,item('',t.blank)+branchesList(''))}
    ${field('hourPillar',t.pillar,item('','—')+cycle.map(k=>item(k,k,k==='癸丑')).join(''))}</div>
    <fieldset id="rule"><legend>${esc(t.clockRule)}</legend>
      <div class="rule">${clocks.map((key,i)=>`<label><input type="radio" name="basis" value="${key}"${i?'':' checked'}><span>${esc(t[key])}</span></label>`).join('')}</div>
    </fieldset><p class="note">${esc(t.applyOnly)}</p>
  </div>`
}

export function selection(t, values) {
  const [life,body,wenchang,hourPillar,basis]=values
  const clues={life,body}
  if(wenchang)clues.wenchang=wenchang
  const language=t.locale.startsWith('zh-')?t.locale:'en'
  const single={clues,language}
  const both=hourPillar?{clues,hourPillar,basis,language}:null
  const known=callTool(first,single)
  const outcome=both?callTool(second,both):known
  const note=!known.count?t.conflict:!both?t.alone:!outcome.applied?t.holding:!outcome.count?t.nomatch:t.matched
  return {known,outcome,single,both,note}
}

function wheel(t,known,outcome) {
  const shown=new Set(outcome.matches.map(m=>m.hour))
  const available=new Set(known.matches.map(m=>m.hour))
  const center=112, rad=85
  function point(i,r) {
    const angle=Math.PI*i/6
    return [(center+Math.sin(angle)*r).toFixed(2),(center-Math.cos(angle)*r).toFixed(2)]
  }
  const nodes=branches.map((k,i)=>{
    const [x,y]=point(i,rad)
    const [a,b]=point(i,60)
    const [u,v]=point(i,64)
    const cls=shown.has(k)?'on':available.has(k)?'dropped':'blank'
    return `<g class="${cls}"><line x1="${a}" y1="${b}" x2="${u}" y2="${v}"/>
      <circle cx="${x}" cy="${y}" r="16.5"/><text x="${x}" y="${y}" dy=".36em">${k}</text></g>`
  }).join('')
  return `<svg class="dial" viewBox="0 0 224 224" aria-hidden="true" focusable="false">
    <circle class="rim" cx="112" cy="112" r="110"/><circle class="rim" cx="112" cy="112" r="85"/>
    <circle class="disc" cx="112" cy="112" r="51"/>${nodes}
    <text class="value" x="112" y="112" dy=".34em">${outcome.count}</text>
  </svg>`
}
function recheck(t,known,outcome){
  if(!known.count){
    const choices=known.examples.map(({change,example},i)=>{
      const text=change.map(k=>t[k]+' '+known.clues[k]+' → '+example.set[k]).join(' · ')
      return `<button type="button" data-repair="${i}" aria-label="${esc(t.apply+' · '+text)}">${esc(text)}</button>`
    })
    return `<div class="repair"><b>${esc(t.beforeCount)} · ${esc(t.change)} ${known.distance}</b>
      <p class="note">${esc(t.repairNote)}</p><div class="action">${choices.join('')}</div></div>`
  }
  if(outcome.applied&&!outcome.count) {
    return `<div class="followup"><span>${esc(t.hour)} · ${outcome.ziweiHours.join(' / ')}</span>
      <button type="button" data-separate>${esc(t.separate)}</button></div>`
  }
  return ''
}
export function results(t,sel) {
  const {known,outcome,note}=sel
  const table=outcome.matches.map(row=>`<tr data-row="${row.id}">
    <th scope="row"><code>${row.id}</code></th><td>${row.month}</td><td>${esc(branchText(row.hour,t))}</td><td>${esc(branchText(row.wenchang,t))}</td>
    </tr>`).join('')
  return `<div class="insight">
      ${wheel(t,known,outcome)}
      <div class="reading">
      <div class="scores"><span>${esc(t.beforeCount)} <b id="before-count">${known.count}</b></span>
      <span class="arrow" aria-hidden="true">→</span><span>${esc(t.afterCount)} <b id="after-count">${outcome.count}</b></span></div>
      <p id="decision" class="${outcome.count?'ok':'warn'}">${esc(note)}</p>
      </div>
    </div>
    ${table?`<table><thead><tr><th scope="col">ID</th><th scope="col">${esc(t.month)}</th><th scope="col">${esc(t.hour)}</th><th scope="col">${esc(t.wenchang)}</th></tr></thead>
      <tbody>${table}</tbody></table>`:''}
    ${recheck(t,known,outcome)}
    ${outcome.count===2?`<div class="followup"><span>${esc(t.tryWen)}</span> ${outcome.matches.map(m=>`<button type="button" data-mark="${m.wenchang}">${esc(branchText(m.wenchang,t))}</button>`).join('')}</div>`:''}`
}

export function casePick(t,pairs) {
  const names=pairs.map(({pair})=>item(pair,pair,pair==='FPX-025')).join('')
  return `<div class="case-nav"><button type="button" id="back" aria-label="${esc(t.previous)}">←</button>
    <select id="pair" aria-label="${esc(t.cases)}">${names}</select>
    <button type="button" id="forward" aria-label="${esc(t.following)}">→</button>
  </div>`
}
export function cards(t,a,b,focus=''){
  const reason=a.hour!==b.hour?t.otherHour:a.month!==b.month?t.otherMonth:t.unchanged
  const info=(key,val)=>`<div><dt>${esc(key)}</dt><dd>${esc(val)}</dd></div>`
  const one=r=>{
    const title=r.solar?t.solar:t.civil
    const label=t.life+' · '+t.body
    // Recompute both cells, even if a caller has supplied a different reference.
    const probe=hourPillar=>callTool(second,{clues:{life:r.life,body:r.body},hourPillar,basis:'shared'}).matches[0]?.id??'∅'
    const same=probe(r.hourPillar), changed=probe(r.crossPillar)
    return `<article class="trial${focus===r.side?' emphasized':''}" id="${r.id}">
      <div class="stamp"><b>${r.side}</b> ${esc(title)} <a class="mono" href="#${r.id}">${r.id}</a></div>
      <p class="time">${r.baziClock.replace('T',' ')}</p>
      <dl>${info('BaZi',r.pillars)}${info(t.boundary,r.dayBoundary)}
      ${info(t.ziweiname,r.ziweiClock.replace('T',' '))}${info(t.placementDate,r.ziweiDate)}
      ${info(label,r.life+' · '+r.body)}${info(t.month+' · '+t.hour,r.month+' · '+r.hour)}
      ${info(t.own,r.hourPillar)}${info(t.sameSide,same)}
      ${info(t.cross,r.crossPillar)}${info(t.oppositeSide,changed)}</dl>
      ${r.deltaSeconds?`<p class="note">${esc(t.oneSecond)}</p>`:''}
      <div class="trial-actions">
        <button type="button" data-id="${r.id}" data-kind="own">${esc(t.checkOwn)}</button>
        <button type="button" data-id="${r.id}" data-kind="cross">${esc(t.checkCross)}</button>
      </div></article>`
  }
  return `<p class="compare-note">${esc(reason)}</p><div class="two">${one(a)}${one(b)}</div>`
}
