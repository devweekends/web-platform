import { motifs } from "./patterns"
import type { Stitch } from "./scenes/cloth-scene"

/** The curriculum cloth is a square of this many stitches */
export const CLOTH = 45

/**
 * The month's motif, three stitches to each square of its chart, inside a
 * diamond border with four corner stars. `edgeSewn` keeps the border in place
 * while only the motif is sewn again.
 */
export function monthPattern(month: number, edgeSewn: boolean): Stitch[] {
  const motif = motifs[month]
  const out: Stitch[] = []
  for (let j = -22; j <= 22; j++) {
    for (let i = -22; i <= 22; i++) {
      const a = Math.abs(i)
      const b = Math.abs(j)
      const r = a + b
      const inMotif = a < 14 && b < 14 && r < 17 && motif[Math.floor((j + 13.5) / 3)][Math.floor((i + 13.5) / 3)] !== "."
      const inCorner = a > 14 && b > 14 && a < 21 && b < 21
      const star = inCorner && (a === b || r === 35 || a === 15 || b === 15 || a === 20 || b === 20)
      const tone = star || r === 22 || r === 18 ? 1 : r === 20 || (r === 21 && a % 2 === 0) ? 0 : inMotif ? 2 : -1
      if (tone < 0) continue
      out.push({ x: i, y: -j, tone, rank: inMotif ? r : edgeSewn ? -100 : r })
    }
  }
  return out
}

export const RIBBON_ROWS = 9

/** A long border of diamonds and small stars, sewn from the middle outwards */
export function ribbonPattern(cols: number): Stitch[] {
  const out: Stitch[] = []
  const half = Math.floor(cols / 2)
  const repeat = 16
  for (let i = -half; i <= half; i++) {
    // Distance to the middle of the nearest diamond
    const a = Math.abs(((((i + repeat / 2) % repeat) + repeat) % repeat) - repeat / 2)
    for (let j = -4; j <= 4; j++) {
      const b = Math.abs(j)
      const c = repeat / 2 - a
      let tone = -1
      if (a + b === 4) tone = 0
      else if (a + b === 2 || a + b === 0) tone = 1
      else if (c + b <= 1 || (c === b && b === 2)) tone = 2
      if (tone >= 0) out.push({ x: i, y: j, tone, rank: Math.abs(i) + b * 0.4 })
    }
  }
  return out
}
