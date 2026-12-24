import { writeFileSync } from 'node:fs'

const WIDTH = 1200
const HEIGHT = 750
const CELL = 15
const LEVELS = Array.from({ length: 17 }, (_, index) => 0.1 + index * 0.075)
const OUTPUT = new URL('../public/brand/contours.svg', import.meta.url)

const HILLS = [
  { x: 860, y: 210, rx: 300, ry: 170, turn: -0.5, height: 1 },
  { x: 1090, y: 90, rx: 210, ry: 150, turn: 0.3, height: 0.55 },
  { x: 620, y: 330, rx: 190, ry: 130, turn: -0.7, height: 0.42 },
  { x: 260, y: 130, rx: 230, ry: 150, turn: 0.4, height: 0.78 },
  { x: 1010, y: 560, rx: 210, ry: 120, turn: -0.2, height: 0.5 },
  { x: 470, y: 700, rx: 200, ry: 110, turn: 0.2, height: 0.45 },
  { x: 60, y: 420, rx: 150, ry: 130, turn: 0, height: 0.4 },
]

function elevation(x, y) {
  const hills = HILLS.reduce((sum, hill) => {
    const dx = x - hill.x
    const dy = y - hill.y
    const u = (dx * Math.cos(hill.turn) + dy * Math.sin(hill.turn)) / hill.rx
    const v = (dy * Math.cos(hill.turn) - dx * Math.sin(hill.turn)) / hill.ry
    return sum + hill.height * Math.exp(-(u * u + v * v))
  }, 0)
  const gullies =
    0.035 * Math.sin(x / 47 + y / 90) * Math.cos(y / 53 - x / 130) +
    0.018 * Math.sin(x / 23 - y / 31)
  return hills + gullies * (0.4 + hills)
}

const EDGES_BY_CASE = {
  1: [[3, 0]],
  2: [[0, 1]],
  3: [[3, 1]],
  4: [[1, 2]],
  5: [
    [3, 2],
    [0, 1],
  ],
  6: [[0, 2]],
  7: [[3, 2]],
  8: [[2, 3]],
  9: [[2, 0]],
  10: [
    [0, 3],
    [2, 1],
  ],
  11: [[2, 1]],
  12: [[1, 3]],
  13: [[1, 0]],
  14: [[0, 3]],
}

function segmentsAt(level) {
  const segments = []
  for (let y = -CELL; y <= HEIGHT; y += CELL) {
    for (let x = -CELL; x <= WIDTH; x += CELL) {
      const corners = [
        [x, y],
        [x + CELL, y],
        [x + CELL, y + CELL],
        [x, y + CELL],
      ]
      const values = corners.map(([cx, cy]) => elevation(cx, cy))
      const index = values.reduce(
        (mask, value, bit) => (value > level ? mask | (1 << bit) : mask),
        0
      )
      const crossing = edge => {
        const next = (edge + 1) % 4
        const t = (level - values[edge]) / (values[next] - values[edge])
        return corners[edge].map((start, axis) =>
          (start + (corners[next][axis] - start) * t).toFixed(1)
        )
      }
      for (const [from, to] of EDGES_BY_CASE[index] ?? []) {
        segments.push([crossing(from).join(' '), crossing(to).join(' ')])
      }
    }
  }
  return segments
}

function chain(segments) {
  const byPoint = new Map()
  segments.forEach((segment, index) => {
    for (const point of segment) {
      byPoint.set(point, [...(byPoint.get(point) ?? []), index])
    }
  })
  const used = new Set()
  const extend = line => {
    for (;;) {
      const tail = line[line.length - 1]
      const next = byPoint.get(tail).find(index => !used.has(index))
      if (next === undefined) return line
      used.add(next)
      const [a, b] = segments[next]
      line.push(a === tail ? b : a)
    }
  }
  return segments.flatMap((segment, index) => {
    if (used.has(index)) return []
    used.add(index)
    const forward = extend([...segment])
    return [extend(forward.reverse())]
  })
}

function smoothPath(line) {
  const points = line.map(point => point.split(' ').map(Number))
  const middle = (a, b) =>
    `${((a[0] + b[0]) / 2).toFixed(0)} ${((a[1] + b[1]) / 2).toFixed(0)}`
  const closed = line[0] === line[line.length - 1]
  if (closed) points.push(points[1])
  const curves = points
    .slice(1, -1)
    .map(
      (point, index) =>
        `Q${point.map(value => value.toFixed(0)).join(' ')} ${middle(point, points[index + 2])}`
    )
  return `M${middle(points[0], points[1])}${curves.join('')}${closed ? 'Z' : ''}`
}

const paths = LEVELS.map((level, index) => {
  const d = chain(segmentsAt(level))
    .filter(line => line.length > 6)
    .map(smoothPath)
    .join('')
  return `<path stroke-width="${index % 4 === 0 ? 2 : 1}" d="${d}"/>`
})

writeFileSync(
  OUTPUT,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" fill="none" stroke="#000">${paths.join('')}</svg>\n`
)
