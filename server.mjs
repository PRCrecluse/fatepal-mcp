#!/usr/bin/env node
import {createInterface} from 'node:readline'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {resolveCivilTime} from './lib/time.mjs'
import {clockSchema, parseClock, withClock} from './clock.mjs'
import {analyzeGates} from './lib/graph.mjs'

const versions=['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
const tools=[]
const handlers=new Map()
function register(name,description,properties,run,optional={}){
  tools.push({name,description,annotations:{readOnlyHint:true,openWorldHint:false,idempotentHint:true},
    inputSchema:{type:'object',properties:{...properties,...optional},required:Object.keys(properties),additionalProperties:false}})
  handlers.set(name,run)
}
register('resolve_civil_time','列出钟表时间全部可复核的 UTC 候选。遇回拨不得自动挑选。仅收 IANA 时区和日期时间。',{
  local:{type:'string',description:'YYYY-MM-DDTHH:mm[:ss]，1800 至 2199 年',maxLength:19},
  timeZone:{type:'string',description:'例如 America/New_York',maxLength:96}
}, resolveCivilTime)
register('check_pillars','按所写日干核对四柱。可选 clock 用已校正排盘时间和明示规则独立核对日柱与时柱。年、月仅查干支及起月配合，不校验节气。',{
  pillars:{type:'array',items:{type:'string',maxLength:8},minItems:4,maxItems:4}
},({pillars,clock})=>{
  if(!Array.isArray(pillars)||pillars.length!==4||pillars.some(v=>typeof v!=='string'||v.length>8))throw Error('请提供四个短字符串。')
  const context=clock===undefined ? null : parseClock(clock)
  const runtime=process.platform==='win32'?'python':'python3'
  const cmd='import runpy,json,sys; m=runpy.run_path(sys.argv[1]); print(json.dumps(m["check_columns"](json.load(sys.stdin))))'
  const r=spawnSync(runtime,['-I','-B','-X','utf8','-c',cmd,fileURLToPath(new URL('./lib/fatepal_bazi_check.py',import.meta.url))],
    {input:JSON.stringify(pillars),encoding:'utf8',timeout:4000,maxBuffer:32768,windowsHide:true})
  if(r.status!==0)throw Error('四柱模块不可用，请检查 Python 3.9+ 和目录完整性。')
  const printed=JSON.parse(r.stdout)
  return context ? withClock(printed,context) : printed
},{clock:clockSchema})
const ports={type:'array',items:{type:'integer',minimum:1,maximum:64},maxItems:64}
register('trace_channels','按人格和设计激活列出完整通道、分组和动力路径。不计算出生星历。',{
  personality:ports,design:ports
},args=>{
  for(const a of Object.values(args))if(!Array.isArray(a)||a.length>64)throw Error('每组应为不超过 64 项的数组。')
  const {type,definition,summary,groups,motorPaths,completeChannels}=analyzeGates(args)
  return {type,definition,summary,groups,motorPaths,completeChannels}
})
const emit=obj=>process.stdout.write(JSON.stringify(obj)+'\n')
const problem=(id,code,message)=>emit({jsonrpc:'2.0',id,error:{code,message}})
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
let started=false
function handle(line){
  if(!line.trim())return
  if(Buffer.byteLength(line)>65536)return problem(null,-32600,'Request exceeds 64 KiB')
  let req
  try{req=JSON.parse(line)}catch{return problem(null,-32700,'Parse error')}
  if(!object(req)||req.jsonrpc!=='2.0'||typeof req.method!=='string')return problem(null,-32600,'Invalid Request')
  const {method,id,params={}}=req
  if(id===undefined)return
  if(typeof id!=='string'&&!Number.isSafeInteger(id))return problem(null,-32600,'Invalid id')
  const respond=result=>emit({jsonrpc:'2.0',id,result})
  if(!object(params))return problem(id,-32602,'Invalid params')
  if(method==='ping')return respond({})
  if(method==='initialize'){
    if(typeof params.protocolVersion!=='string')return problem(id,-32602,'protocolVersion required')
    started=true
    return respond({protocolVersion:versions.includes(params.protocolVersion)?params.protocolVersion:versions[0],
      serverInfo:{name:'fatepal-mcp',version:'1.1.0'},capabilities:{tools:{listChanged:false}}})
  }
  if(!started)return problem(id,-32002,'Initialize first')
  if(method==='tools/list')return respond({tools})
  if(method!=='tools/call')return problem(id,-32601,'Method not found')
  const {name,arguments:args}=params
  const tool=tools.find(t=>t.name===name)
  if(!tool||!object(args)||!Object.keys(args).every(k=>Object.hasOwn(tool.inputSchema.properties,k))||
     !tool.inputSchema.required.every(k=>Object.hasOwn(args,k)))return problem(id,-32602,'Unknown tool or invalid arguments')
  try{
    const data=handlers.get(name)(args)
    respond({structuredContent:data,content:[{type:'text',text:JSON.stringify(data)}]})
  }catch(e){respond({isError:true,content:[{type:'text',text:e.message}]})}
}
for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity}))handle(line)
