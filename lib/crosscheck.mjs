// FatePal v1.2.0. Compare the marks on ONE natal chart, without estimating a date.
import {solve, fields, branches, palaces, labels} from './fragment.mjs'
import {hourBranch} from './columns.mjs'

const list = (items, maxItems) => ({type:'array',items,maxItems})
const object = properties => ({type:'object',properties,required:Object.keys(properties),additionalProperties:false})
const named = values => ({type:'string',enum:[...values]})
const count = {type:'integer',minimum:0,maximum:144}
const text = {type:'string'}
const branch = {type:'string',pattern:'^[子丑寅卯辰巳午未申酉戌亥]$',minLength:1,maxLength:1}
const month = {type:'integer',minimum:1,maximum:12}
const choice = named(fields)
const clueType = k => k==='month' ? month : k.endsWith('In') ? named(palaces) : branch
const base = k => k.endsWith('In') ? k.slice(0,-2) : k
const fieldsMap = Object.fromEntries(fields.map(k=>[k,{...clueType(k),
  description:k.endsWith('In') ? labels[base(k)]+'所在宮名 / containing palace key' : labels[k]}]))
const partial = {type:'object',properties:fieldsMap,additionalProperties:false}
const cluesSchema = {...partial,minProperties:1,maxProperties:fields.length,
  description:'Visible marks on one natal layer. Month is the effective placement month. Ignore unknowns.'}
const choices = ['en','zh-CN','zh-TW']
const language = {...named(choices),description:'Summary language. Default en.'}
const bases = ['shared','separate','unknown']
const basisSchema = {...named(bases),description:'Use shared only after confirming the same clock and hour boundaries. Otherwise keep both interpretations separate.'}
const pillar = {type:'string',pattern:'^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$',minLength:2,maxLength:2,
  description:'A valid written hour pillar, e.g. 癸丑. Only the branch constrains placements.'}
const row = object({id:{type:'string',pattern:'^ZW-(0[1-9]|1[0-2])-(0[0-9]|1[01])$'},month,hour:branch,life:branch,body:branch,wealth:branch,wenchang:branch})
const next = object({field:choice,worst:count,options:list(object({value:{anyOf:[text,month]},count}),12)})
const marks = {type:'object', propertyNames:choice, additionalProperties:{anyOf:[branch,month,named(palaces)]}}
const diagnostic = object({change:list(choice,28),ways:count,example:object({id:row.properties.id,set:marks})})
const common = {model:text,clues:{...marks,minProperties:1},count,matches:list(row,24),summary:text,limit:text}
const without = {type:'object',propertyNames:choice,additionalProperties:count}
export const placementTool = {
  name:'check_ziwei_placements',
  title:'Zi Wei Dou Shu · Check a partial natal chart',
  description:'Find every placement month and hour branch compatible with Life, Body and other visible marks. Suggest one useful next clue or show conflicts. 紫微斗数命宫、身宫与文昌反查。No birth record required.',
  inputSchema:{...object({clues:cluesSchema,readable:{...list(choice,28),uniqueItems:true,
    description:'Optional fields the reader can still check. An empty list suppresses suggestions.'},language}),required:['clues']},
  outputSchema:object({...common,status:named(['conflict','unique','multiple']),fixed:marks,
    without,checkNext:list(next,1),conflict:list(choice,28),distance:count,repairGroups:count,examples:list(diagnostic,3)})
}
export const compareTool = {
  name:'compare_bazi_ziwei_hour',
  title:'BaZi and Zi Wei · Compare the hour branch',
  description:'Compare a BaZi hour pillar with a partial Zi Wei chart. Keep all candidates unless the caller confirms shared hour boundaries. 八字时柱与紫微斗数时支交叉核对。No dates, identity or forecast.',
  inputSchema:{...object({clues:cluesSchema,hourPillar:pillar,basis:basisSchema,language}),
    required:['clues','hourPillar','basis']},
  outputSchema:object({...common,status:named(['inconsistent-ziwei','keep-separate','incompatible-hour','compatible-hour']),
    hourPillar:pillar,branch,basis:basisSchema,applied:{type:'boolean'},ziweiCount:count,
    ziweiHours:list(branch,12),sameBranchCount:count,sameBranchIDs:list(row.properties.id,24)})
}

const limit = [
  'One natal placement convention. A compatible row cannot identify a birth date, minute or outcome.',
  '只按一套本命盘安星规则核对。相符的组合无法确定出生日期、分钟或个人结果。',
  '僅依一套本命盤安星規則核對。符合的組合無法確定出生日期、分鐘或個人結果。'
]
function calculate(clues, language) {
  const ix = choices.indexOf(language)
  if (ix < 0) throw Error('Use en, zh-CN or zh-TW.')
  if (!clues || typeof clues!=='object' || Array.isArray(clues) || Object.keys(clues).length===0)
    throw Error('Enter at least one visible mark. Omit unknown fields.')
  return {report:solve(clues), ix}
}
const compact = ({id,month,hour,life,body,wealth,wenchang}) => ({id,month,hour,life,body,wealth,wenchang})
const names = {
  siblings:['Siblings','兄弟宫','兄弟宮'], spouse:['Spouse','夫妻宫','夫妻宮'],
  children:['Children','子女宫','子女宮'], wealth:['Wealth','财帛宫','財帛宮'],
  health:['Health','疾厄宫','疾厄宮'], travel:['Travel','迁移宫','遷移宮'],
  friends:['Friends','交友宫','交友宮'], career:['Career','官禄宫','官祿宮'],
  home:['Property','田宅宫','田宅宮'], fortune:['Fortune','福德宫','福德宮'], parents:['Parents','父母宫','父母宮'],
  wenchang:['Wen Chang','文昌','文昌'], life:['Life','命宫','命宮'], body:['Body','身宫','身宮'],
  zuofu:['Zuo Fu','左辅','左輔'], youbi:['You Bi','右弼','右弼'],
  wenqu:['Wen Qu','文曲','文曲'], dikong:['Di Kong','地空','地空'], dijie:['Di Jie','地劫','地劫'],
  hour:['hour branch','时支','時支'], month:['placement month','安星月','安星月份']
}
function fieldLabel(key,ix) {
  const k = base(key)
  const title = names[k][ix]
  return key===k ? title : [title+'’s palace',title+'所在的宫',title+'所在的宮位'][ix]
}
function explain(report, checkNext, ix) {
  const n = report.count
  if (!n) {
    const conflict = report.conflict.map(k=>fieldLabel(k,ix)).join(ix===0?', ':'、')
    return ['These marks conflict — '+conflict+'. Recheck the original layer before changing anything.',
      conflict+'无法同时成立。先核对原盘层次，最少改动方案只供排查。',
      conflict+'無法同時成立。請先確認是否取自同一層命盤，修正範例只供核對。'][ix]
  }
  if (n===1) {
    const r=report.matches[0]
    return ['One placement fits. Month '+r.month+', hour branch '+r.hour+'.',
      '只有一种组合相符。安星月为 '+r.month+' 月，时支为'+r.hour+'。',
      '只有一種組合符合。安星月份為 '+r.month+' 月，時支為'+r.hour+'。'][ix]
  }
  let result=[n+' placements fit.',n+' 种组合相符。',n+' 種組合符合。'][ix]
  if (checkNext.length) {
    const next=checkNext[0], label=fieldLabel(next.field,ix)
    const values=next.options.map(q=>q.value).join(ix===0?' / ':'、')
    result+=[' Check '+label+' next ('+values+').','下一步核对'+label+'（'+values+'）。','接著核對'+label+'（'+values+'）。'][ix]
  } else {
    result+=[' The available marks cannot narrow this further.','现有线索无法继续区分。','目前的線索無法進一步區分。'][ix]
  }
  return result
}

export function checkPlacements({clues, readable=fields, language='en'}) {
  if (!Array.isArray(readable) || readable.length>fields.length || new Set(readable).size!==readable.length ||
      !readable.every(k=>fields.includes(k))) throw Error('Expected distinct known field keys in readable.')
  const {report,ix}=calculate(clues,language)
  const {model,count,fixed,without,conflict,distance,repairs}=report
  const checkNext=report.checks.filter(q=>readable.includes(q.field)).slice(0,1)
  return {model,clues:report.clues,status:!count?'conflict':count===1?'unique':'multiple',
    count,matches:report.matches.map(compact),fixed,without,checkNext,conflict,distance,
    repairGroups:repairs.length, examples:repairs.slice(0,3).map(({change,alternatives})=>({
      change,ways:alternatives.length,example:alternatives[0]})),
    summary:explain(report,checkNext,ix),limit:limit[ix]}
}

export function compareHour({clues, hourPillar, basis, language='en'}) {
  if (!bases.includes(basis)) throw Error('Set basis to shared, separate or unknown.')
  const target = hourBranch(hourPillar)
  const {report,ix}=calculate(clues,language)
  const hits=report.matches.filter(r=>r.hour===target)
  const applied=basis==='shared' && report.count>0
  const kept=applied ? hits : report.matches
  const status=!report.count?'inconsistent-ziwei':!applied?'keep-separate':
    !hits.length?'incompatible-hour':'compatible-hour'
  const available=branches.filter(x=>report.matches.some(r=>r.hour===x))
  const messages={
    'inconsistent-ziwei': [
      'The Zi Wei marks already conflict. Check those first.',
      '紫微线索本身就有冲突。请先核对原盘。','紫微線索本身就有衝突，請先核對原盤。'],
    'keep-separate': [
      'The same hour convention is unconfirmed. Keep all '+report.count+' placements, even if some share the branch '+target+'.',
      '未确认两盘采用相同的计时口径，保留全部 '+report.count+' 种组合。不要直接用'+target+'时筛选。',
      '尚未確認兩張命盤採用相同的計時方式，保留全部 '+report.count+' 種組合。請勿直接用'+target+'時篩選。'],
    'incompatible-hour': [
      'Under a shared clock, none fit '+target+'. Check civil versus solar time and the original marks.',
      '在同一计时口径下，没有组合符合'+target+'时。请核对钟表时间、真太阳时与原始标记。',
      '若採用相同的計時方式，沒有組合符合'+target+'時。請核對鐘錶時間、真太陽時與原始標記。'],
    'compatible-hour': [
      'With shared hour boundaries, '+hits.length+' of '+report.count+' fit '+target+'.',
      '两盘时支划分相同，'+report.count+' 种组合中有 '+hits.length+' 种符合'+target+'时。',
      '兩張命盤的時支劃分相同，'+report.count+' 種組合中有 '+hits.length+' 種符合'+target+'時。']
  }
  const scope = [' Only the written cycle pair and branch were checked. The hour stem still depends on the day.',
    '只核对干支配对和时支，时干是否符合当日仍需另查。','只核對干支配對與時支，時干是否符合當日仍須另查。'][ix]
  return {model:report.model,clues:report.clues,status,hourPillar,branch:target,basis,applied,
    ziweiCount:report.count,ziweiHours:available,sameBranchCount:hits.length,sameBranchIDs:hits.map(r=>r.id),
    count:kept.length,matches:kept.map(compact),summary:messages[status][ix],limit:limit[ix]+scope}
}
