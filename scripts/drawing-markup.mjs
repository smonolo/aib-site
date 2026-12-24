const RED = '#af2525'

export function drawingMarkup(strokes, { ink, paper }) {
  const tones = {
    ink: `stroke="${ink}"`,
    faint: `stroke="${ink}" stroke-opacity="0.35"`,
    paper: `stroke="${ink}" fill="${paper}"`,
    solid: `fill="${ink}"`,
    red: `stroke="${RED}" stroke-width="2"`,
    redSolid: `fill="${RED}"`,
  }
  const paths = strokes.map(
    ({ d, tone, dashed }) =>
      `<path ${tones[tone]}${dashed ? ' stroke-dasharray="4 5"' : ''} d="${d}"/>`
  )
  return `<g fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths.join('')}</g>`
}
