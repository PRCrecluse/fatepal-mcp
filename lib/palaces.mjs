/** Fixed relationships in one layer of a Zi Wei Dou Shu chart. */
export const names = Object.freeze(
  '命 兄弟 夫妻 子女 財帛 疾厄 遷移 僕役 官祿 田宅 福德 父母'.split(' ').map(s => s + '宮')
)
const aliases = new Map([
  ['财帛',4], ['迁移',6], ['仆役',7], ['交友',7], ['官禄',8], ['事業',8], ['事业',8],
  ...names.map((name,i) => [name.slice(0,-1),i])
])
export function directions(input) {
  const key = typeof input === 'string' ? input.trim().replace(/[宮宫]$/u,'') : ''
  const i = aliases.get(key)
  if (i === undefined) throw new RangeError('請指定十二宮之一，例如命宮、夫妻宮或交友宮。')
  const at = steps => names[(i + steps) % names.length]
  return {base: at(0), trines: [at(4), at(8)], opposite: at(6)}
}
