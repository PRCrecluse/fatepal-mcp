import {createSession} from '../tools.mjs'
import {first,second,presets,selection,results,cards} from './view.mjs'

const el=id=>document.getElementById(id)
const {t,records,examples,handshake}=JSON.parse(el('settings').textContent)
const index=new Map(records.map(q=>[q.id,q]))
const fields=['life','body','wenchang','hourPillar']
const activeRadio=()=>document.querySelector('[name=basis]:checked')
const args=el('arguments')
const tool=el('tool')
const actionButtons=['save','copy','result-file']
const display=x=>JSON.stringify(x,null,2)
let sel, last=null
function markStale(){
  last=null
  el('result').textContent='—'
  el('copied').textContent=''
  el('request').textContent='—'
  el('problem').textContent=''
  for(const id of actionButtons)el(id).disabled=true
}
function execute(){
  markStale()
  try {
    const params={name:tool.value,arguments:JSON.parse(args.value)}
    const request={jsonrpc:'2.0',id:3,method:'tools/call',params}
    const lines=[...handshake,request].map(x=>JSON.stringify(x))
    const replies=[]
    const receive=createSession(data=>replies.push(data))
    lines.forEach(receive)
    const {result,error}=replies.at(-1)
    if(error||result.isError) {
      el('result').textContent=display(error??result.content)
      el('problem').textContent=t.invalid
      return
    }
    last={lines,request,output:result.structuredContent}
    el('request').textContent=display(request)
    el('result').textContent=display(last.output)
    for(const id of actionButtons)el(id).disabled=false
  }catch{
    el('problem').textContent=t.invalid
  }
}
function loadArguments(){
  const name=tool.value
  const data=name===first?sel.single:name===second?sel.both:examples[name]
  args.value=display(data)
  execute()
}
function update(){
  const values=fields.map(id=>el(id).value).concat(activeRadio().value)
  sel=selection(t,values)
  el('rule').disabled=!sel.both
  el('answer').innerHTML=results(t,sel)
  el('quick').textContent=t.result+' '+sel.outcome.count+' ↓'
  tool.querySelector('[value="'+second+'"]').disabled=!sel.both
  tool.value=sel.both?second:first
  loadArguments()
}
function choose(values,preset,label=''){
  for(const [i,id] of fields.entries()) el(id).value=values[i]
  document.querySelector('[name=basis][value="'+values[4]+'"]').checked=true
  el('preset').value=String(preset)
  el('record').textContent=label
  update()
}
function custom(){
  el('preset').value='custom'
  el('record').textContent=''
  update()
}
el('preset').addEventListener('change',e=>choose(presets[Number(e.target.value)],e.target.value))
for(const id of fields.concat('rule'))el(id).addEventListener('change',custom)
el('answer').addEventListener('click',e=>{
  const mark=e.target.closest('[data-mark]')?.dataset.mark
  const repair=e.target.closest('[data-repair]')?.dataset.repair
  if(mark)el('wenchang').value=mark
  else if(repair!==undefined) {
    const set=sel.known.examples[Number(repair)].example.set
    for (const [id,value] of Object.entries(set)) el(id).value=value
  } else if(e.target.closest('[data-separate]')) {
    document.querySelector('[name=basis][value="separate"]').checked=true
  } else return
  custom()
  el('answer').focus({preventScroll:true})
})

function showPair(side=''){
  const id=el('pair').value
  el('cards').innerHTML=cards(t,index.get(id+'-A'),index.get(id+'-B'),side)
}
function fromHash(){
  const id=location.hash.slice(1)
  if(!index.has(id))return
  const row=index.get(id)
  el('pair').value=row.pair
  showPair(row.side)
  el('study').scrollIntoView({block:'start'})
}
window.addEventListener('hashchange',fromHash)
el('pair').addEventListener('change',()=>showPair())
for(const [id,step] of [['back',-1],['forward',1]]) {
  el(id).addEventListener('click',()=>{
    const select=el('pair')
    select.selectedIndex=(select.selectedIndex+step+select.length)%select.length
    showPair()
  })
}
el('cards').addEventListener('click',e=>{
  const button=e.target.closest('[data-id]')
  if(!button)return
  const {id,kind}=button.dataset
  const r=index.get(id)
  const title=kind==='own'?t.own:t.cross
  const hour=kind==='own'?r.hourPillar:r.crossPillar
  choose([r.life,r.body,'',hour,'shared'],'custom',id+' · '+title)
  el('compare').focus({preventScroll:true})
  el('compare').scrollIntoView({block:'start'})
})
// A link to the currently selected public example only. Manual marks never enter the URL.
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#FPX-"]')
  if(a&&a.hash===location.hash){e.preventDefault();fromHash()}
})

function save(name,value,type) {
  const a=document.createElement('a')
  const link=URL.createObjectURL(new Blob([value],{type}))
  a.href=link
  a.download=name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(link),30000)
}
tool.addEventListener('change',loadArguments)
args.addEventListener('input',markStale)
el('run').addEventListener('click',execute)
el('restore').addEventListener('click',loadArguments)
el('save').addEventListener('click',()=>{
  if(last)save('fatepal-request.jsonl',last.lines.join('\n')+'\n','application/x-ndjson')
})
el('result-file').addEventListener('click',()=>{
  if(last)save(tool.value+'.json',display(last.output)+'\n','application/json')
})
el('copy').addEventListener('click',async()=>{
  if(!last)return
  const atClick=last
  try {
    await navigator.clipboard.writeText(JSON.stringify(atClick.request))
    if(atClick===last)el('copied').textContent=t.copied
  } catch {
    if(atClick!==last)return
    el('raw').open=true
    const range=new Range()
    range.selectNodeContents(el('request'))
    const selected=window.getSelection()
    selected.removeAllRanges()
    selected.addRange(range)
    el('copied').textContent=t.failedCopy
  }
})
el('language').addEventListener('change',e=>{location.href=e.target.value})
choose(presets[0],0)
fromHash()
document.documentElement.dataset.ready='true'
