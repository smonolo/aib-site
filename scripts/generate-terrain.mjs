import { writeFileSync } from 'node:fs'
import { contourLines, smoothPath } from './contour-lines.mjs'

const WIDTH = 1200
const HEIGHT = 750
const CELL = 15
const LEVELS = Array.from({ length: 17 }, (_, index) => 0.1 + index * 0.075)
const OUTPUT = new URL('../public/brand/contours.svg', import.meta.url)
const RELIEF_OUTPUT = new URL('../public/brand/relief.svg', import.meta.url)
const PROFILE_OUTPUT = new URL('../lib/brand/profile.ts', import.meta.url)
const PROFILE_LINE_Y = 235
const PROFILE_HEIGHT = 100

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

const SHEET = { left: 0, top: 0, right: WIDTH, bottom: HEIGHT }

const paths = LEVELS.map((level, index) => {
  const d = contourLines(elevation, level, SHEET, CELL).map(smoothPath).join('')
  return `<path stroke-width="${index % 4 === 0 ? 2 : 1}" d="${d}"/>`
})

writeFileSync(
  OUTPUT,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" fill="none" stroke="#000">${paths.join('')}</svg>\n`
)

const samples = Array.from({ length: WIDTH / 10 + 1 }, (_, index) => ({
  x: index * 10,
  height: elevation(index * 10, PROFILE_LINE_Y),
}))
const heights = samples.map(sample => sample.height)
const lowest = Math.min(...heights)
const highest = Math.max(...heights)
const ridge = samples
  .map(({ x, height }) => {
    const y = PROFILE_HEIGHT * (1 - (height - lowest) / (highest - lowest))
    return `${x} ${y.toFixed(1)}`
  })
  .join('L')
const summit = samples[heights.indexOf(highest)].x / WIDTH

writeFileSync(
  PROFILE_OUTPUT,
  `export const PROFILE_VIEW_BOX = '0 0 ${WIDTH} ${PROFILE_HEIGHT}'

export const PROFILE_SUMMIT = ${summit.toFixed(4)}

export const PROFILE_RIDGE =
  'M${ridge}'

export const PROFILE_GROUND = \`\${PROFILE_RIDGE}V${PROFILE_HEIGHT}H0Z\`
`
)

const RELIEF_LEVELS = Array.from(
  { length: 38 },
  (_, index) => 0.1 + index * 0.0335
)
const RELIEF_AREA = { left: -450, top: -300, right: 1650, bottom: 1050 }
const RELIEF_SIZE = { width: 1640, height: 800 }
const RELIEF_ORIGIN = { x: 180, y: 390 }
const RELIEF_TILT = 0.5
const RELIEF_LIFT = 330

const project = (x, y, height) => [
  x + RELIEF_ORIGIN.x,
  y * RELIEF_TILT - height * RELIEF_LIFT + RELIEF_ORIGIN.y,
]

const grey = (from, to, amount) => {
  const value = Math.round(from + (to - from) * amount)
  return `rgb(${value},${value},${value})`
}

const reliefLayers = RELIEF_LEVELS.map((level, index) => {
  const amount = index / (RELIEF_LEVELS.length - 1)
  const d = contourLines(elevation, level, RELIEF_AREA, CELL)
    .map(line =>
      smoothPath(
        line.map(point => {
          const [x, y] = point.split(' ').map(Number)
          return project(x, y, level).join(' ')
        })
      )
    )
    .join('')
  return `<path fill="${grey(17, 28, amount)}" stroke="${grey(58, 150, amount)}" stroke-width="${index % 4 === 0 ? 1.8 : 0.9}" d="${d}"/>`
})

const summitPoint = Array.from(
  { length: (WIDTH / 10) * (HEIGHT / 10) },
  (_, index) => {
    const x = (index % (WIDTH / 10)) * 10
    const y = Math.floor(index / (WIDTH / 10)) * 10
    return { x, y, height: elevation(x, y) }
  }
).reduce((best, point) => (point.height > best.height ? point : best))
const [markX, markY] = project(
  summitPoint.x,
  summitPoint.y,
  summitPoint.height
).map(Math.round)
const mark = `<g transform="translate(${markX} ${markY - 18}) scale(0.6)"><path fill="none" stroke="#af2525" stroke-width="2.5" d="M0 -14L14 11H-14Z"/><circle cy="3" r="2.5" fill="#af2525"/></g>`

writeFileSync(
  RELIEF_OUTPUT,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${RELIEF_SIZE.width} ${RELIEF_SIZE.height}" width="${RELIEF_SIZE.width}" height="${RELIEF_SIZE.height}" fill-rule="evenodd" stroke-linejoin="round">${reliefLayers.join('')}${mark}</svg>\n`
)
