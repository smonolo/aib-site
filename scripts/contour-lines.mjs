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

function segmentsAt(sample, level, { left, top, right, bottom }, cell) {
  const segments = []
  for (let y = top - cell; y <= bottom; y += cell) {
    for (let x = left - cell; x <= right; x += cell) {
      const corners = [
        [x, y],
        [x + cell, y],
        [x + cell, y + cell],
        [x, y + cell],
      ]
      const values = corners.map(([cx, cy]) => sample(cx, cy))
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

export function smoothPath(line) {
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

export function contourLines(sample, level, area, cell) {
  return chain(segmentsAt(sample, level, area, cell)).filter(
    line => line.length > 6
  )
}
