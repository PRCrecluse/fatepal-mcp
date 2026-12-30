// MIT, FatePal contributors. JS equivalent of lib/fatepal_bazi_check.py for the
// existing four-string MCP input. See scripts/compare-columns.py for parity checks.
const stems = '甲乙丙丁戊己庚辛壬癸'
const branches = '子丑寅卯辰巳午未申酉戌亥'
const names = ['年柱','月柱','日柱','时柱']
const fields = ['year','month','day','hour']
// Match Python str.strip(), including U+001C–U+001F and NEL, excluding BOM.
const trim = value => value.replace(/^[\p{White_Space}\u001c-\u001f]+|[\p{White_Space}\u001c-\u001f]+$/gu, '')
function single(pillar, index) {
  const name = names[index], rule = fields[index]
  const fail = reason => ({rule, status:'fail', reason})
  const chars = Array.from(pillar)
  if (chars.length !== 2) return fail(name+'应有两个字，实际为 '+chars.length+' 个。')
  const [stem, branch] = chars, errors = []
  const s = stems.indexOf(stem), b = branches.indexOf(branch)
  if (s < 0) errors.push('首字“'+stem+'”不在十天干中')
  if (b < 0) errors.push('次字“'+branch+'”不在十二地支中')
  if (errors.length) return fail(name+'的'+errors.join('，')+'。')
  if (s % 2 !== b % 2) return fail(name+pillar+'的干支序号奇偶不同，六十甲子中没有这一对。')
  return {rule, status:'pass', reason:name+pillar+'的干支序号奇偶一致，属于六十甲子。'}
}

function link(pillars, checks, start) {
  const monthly = start === 0
  const rule = monthly ? 'year_month' : 'day_hour'
  const title = monthly ? '年上起月' : '日上起时'
  const failed = [start,start+1].filter(i=>checks[i].status !== 'pass')
  if (failed.length) return {rule, status:'skip',
    reason:failed.map(i=>names[i]).join('、')+'未通过单柱检查，跳过'+title+'。'}
  const source = pillars[start][0], target = pillars[start+1]
  const anchor = monthly ? 2 : 0
  const first = (2 * stems.indexOf(source) + anchor) % 10
  const steps = (branches.indexOf(target[1]) - anchor + 12) % 12
  const expected = stems[(first + steps) % 10] + target[1]
  const passed = expected === target
  const unit = monthly ? '年' : '日', period = monthly ? '月' : '时'
  const reason = title+'按'+source+unit+'从'+stems[first]+branches[anchor]+period+'起，'+
    '向后数 '+steps+' 步到'+target[1]+period+'，应为'+expected+'，'+
    '录入'+target+'，'+(passed ? '相符' : '请核对原始记录')+'。'
  return {rule, status:passed?'pass':'fail', reason, expected}
}

export function hourBranch(pillar) {
  if (typeof pillar !== 'string' || pillar.length !== 2 || single(pillar,3).status !== 'pass')
    throw new RangeError('Expected one hour pillar in the sexagenary cycle, for example 癸丑.')
  return pillar[1]
}

export function checkColumns(input) {
  if (!Array.isArray(input) || input.length !== 4 ||
      input.some(v=>typeof v !== 'string'||v.length > 8)) throw new TypeError('请提供四个短字符串。')
  const pillars = input.map(trim)
  const checks = pillars.map(single)
  checks.push(link(pillars,checks,0), link(pillars,checks,2))
  return {ok:checks.every(c=>c.status==='pass'), pillars, checks}
}
