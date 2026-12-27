// A static graph with gate numbers as ports. Only complete edges connect centers.
const centers = [
  { id: 'head', label: '头顶', ports: [61, 63, 64] },
  { id: 'ajna', label: '阿基那', ports: [4, 11, 17, 24, 43, 47] },
  { id: 'throat', label: '喉咙', ports: [8, 12, 16, 20, 23, 31, 33, 35, 45, 56, 62] },
  { id: 'g', label: '自我', ports: [1, 2, 7, 10, 13, 15, 25, 46] },
  { id: 'ego', label: '意志', ports: [21, 26, 40, 51], motor: true },
  { id: 'spleen', label: '脾脏', ports: [18, 28, 32, 44, 48, 50, 57] },
  { id: 'solarPlexus', label: '情绪', ports: [6, 22, 30, 36, 37, 49, 55], motor: true },
  { id: 'sacral', label: '骶骨', ports: [3, 5, 9, 14, 27, 29, 34, 42, 59], motor: true },
  { id: 'root', label: '根部', ports: [19, 38, 39, 41, 52, 53, 54, 58, 60], motor: true }
]
const owner = new Map(centers.flatMap(c => c.ports.map(n => [n, c.id])))
const edges = [
  [1, 8], [2, 14], [3, 60], [4, 63], [5, 15], [6, 59], [7, 31], [9, 52],
  [10, 20], [10, 34], [10, 57], [11, 56], [12, 22], [13, 33], [16, 48],
  [17, 62], [18, 58], [19, 49], [20, 34], [20, 57], [21, 45], [23, 43],
  [24, 61], [25, 51], [26, 44], [27, 50], [28, 38], [29, 46], [30, 41],
  [32, 54], [34, 57], [35, 36], [37, 40], [39, 55], [42, 53], [47, 64]
]

function readGates(values, field) {
  if (!Array.isArray(values)) throw new TypeError(field + ' 必须是数组，可传空数组 []')
  const out = new Set()
  for (const [i, n] of values.entries()) {
    if (!Number.isInteger(n)) throw new TypeError(field + '[' + i + '] 必须是整数闸门号')
    if (n < 1 || n > 64) throw new RangeError(field + '[' + i + '] 超出 1 到 64 的范围')
    out.add(n)
  }
  return out
}

// The first visit to each center gives a shortest path. In a tie the smaller
// channel pair wins because edges are traversed in ascending numeric order.
function walk(graph, start) {
  const seen = new Map([[start, null]])
  const queue = [start]
  for (const id of queue) {
    for (const edge of graph.get(id)) {
      if (seen.has(edge.to)) continue
      seen.set(edge.to, { next: id, channel: edge.channel })
      queue.push(edge.to)
    }
  }
  return seen
}

function describeType(sacral, connected, defined) {
  if (!defined) return ['reflector', '反映者', '没有完整通道。']
  if (sacral && connected) return ['manifesting-generator', '显示生产者', '骶骨已定义，至少一个动力中心能到达喉咙。']
  if (sacral) return ['generator', '生产者', '骶骨已定义，动力中心均未连到喉咙。']
  if (connected) return ['manifestor', '显示者', '骶骨未定义，有动力中心能到达喉咙。']
  return ['projector', '投射者', '已有完整通道，骶骨未定义，动力中心均未连到喉咙。']
}

/** Classify a pair of activation lists. No clock, ephemeris or network access. */
export function analyzeGates(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('请提供含 personality 与 design 的对象')
  }
  const p = readGates(input.personality, 'personality')
  const d = readGates(input.design, 'design')
  const active = new Set([...p, ...d])
  const gates = Array.from({ length: 64 }, (_, i) => {
    const gate = i + 1
    const source = p.has(gate) ? (d.has(gate) ? 'both' : 'personality') : (d.has(gate) ? 'design' : 'none')
    return { gate, center: owner.get(gate), source }
  })

  const graph = new Map(centers.map(c => [c.id, []]))
  const completeChannels = []
  const channels = edges.map(pair => {
    const id = pair.join('-')
    const missing = pair.filter(n => !active.has(n))
    const ends = pair.map(n => owner.get(n))
    const state = ['complete', 'hanging', 'inactive'][missing.length]
    if (state === 'complete') {
      const [a, b] = ends
      graph.get(a).push({ to: b, channel: id })
      graph.get(b).push({ to: a, channel: id })
      completeChannels.push(id)
    }
    return { id, gates: [...pair], centers: ends, state, missing }
  })

  const groups = []
  const membership = new Map()
  for (const { id } of centers) {
    if (membership.has(id) || graph.get(id).length === 0) continue
    const group = [...walk(graph, id).keys()]
    groups.push(group)
    for (const member of group) membership.set(member, groups.length)
  }
  const centerStates = centers.map(({ id, label, ports, motor = false }) => {
    const activeGates = ports.filter(n => active.has(n))
    return {
      id, label, motor, activeGates,
      defined: membership.has(id),
      fullyOpen: activeGates.length === 0,
      group: membership.get(id) ?? null
    }
  })

  const towardThroat = walk(graph, 'throat')
  const motorPaths = []
  for (const { id, motor } of centers) {
    if (!motor || !towardThroat.has(id)) continue
    const path = { motor: id, centers: [id], channels: [] }
    let current = id
    while (current !== 'throat') {
      const { next, channel } = towardThroat.get(current)
      path.channels.push(channel)
      path.centers.push(next)
      current = next
    }
    motorPaths.push(path)
  }

  const [typeCode, type, reason] = describeType(membership.has('sacral'), motorPaths.length > 0, groups.length > 0)
  const definition = ['无定义', '一分人', '二分人', '三分人', '四分人'][groups.length]
  const summary = {
    activeGates: active.size,
    complete: completeChannels.length,
    hanging: channels.filter(c => c.state === 'hanging').length,
    inactive: channels.filter(c => c.state === 'inactive').length,
    definedCenters: membership.size
  }
  return {
    type, typeCode, reason, definition, summary,
    groups, motorPaths, completeChannels, gates, channels, centers: centerStates
  }
}
