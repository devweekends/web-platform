/** Olostep's globe of typed characters, as printed on their event stand */

const RAMP = ".,':;il1r=+7*xco3ea5Z%#8@B$"
const DIGITS = "3.14159265358979 2.718281828459 1.618033 42 "
const MARK = "π=3.14159265"

export type Globe = {
  /** Centre and radius, in pixels */
  x: number
  y: number
  r: number
  /** Width of one character */
  cell: number
  /** Turn, in radians */
  turn: number
}

export function drawGlobe(ctx: CanvasRenderingContext2D, width: number, height: number, { x, y, r, cell, turn }: Globe) {
  const line = cell * 1.5
  const plain = `400 ${cell * 1.4}px ui-monospace, Menlo, Consolas, monospace`
  const strong = `700 ${cell * 1.4}px ui-monospace, Menlo, Consolas, monospace`
  ctx.clearRect(0, 0, width, height)
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"

  const top = Math.max(0, Math.floor((y - r) / line))
  const bottom = Math.min(Math.ceil(height / line), Math.ceil((y + r) / line))
  const left = Math.max(0, Math.floor((x - r) / cell))
  const right = Math.min(Math.ceil(width / cell), Math.ceil((x + r) / cell))
  const markRow = Math.round((y - r * 0.18) / line)
  const markCol = Math.round((x - r * 0.3) / cell)
  const bold: [string, number, number][] = []

  ctx.font = plain
  for (let row = top; row <= bottom; row++) {
    for (let col = left; col <= right; col++) {
      const nx = (col * cell - x) / r
      const ny = (row * line - y) / r
      const flat = nx * nx + ny * ny
      if (flat >= 1) continue
      if (row === markRow && col >= markCol - 1 && col <= markCol + MARK.length) continue
      const nz = Math.sqrt(1 - flat)

      // Meridians of the turning globe, spelled out in famous numbers
      const ty = ny * 0.9 - nz * 0.44
      const tz = ny * 0.44 + nz * 0.9
      const turns = ((Math.atan2(nx, tz) + turn) / Math.PI) * 4
      const off = Math.abs(turns - Math.round(turns)) * Math.sqrt(1 - ty * ty) * nz
      if (off < (cell / r) * 2.4) {
        bold.push([DIGITS[(col + row * 5) % DIGITS.length], col * cell, row * line])
        continue
      }

      // Everything else is shading: denser characters toward the lit edge
      const light = nx * 0.72 + ny * 0.42 + (1 - nz) * 0.5
      if (col % 2 || light < -0.42) continue
      const shade = Math.min(1, (light + 0.42) / 1.35)
      ctx.fillStyle = `rgb(74 98 158 / ${(0.24 + Math.round(shade * 8) * 0.045).toFixed(2)})`
      ctx.fillText(RAMP[Math.min(RAMP.length - 1, Math.floor(shade * RAMP.length))], col * cell, row * line)
    }
  }

  ctx.font = strong
  ctx.fillStyle = "rgb(74 98 158 / 0.55)"
  for (const [char, cx, cy] of bold) ctx.fillText(char, cx, cy)
  ctx.fillStyle = "#1369E6"
  for (let i = 0; i < MARK.length; i++) ctx.fillText(MARK[i], (markCol + i) * cell, markRow * line)
}
