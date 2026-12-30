// A check on the adopted BaZi clock. Civil-time resolution belongs upstream.
const stems = '甲乙丙丁戊己庚辛壬癸'
const branches = '子丑寅卯辰巳午未申酉戌亥'
const mod = (n, base) => (n % base + base) % base
const ganzhi = n => stems[mod(n, 10)] + branches[mod(n, 12)]
// Hong Kong Observatory, 2024 Almanac, March 1. See SOURCES.md.
const jiazi = Date.UTC(2024, 2, 1)
const pattern = /^(?:19|20)\d\d-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/
const boundaries = ['00:00','23:00']
const bases = ['next-at-23','printed-day']
export const clockSchema = {
  type: 'object',
  description: '已选定的排盘钟。先处理时区、回拨与太阳时，未知时辰不填整组参数。',
  required: ['baziClock','dayBoundary','hourBasis'],
  additionalProperties: false,
  properties: {
    baziClock: {type:'string', pattern:pattern.source, minLength:19, maxLength:19,
      description:'YYYY-MM-DDTHH:mm:ss，1900 至 2099。排盘所用的当地读数，无 Z 和时区后缀。'},
    dayBoundary: {type:'string', enum:boundaries, description:'日柱在 00:00 或 23:00 更换。'},
    hourBasis: {type:'string', enum:bases,
      description:'next-at-23 从 23:00 起用次日干推时柱。printed-day 跟随所选换日规则的日干。'}
  }
}
export function parseClock(clock) {
  if (!clock || typeof clock !== 'object' || Array.isArray(clock) ||
      Object.keys(clock).length !== 3 || !clockSchema.required.every(k => Object.hasOwn(clock,k))) {
    throw Error('clock 需要且只接受 baziClock、dayBoundary、hourBasis。')
  }
  const {baziClock, dayBoundary, hourBasis} = clock
  if (typeof baziClock !== 'string' || baziClock.length !== 19 || !pattern.test(baziClock))
    throw Error('请提供 1900–2099 的排盘钟，格式为 YYYY-MM-DDTHH:mm:ss。')
  if (!boundaries.includes(dayBoundary)) throw Error('dayBoundary 只能是 00:00 或 23:00。')
  if (!bases.includes(hourBasis)) throw Error('hourBasis 只能是 next-at-23 或 printed-day。')
  const [year,month,day,hour] = baziClock.split(/[-T:]/).map(Number)
  // Count local calendar dates without consulting the computer's time zone.
  const date = Date.UTC(year, month - 1, day)
  if (new Date(date).toISOString().slice(0,10) !== baziClock.slice(0,10))
    throw Error('公历日期不存在，请核对原始记录。')
  const serial = (date - jiazi) / 86400000
  const dayAdvance = Number(hour === 23 && dayBoundary === '23:00')
  // Both advances refer to the same nominal date. Never advance twice.
  const hourAdvance = hourBasis === 'next-at-23' ? Number(hour === 23) : dayAdvance
  const hourBranch = Math.floor((hour + 1) / 2) % 12
  const basis = serial + hourAdvance
  return {
    baziClock, dayBoundary, hourBasis, dayAdvance, hourAdvance,
    day: ganzhi(serial + dayAdvance), hourStemSource: stems[mod(basis,10)],
    hour: stems[mod(2 * basis + hourBranch,10)] + branches[hourBranch]
  }
}

function compare(rule, actual, expected, label) {
  const status = actual === expected ? 'pass' : 'fail'
  return {rule, status, expected, actual, reason:label + '应为' + expected + '，' +
    (status === 'pass' ? '与录入一致。' : '请核对日期、排盘钟与约定。')}
}

export function withClock(printed, clock) {
  const dayHour = printed.checks.find(check => check.rule === 'day_hour')
  if (!dayHour) throw Error('需要完整的四柱检查结果。')
  // Keep single-column and year/month tests. The printed-day-only test remains
  // available separately, so a different convention cannot silently replace it.
  const checks = printed.checks.filter(check => check !== dayHour)
  checks.push(compare('clock_day', printed.pillars[2], clock.day, '排盘钟的日柱'),
              compare('clock_hour', printed.pillars[3], clock.hour, '所选规则的时柱'))
  return {ok: checks.every(x => x.status === 'pass'), pillars: printed.pillars, checks,
    clock, printed: {ok: printed.ok, dayHour}}
}
