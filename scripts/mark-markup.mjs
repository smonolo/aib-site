import { BRAND_RED } from '../lib/brand/palette.ts'
import { MARK_PEAK, MARK_POINTS, MARK_VIEW_BOX } from '../lib/brand/mark.ts'

export function markPaths({ variant = 'brand', ink }) {
  return `<path fill="${ink}" d="${MARK_PEAK}"/><path fill="${ink}" fill-rule="evenodd" d="${MARK_POINTS[variant]}"/>`
}

export function tileMarkup({
  variant,
  size,
  radius = 0,
  scale = 0.58,
  ink = '#ffffff',
  background = BRAND_RED,
}) {
  const [x, y, width, height] = MARK_VIEW_BOX.split(' ').map(Number)
  const ratio = (size * scale) / width
  const left = (size - width * ratio) / 2 - x * ratio
  const top = size * 0.48 - (height * ratio) / 2 - y * ratio
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/><g transform="translate(${left.toFixed(3)} ${top.toFixed(3)}) scale(${ratio.toFixed(4)})">${markPaths({ variant, ink })}</g></svg>\n`
}
