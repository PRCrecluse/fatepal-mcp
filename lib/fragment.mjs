/**
 * Infer compatible effective months and hour branches from one natal layer.
 * No date, time-zone, gender, calendar conversion or network code belongs here.
 */
import { names } from './palaces.mjs'

export const model = 'fatepal/ziwei-fragment/1'
export const branches = Object.freeze([...'子丑寅卯辰巳午未申酉戌亥'])
export const palaces = Object.freeze(
  'life siblings spouse children wealth health travel friends career home fortune parents'.split(' ')
)
export const markers = Object.freeze('body zuofu youbi wenchang wenqu dikong dijie'.split(' '))
export const labels = Object.freeze(Object.fromEntries([
  ['month', '安星月'], ['hour', '時支'],
  ...palaces.map((key, i) => [key, names[i]]),
  ...markers.map((key, i) => [key, '身宮 左輔 右弼 文昌 文曲 地空 地劫'.split(' ')[i]]),
]))
export const relatives = Object.freeze(markers.map(key => key + 'In'))
export const fields = Object.freeze([...Object.keys(labels), ...relatives])
const months = Object.freeze(Array.from({length:12}, (_, i) => i + 1))
const mod = n => (n % 12 + 12) % 12
const branch = i => branches[mod(i)]
export function values(key) {
  if (!fields.includes(key)) throw new RangeError('Unknown field. See fields in fragment.mjs.')
  return key === 'month' ? months : relatives.includes(key) ? palaces : branches
}

function calculate(m, h) {
  // Walk from 寅, counting the first month there. The two walks start on the same square.
  const start = 2 + (m - 1)
  const life = start - h
  const record = {id:'ZW-' + String(m).padStart(2,'0') + '-' + String(h).padStart(2,'0'),
    month:m, hour:branches[h]}
  palaces.forEach((key,i) => { record[key] = branch(life - i) })
  const positions = [start + h, 4 + (m - 1), 10 - (m - 1), 10 - h, 4 + h, 11 - h, 11 + h]
  markers.forEach((key,i) => { record[key] = branch(positions[i]) })
  relatives.forEach((key,i) => { record[key] = palaces[mod(life - positions[i])] })
  return Object.freeze(record)
}
export const rows = Object.freeze(months.flatMap(m => branches.map((_, h) => calculate(m, h))))

export function place(month, hour) {
  if (!months.includes(month) || !branches.includes(hour))
    throw new RangeError('Use month 1..12 (number) and one branch 子..亥.')
  return rows[(month - 1) * 12 + branches.indexOf(hour)]
}

function normalize(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(input)))
    throw new TypeError('Expected a plain object of observations.')
  const clues = {}
  for (const key of Reflect.ownKeys(input)) {
    const allowed = values(key)
    const desc = Object.getOwnPropertyDescriptor(input, key)
    if (!desc.enumerable || !allowed.includes(desc.value))
      throw new RangeError('Invalid observation for ' + key + '. See values(field).')
  }
  for (const key of fields) if (Object.hasOwn(input, key)) clues[key] = input[key]
  return clues
}

function incompatible(keys, clues) {
  // First return one inclusion-minimal conflict, retaining earlier observations on ties.
  let conflict = keys.slice()
  for (const key of [...keys].reverse()) {
    const trial = conflict.filter(x => x !== key)
    if (!rows.some(row => trial.every(k => row[k] === clues[k]))) conflict = trial
  }
  // Every valid correction is witnessed by at least one of these 144 rows.
  // Group equally small ways to repair it, without choosing which observation is wrong.
  let distance = Infinity
  const groups = new Map()
  for (const row of rows) {
    const change = keys.filter(k => row[k] !== clues[k])
    if (change.length > distance) continue
    if (change.length < distance) {
      groups.clear()
      distance = change.length
    }
    const signature = change.join(',')
    if (!groups.has(signature)) groups.set(signature, {change, alternatives:[]})
    const set = Object.fromEntries(change.map(k => [k,row[k]]))
    groups.get(signature).alternatives.push({id:row.id, set})
  }
  return {conflict, distance, repairs:[...groups.values()]}
}

// Prefer visible chart positions to either unknown input when two questions split equally well.
const order = ['life','body','wenchang','zuofu','wenqu','youbi','dikong','dijie',
  ...palaces.slice(1), ...relatives, 'month','hour']
export function solve(input = {}) {
  const clues = normalize(input)
  const keys = Object.keys(clues)
  const matches = rows.filter(row => keys.every(k => row[k] === clues[k]))
  const fixed = {}
  const checks = []
  // One pass over the signatures gives the count after dropping each clue.
  const without = Object.fromEntries(keys.map(k => [k,matches.length]))
  outer: for (const row of rows) {
    let mismatch
    for (const k of keys) if (row[k] !== clues[k]) {
      if (mismatch) continue outer
      mismatch = k
    }
    if (mismatch) without[mismatch]++
  }
  const report = {model, clues, count:matches.length, matches, fixed, checks, without,
    conflict:[], distance:0, repairs:[]}
  if (!matches.length) return {...report, ...incompatible(keys,clues)}
  for (const field of order) {
    if (Object.hasOwn(clues, field)) continue
    const counts = new Map()
    for (const row of matches) counts.set(row[field], (counts.get(row[field]) || 0) + 1)
    if (counts.size === 1) {
      fixed[field] = matches[0][field]
    } else {
      const options = values(field).filter(v => counts.has(v)).map(value => ({value,count:counts.get(value)}))
      checks.push({field,worst:Math.max(...counts.values()),options})
    }
  }
  checks.sort((a,b) => a.worst - b.worst || b.options.length - a.options.length)
  return report
}
