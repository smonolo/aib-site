export type Tone = 'ink' | 'faint' | 'paper' | 'solid' | 'red' | 'redSolid'

export type Stroke = {
  d: string
  tone: Tone
  dashed?: boolean
  move?: string
}

const DRAWING_WIDTH = 320
const DRAWING_HEIGHT = 160

export const DRAWING_VIEW_BOX = `0 0 ${DRAWING_WIDTH} ${DRAWING_HEIGHT}`

const round = (value: number) => Number(value.toFixed(1))

function polar(x: number, y: number, radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return `${round(x + radius * Math.sin(angle))} ${round(y - radius * Math.cos(angle))}`
}

const circle = (x: number, y: number, radius: number) =>
  `M${x - radius} ${y}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0Z`

const arc = (x: number, y: number, radius: number, from: number, to: number) =>
  `M${polar(x, y, radius, from)}A${radius} ${radius} 0 0 1 ${polar(x, y, radius, to)}`

export function dialTicks(
  x: number,
  y: number,
  inner: number,
  outer: number,
  step: number,
  from = 0,
  to = 360 - step
) {
  return Array.from(
    { length: Math.floor((to - from) / step) + 1 },
    (_, index) => {
      const degrees = from + index * step
      return `M${polar(x, y, inner, degrees)}L${polar(x, y, outer, degrees)}`
    }
  ).join('')
}

function rulerTicks(
  y: number,
  from: number,
  to: number,
  step: number,
  major: number
) {
  return Array.from(
    { length: Math.floor((to - from) / step) + 1 },
    (_, index) =>
      `M${from + index * step} ${y}v${index % major === 0 ? -9 : -5}`
  ).join('')
}

const cross = (x: number, y: number, size: number) =>
  `M${x - size} ${y}h${size * 2}M${x} ${y - size}v${size * 2}`

const reticle = (x: number, y: number) =>
  `${circle(x, y, 9)}M${x} ${y - 15}v9M${x} ${y + 6}v9M${x - 15} ${y}h9M${x + 6} ${y}h9`

const triangle = (x: number, y: number, size: number) =>
  `M${x} ${y - size}L${round(x + size * 0.9)} ${round(y + size * 0.6)}H${round(x - size * 0.9)}Z`

function brackets(x: number, y: number, width: number, height: number) {
  const right = x + width
  const bottom = y + height
  return `M${x} ${y + 12}V${y}h12M${right - 12} ${y}H${right}v12M${right} ${bottom - 12}V${bottom}h-12M${x + 12} ${bottom}H${x}v-12`
}

const box = (x: number, y: number, width: number, height: number) =>
  `M${x} ${y}h${width}v${height}h${-width}Z`

const TRAVERSE = [
  [52, 114],
  [102, 62],
  [156, 94],
  [208, 44],
  [268, 72],
] as const

const CONTACT_SHEET = [0, 1, 2, 3, 4, 5].map(index =>
  box(64 + (index % 3) * 68, 26 + Math.floor(index / 3) * 58, 56, 46)
)

export const drawings = {
  bearing: [
    { d: arc(72, 126, 66, 0, 90), tone: 'faint' },
    { d: dialTicks(72, 126, 60, 66, 10, 0, 90), tone: 'faint' },
    { d: 'M72 126V44M72 126H154', tone: 'faint', dashed: true },
    { d: arc(72, 126, 32, 0, 63.8), tone: 'ink' },
    { d: 'M72 126L222 52.4', tone: 'ink', dashed: true },
    { d: circle(72, 126, 5), tone: 'solid' },
    { d: reticle(236, 45), tone: 'red', move: 'scale(1.2)' },
  ],
  viewfinder: [
    {
      d: brackets(70, 22, 116, 82),
      tone: 'faint',
      move: 'translate(-10px, -4px)',
    },
    { d: brackets(94, 34, 116, 82), tone: 'faint' },
    {
      d: brackets(118, 46, 116, 82),
      tone: 'ink',
      move: 'translate(10px, 4px)',
    },
    { d: cross(176, 87, 8), tone: 'red', move: 'translate(10px, 4px)' },
  ],
  position: [
    { d: 'M40 140H284', tone: 'ink' },
    { d: rulerTicks(140, 40, 280, 8, 5), tone: 'ink' },
    { d: 'M40 140V20', tone: 'ink' },
    {
      d: Array.from(
        { length: 16 },
        (_, index) => `M40 ${140 - index * 8}h${index % 5 === 0 ? 9 : 5}`
      ).join(''),
      tone: 'ink',
    },
    { d: 'M200 60V131M200 60H49', tone: 'ink', dashed: true },
    { d: circle(200, 60, 12), tone: 'red', move: 'scale(1.3)' },
    { d: circle(200, 60, 4), tone: 'redSolid' },
  ],
  contactSheet: [
    ...CONTACT_SHEET.filter((_, index) => index !== 4).map(d => ({
      d,
      tone: 'faint' as const,
    })),
    { d: CONTACT_SHEET[4], tone: 'ink' },
    { d: cross(160, 107, 7), tone: 'red', move: 'scale(1.3)' },
  ],
  traverse: [
    {
      d: `M${TRAVERSE.map(point => point.join(' ')).join('L')}`,
      tone: 'ink',
    },
    ...TRAVERSE.slice(0, -1).map(([x, y]) => ({
      d: circle(x, y, 5),
      tone: 'paper' as const,
    })),
    {
      d: TRAVERSE.map(([x, y]) => `M${x} ${y + 10}V140`).join(''),
      tone: 'faint',
      dashed: true,
    },
    { d: 'M40 140H284', tone: 'faint' },
    { d: circle(268, 72, 12), tone: 'red', move: 'scale(1.3)' },
    { d: circle(268, 72, 4), tone: 'redSolid' },
  ],
  compass: [
    { d: circle(160, 80, 62), tone: 'ink' },
    { d: dialTicks(160, 80, 55, 62, 10), tone: 'faint' },
    { d: dialTicks(160, 80, 51, 62, 90), tone: 'ink' },
    { d: circle(160, 80, 38), tone: 'faint', dashed: true },
    { d: 'M151 80L160 124L169 80Z', tone: 'paper', move: 'rotate(48deg)' },
    { d: 'M151 80L160 36L169 80Z', tone: 'redSolid', move: 'rotate(48deg)' },
  ],
  triangulation: [
    {
      d: 'M58 122L166 66M84 32L166 66M272 118L166 66',
      tone: 'ink',
      dashed: true,
    },
    { d: 'M58 122L84 32L272 118Z', tone: 'faint' },
    { d: triangle(58, 122, 9), tone: 'paper' },
    { d: triangle(84, 32, 9), tone: 'paper' },
    { d: triangle(272, 118, 9), tone: 'paper' },
    { d: circle(166, 66, 12), tone: 'red', move: 'scale(1.3)' },
    { d: circle(166, 66, 4), tone: 'redSolid' },
  ],
  callouts: [
    { d: 'M84 118V50h58M160 98V30h58M226 128V76h44', tone: 'ink' },
    { d: 'M94 60h34M170 40h34M236 86h24', tone: 'faint' },
    { d: circle(84, 118, 5), tone: 'paper' },
    { d: circle(160, 98, 5), tone: 'paper' },
    { d: circle(226, 128, 12), tone: 'red', move: 'scale(1.3)' },
    { d: circle(226, 128, 4), tone: 'redSolid' },
  ],
  perimeters: [
    {
      d: 'M190 66C188 52 202 44 214 48S230 64 224 74S194 80 190 66Z',
      tone: 'faint',
    },
    {
      d: 'M150 72C146 44 184 26 216 32S252 64 238 84S156 98 150 72Z',
      tone: 'faint',
    },
    {
      d: 'M100 80C92 40 160 10 220 16S280 62 256 94S110 118 100 80Z',
      tone: 'ink',
      dashed: true,
    },
    { d: 'M40 144H280', tone: 'ink' },
    { d: rulerTicks(144, 40, 280, 8, 5), tone: 'ink' },
    { d: 'M240 150V126', tone: 'red', move: 'translateX(-80px)' },
    {
      d: 'M234 120h12l-6 9Z',
      tone: 'redSolid',
      move: 'translateX(-80px)',
    },
  ],
  mapSheet: [
    { d: box(66, 24, 188, 112), tone: 'ink' },
    { d: box(72, 30, 176, 100), tone: 'faint' },
    {
      d: 'M56 24h-10M66 14V4M264 24h10M254 14V4M56 136h-10M66 146v10M264 136h10M254 146v10',
      tone: 'ink',
    },
    { d: 'M84 118h72', tone: 'ink' },
    { d: rulerTicks(118, 84, 156, 9, 4), tone: 'ink' },
    { d: 'M228 70V46', tone: 'ink' },
    { d: 'M222 50L228 38L234 50Z', tone: 'redSolid', move: 'translateY(-3px)' },
  ],
  clinometer: [
    { d: 'M84 44H236', tone: 'ink' },
    { d: `M230 44A70 70 0 0 1 90 44`, tone: 'ink' },
    { d: dialTicks(160, 44, 62, 70, 10, 90, 270), tone: 'faint' },
    { d: dialTicks(160, 44, 58, 70, 45, 90, 270), tone: 'ink' },
    { d: 'M160 44V114', tone: 'faint', dashed: true },
    { d: 'M160 44L136 104', tone: 'red', move: 'rotate(-14deg)' },
    { d: circle(160, 44, 4), tone: 'redSolid' },
  ],
  benchmark: [
    { d: circle(160, 84, 62), tone: 'faint', dashed: true },
    { d: circle(160, 84, 42), tone: 'faint', dashed: true },
    {
      d: 'M160 14V34M90 84H112M208 84H230M160 134V152',
      tone: 'ink',
    },
    { d: triangle(160, 86, 24), tone: 'paper' },
    { d: circle(160, 86, 4), tone: 'redSolid', move: 'scale(1.4)' },
  ],
  scaleBar: [
    { d: 'M48 92H272', tone: 'ink' },
    { d: rulerTicks(92, 48, 272, 8, 7), tone: 'ink' },
    { d: `${box(48, 100, 56, 9)}${box(160, 100, 56, 9)}`, tone: 'solid' },
    { d: `${box(104, 100, 56, 9)}${box(216, 100, 56, 9)}`, tone: 'paper' },
    { d: 'M216 116V60', tone: 'red', move: 'translateX(-56px)' },
    {
      d: 'M210 52h12l-6 9Z',
      tone: 'redSolid',
      move: 'translateX(-56px)',
    },
  ],
} satisfies Record<string, Stroke[]>

export type DrawingId = keyof typeof drawings

export const drawingIds = Object.keys(drawings) as DrawingId[]
