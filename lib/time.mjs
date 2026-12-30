export class CivilTimeError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'CivilTimeError'
    this.code = code
  }
}

const formatters = new Map()
const pattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/

function wallTime(local) {
  const match = typeof local === 'string' && local.length <= 19 && pattern.exec(local)
  if (!match) throw new CivilTimeError('LOCAL_FORMAT', 'Use YYYY-MM-DDTHH:mm or YYYY-MM-DDTHH:mm:ss.')
  const [, year, month, day, hour, minute, second = '00'] = match
  const ms = Date.UTC(+year, +month - 1, +day, +hour, +minute, +second)
  // Reject JS Date rollover (e.g. February 30 or 24:00) and unsupported years.
  if (+year < 1800 || +year > 2199 || new Date(ms).toISOString().slice(0, local.length) !== local) {
    throw new CivilTimeError('LOCAL_RANGE', 'Invalid Gregorian date or clock time. Supported years: 1800 through 2199.')
  }
  return ms
}

function formatter(zone) {
  if (typeof zone !== 'string' || zone.length > 96 ||
      !/^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/.test(zone)) {
    throw new CivilTimeError('TIME_ZONE', 'Use UTC or a named IANA time zone such as Asia/Shanghai.')
  }
  if (formatters.has(zone)) return formatters.get(zone)
  let value
  try {
    value = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, calendar: 'gregory', numberingSystem: 'latn', hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
  } catch (err) {
    if (!(err instanceof RangeError)) throw err
    throw new CivilTimeError('TIME_ZONE', 'This runtime does not recognize the supplied time zone.')
  }
  // Retain zone rules only. Never cache a timestamp or an input record.
  if (formatters.size >= 32) formatters.delete(formatters.keys().next().value)
  formatters.set(zone, value)
  return value
}

function project(fmt, ms) {
  const fields = Object.create(null)
  for (const {type, value} of fmt.formatToParts(ms)) {
    if (type !== 'literal') fields[type] = Number(value)
  }
  const {year, month, day, hour, minute, second} = fields
  const wall = Date.UTC(year, month - 1, day, hour, minute, second)
  if (!Number.isFinite(wall) || hour === 24) {
    throw new CivilTimeError('RUNTIME', 'Intl did not return the required Gregorian fields in the h23 clock.')
  }
  return wall
}

function offsetLabel(value) {
  const seconds = Math.abs(value)
  const fields = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60]
  if (seconds % 60) fields.push(seconds % 60)
  return (value < 0 ? '-' : '+') + fields.map(n => String(n).padStart(2, '0')).join(':')
}

/**
 * @param {{local:string, timeZone:string}} input Civil time at the place of birth.
 * @returns {{local:string, timeZone:string, status:'unique'|'fold'|'gap',
 *   candidates:Array<{utc:string,offset:string,offsetSeconds:number}>, tzdb:string|null}}
 */
export function resolveCivilTime(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      !Object.hasOwn(input, 'local') || !Object.hasOwn(input, 'timeZone') ||
      Reflect.ownKeys(input).length !== 2) {
    throw new CivilTimeError('INPUT', 'Expected only local and timeZone.')
  }
  const {local, timeZone} = input
  const wall = wallTime(local)
  const fmt = formatter(timeZone)
  const offsets = new Set()
  // Sample the zone, not a preset list of whole-hour offsets. The procedure
  // preserves historical second offsets and does not assume a one-hour shift.
  const halfHour = 30 * 60 * 1000
  for (let i = -72; i <= 72; i++) {
    const probe = wall + i * halfHour
    offsets.add(project(fmt, probe) - probe)
  }
  const candidates = []
  for (const delta of offsets) {
    const instant = wall - delta
    if (project(fmt, instant) !== wall) continue
    const offsetSeconds = delta / 1000
    candidates.push({
      utc: new Date(instant).toISOString().replace('.000Z', 'Z'),
      offset: offsetLabel(offsetSeconds),
      offsetSeconds
    })
  }
  candidates.sort((a, b) => b.offsetSeconds - a.offsetSeconds)
  const status = candidates.length === 0 ? 'gap' : candidates.length === 1 ? 'unique' : 'fold'
  return {local, timeZone, status, candidates, tzdb: globalThis.process?.versions?.tz ?? null}
}
