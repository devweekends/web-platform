/**
 * Cross-stitch charts for the Qantara page, one string per row. "." is bare
 * linen, every other letter is a stitch in that thread: r red, g green,
 * c cream, k black. Charts are drawn on the same square grid tatreez uses.
 */
export type Chart = string[]

const GLYPHS: Record<string, Chart> = {
  Q: [".rrr.", "r...r", "r...r", "r...r", "r.r.r", "r..r.", ".rr.r"],
  A: [".rrr.", "r...r", "r...r", "rrrrr", "r...r", "r...r", "r...r"],
  N: ["r...r", "rr..r", "r.r.r", "r..rr", "r...r", "r...r", "r...r"],
  T: ["rrrrr", "..r..", "..r..", "..r..", "..r..", "..r..", "..r.."],
  R: ["rrrr.", "r...r", "r...r", "rrrr.", "r.r..", "r..r.", "r...r"],
}

/** A word set in the 5 by 7 stitch alphabet, one bare column between letters */
export function stitchWord(word: string): Chart {
  const letters = word.split("").map((ch) => GLYPHS[ch])
  return Array.from({ length: 7 }, (_, row) => letters.map((g) => g[row]).join("."))
}

/** Thirty seats, one stitch each, in two rows of fifteen */
export const seats: Chart = ["g.g.g.g.g.g.g.g.g.g.g.g.g.g.g", ".............................", "g.g.g.g.g.g.g.g.g.g.g.g.g.g.g"]

/** One motif for each month. They grow from a single star to a full panel, like the fellow's work. */
export const motifs: Chart[] = [
  // Month 1: an eight-pointed star, the first pattern most stitchers learn
  ["r...r...r", ".r.rrr.r.", "..rrrrr..", ".rrrgrrr.", "rrrgggrrr", ".rrrgrrr.", "..rrrrr..", ".r.rrr.r.", "r...r...r"],
  // Month 2: a diamond with hooks, built in layers
  ["....r....", "...r.r...", "..r.g.r..", ".r.ggg.r.", "r.ggrgg.r", ".r.ggg.r.", "..r.g.r..", "...r.r...", "....r...."],
  // Month 3: a cypress tree, standing tall
  ["....g....", "...ggg...", "...ggg...", "..ggggg..", "...ggg...", "..ggggg..", ".ggggggg.", "...ggg...", "....r...."],
  // Month 4: a framed window, your own project begins
  ["rrrrrrrrr", "r.......r", "r.ggggg.r", "r.g...g.r", "r.g.r.g.r", "r.g...g.r", "r.ggggg.r", "r.......r", "rrrrrrrrr"],
  // Month 5: rows of triangles, the work stacks up
  ["....r....", "...rrr...", "..rrrrr..", ".rrrrrrr.", ".........", "....g....", "...ggg...", "..ggggg..", ".ggggggg."],
  // Month 6: a tree of life, branches reaching out
  ["....r....", ".r..g..r.", "..r.g.r..", "...rgr...", ".g..g..g.", "..g.g.g..", "...ggg...", "....g....", "..rrrrr.."],
]

/** A border of small teeth, the edging that finishes a panel */
export const border = (cells: number): Chart => {
  const top = Array.from({ length: cells }, (_, i) => (i % 4 === 1 ? "r" : ".")).join("")
  const bottom = Array.from({ length: cells }, (_, i) => (i % 4 === 3 ? "." : "r")).join("")
  return [top, bottom]
}
