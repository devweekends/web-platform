/**
 * A cut-paper view of the Palestinian coast: sea, sun, old town, a stone bridge
 * (qantara) with people crossing it, an olive tree and poppies. It is drawn by
 * code because the finished SVG is over 500 KB. The random numbers are seeded,
 * so the picture is always the same: changing the order of calls changes it.
 *
 * It comes back as separate layers, back to front, so each can be its own
 * element and move without the others being painted again.
 */
export type CoastLayer = { name: string; svg: string }

export function drawCoast(): { defs: string; layers: CoastLayer[] } {
  let seed = 43
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const times = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join("")
  const paper = "#faf6ed",
    pine = "#103b32",
    ink = "#0b3029",
    brick = "#b93825",
    cream = "#ffeeca"
  function path(d: string, fill: string, opts = ""): string {
    return '<path d="' + d + '" fill="' + fill + '" ' + opts + "/>"
  }
  function line(d: string, c: string, w = 1): string {
    return path(d, "none", 'stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"')
  }
  function rect(x: number, y: number, w: number, h: number, c: string): string {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'
  }
  function disc(x: number, y: number, r: number, c: string): string {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'
  }
  function place(x: number, y: number, s: number, art: string): string {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + art + "</g>"
  }
  function cypress(x: number, y: number, s: number, clr = pine): string {
    return place(
      x,
      y,
      s,
      line("M0 0L0 -70", clr, 3) +
        path("M0 -116Q-4 -110 -5 -94L-8 -75L-8 -69Q-21 -12 0 -9Q17 -8 10 -57L9 -70L6 -78L6 -88Z", clr) +
        path("M0 -110Q-4 -70 -3 -28L-7 -45L-6 -23Q-15 -30 -6 -82Z", "#ffffff22"),
    )
  }
  function house(x: number, y: number, s: number): string {
    const w = 27 + rand() * 34,
      h = 22 + rand() * 38,
      d = w * 0.35,
      tint = ["#e9b87a", "#f4d39e", "#ffe8bc", "#fff0ce", "#fff3d9"][Math.floor(rand() * 5)],
      shade = ["#b07652", "#b58051", "#947c5c", "#b59770"][Math.floor(rand() * 4)]
    let art =
      rect(0, -h, w, h, tint) +
      path("M" + w + " " + -h + "l" + d + " -6v" + h + "l-" + d + " 6Z", shade) +
      path("M0 " + -h + "l" + d + " -6h" + w + "l-" + d + " 6Z", cream)
    for (let a = 6; a < w - 5; a += 11)
      for (let b = 10; b < h - 3; b += 16) if (rand() > 0.15) art += rect(a, b - h, 4, 7, rand() > 0.6 ? pine : "#926044")
    if (rand() > 0.62) art += rect(6, -h - 10, w * 0.45, 9, tint) + rect(6 + w * 0.45, -h - 10, 5, 9, shade)
    if (rand() > 0.72) art += line("M13 " + -h + "v-20m-6 3h12", "#774e39", 1)
    return place(x, y, s, art)
  }
  function mosque(x: number, y: number, s: number): string {
    return place(
      x,
      y,
      s,
      rect(-39, -41, 78, 41, cream) +
        rect(23, -41, 16, 41, "#ad7150") +
        path("M-37 -41Q-38 -65 -7 -75 Q23 -64 23 -41Z", "#487769") +
        path("M-7 -75Q22 -53 6 -41H24Q24 -65 -7 -75", "#225143") +
        line("M-7 -74v-9", ink, 1) +
        rect(-57, -103, 12, 103, cream) +
        rect(-49, -103, 5, 103, "#b48661") +
        rect(-60, -89, 19, 5, cream) +
        rect(-59, -106, 16, 4, "#b78b61") +
        path("M-58 -106L-51 -131L-43 -106Z", pine) +
        times(4, (i) => path("M" + (i * 14 - 32) + " -14v-10q4 -9 8 0v10Z", pine)),
    )
  }
  function bush(x: number, y: number, s: number, c: string): string {
    return place(
      x,
      y,
      s,
      times(14, (i) => disc(rand() * 52 - 26, rand() * 24 - 8, 4 + rand() * 13, c)),
    )
  }
  function olive(x: number, y: number, s: number, flip = 1): string {
    let art = path(
      "M-16 4Q-36 -52 -5 -87Q9 -101 -15 -147L-76 -195L-14 -160L-34 -218L-2 -166L6 -198L7 -143L22 -126L61 -172L51 -208L68 -176L104 -198L69 -157L23 -108Q-14 -77 13 -50L28 -2Z",
      ink,
    )
    const pts: [number, number][] = [
      [-78, -185],
      [-110, -197],
      [-44, -214],
      [-20, -236],
      [22, -228],
      [68, -210],
      [113, -195],
      [95, -175],
      [3, -176],
      [-107, -155],
      [55, -151],
    ]
    pts.forEach(([a, b]) => {
      art += line("M0 -98Q" + a * 0.6 + " " + (b + 60) + " " + a + " " + b, ink, 5)
      art += bush(a, b, 1.35, ink)
      art += times(75, (i) => {
        let xx = a + rand() * 96 - 48,
          yy = b + rand() * 44 - 23
        return (
          '<ellipse cx="' +
          xx +
          '" cy="' +
          yy +
          '" rx="' +
          (4 + rand() * 6) +
          '" ry="2.8" fill="' +
          (rand() > 0.65 ? "#32604a" : ink) +
          '" transform="rotate(' +
          (rand() * 90 - 45) +
          " " +
          xx +
          " " +
          yy +
          ')"/>'
        )
      })
    })
    return '<g transform="translate(' + x + " " + y + ") scale(" + s * flip + " " + s + ')">' + art + "</g>"
  }
  function bridge(): string {
    let arches = "",
      caps = ""
    for (let i = 0; i < 6; i++) {
      const x = 38 + i * 142
      arches += "M" + x + " 285V109a58 60 0 0 1 116 0V285Z"
      caps += line("M" + (x - 7) + " 225V109a65 68 0 0 1 130 0V224", "#fae0ab", 12)
      caps += times(16, (j) => {
        let a = (j * Math.PI) / 15
        return line(
          "M" + (x + 58 - 60 * Math.cos(a)) + " " + (109 - 63 * Math.sin(a)) + "l" + -11 * Math.cos(a) + " " + -11 * Math.sin(a),
          "#a56945",
          1.45,
        )
      })
    }
    let face = "M0 0H920V285H0Z" + arches
    return (
      '<g transform="translate(579 560) skewY(-5)">' +
      path(face, "#7e482f", 'fill-rule="evenodd" transform="translate(17 -2)"') +
      path(face, "#ce8959", 'fill-rule="evenodd"') +
      path(face, "url(#qc-masonry)", 'fill-rule="evenodd"') +
      caps +
      rect(0, -5, 920, 8, "#f2ce95") +
      rect(0, 4, 920, 7, "#80523b") +
      rect(0, -16, 920, 11, "#e3ab75") +
      times(63, (i) => rect(14 * i, -23, 7, 8, cream)) +
      times(6, (i) => rect(142 * i + 4, -31, 14, 24, "#d4935d") + rect(142 * i + 2, -34, 18, 5, cream)) +
      times(4, (i) => {
        let x = 322 + i * 23
        return disc(x, -36, 3, pine) + path("M" + x + " -34l-5 15h10Z", i === 1 ? brick : pine) + line("M" + x + " -20v5", ink, 3)
      }) +
      "</g>"
    )
  }
  const scene = `
<defs>
<pattern id="qc-masonry" width="38" height="19" patternUnits="userSpaceOnUse"><path d="M0 0H38M0 9.5H38M10 0V9.5M29 9.5V19" stroke="#814529" stroke-width=".9" opacity=".32"/></pattern>
<pattern id="qc-dots" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx=".9" cy="1" r=".55" fill="#8d291a" opacity=".5"/></pattern>
<pattern id="qc-hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path stroke="#e6d9ac" stroke-width="1.4" opacity=".32" d="M0 6L6 0"/></pattern>
<linearGradient id="qc-wash"><stop stop-color="${paper}"/><stop offset="1" stop-color="${paper}" stop-opacity="0"/></linearGradient>
</defs>
@@sun@@${disc(1087, 282, 177, "#dc5436") + disc(1087, 282, 177, "url(#qc-dots)")}</g>
@@clouds@@${times(16, (i) => {
    let x = 780 + rand() * 745,
      y = 109 + rand() * 210
    return rect(x, y, rand() * 158 + 45, 1.5 + rand() * 3, "#fff5db98")
  })}</g>
@@far@@${
    path(
      "M660 435L773 398L843 385L888 365L917 366L956 376L974 370L1000 372L1060 350L1132 325L1195 323L1260 286L1311 302L1434 193L1500 189V615H660Z",
      "#c6c8a7",
    ) +
    path("M650 450L862 413L918 410L988 380L1080 374L1210 332L1270 337L1380 298L1510 300V681H650Z", "#88a493") +
    rect(625, 426, 890, 315, "#4c897f") +
    times(170, () =>
      rect(637 + rand() * 790, 428 + rand() * 297, rand() * 65 + 3, rand() * 2 + 0.7, rand() > 0.5 ? "#fdf0ba94" : "#133c3444"),
    ) +
    times(44, (i) => house(980 + i * 12, 437 - 0.23 * i * 12 + rand() * 14, 0.42 + rand() * 0.43))
  }</g>
@@town@@${
    path("M871 461Q1024 437 1150 378T1490 330L1500 518L1002 477Z", "#567552") +
    times(19, (i) => cypress(1090 + rand() * 396, 437 - i * 4, 0.48 + rand() * 0.6, "#38654e")) +
    times(19, (i) => house(975 + i * 27, 458 - i * 6 + rand() * 12, 0.72 + rand() * 0.54)) +
    mosque(1192, 395, 1.08) +
    times(20, (i) => house(1007 + i * 26, 473 - i * 4 + rand() * 12, 0.72 + rand() * 0.6)) +
    times(33, (i) => bush(1007 + i * 15, 478 - i * 3, 0.55 + rand() * 0.59, rand() > 0.5 ? "#2e604b" : "#577344")) +
    path("M1068 489Q1260 442 1434 355L1500 366V542Z", pine) +
    cypress(1331, 430, 1.12) +
    cypress(1353, 426, 1.42) +
    cypress(1379, 425, 1.04)
  }</g>
@@viaduct@@${bridge()}</g>
@@sails@@${path("M863 479l20 -37v37Z", cream) + path("M887 479v-27l11 27Z", paper) + path("M857 481h45l-7 6h-31Z", ink)}</g>
@@swifts@@${[
    [806, 197, 1.1],
    [873, 149, 0.78],
    [923, 194, 0.65],
    [1019, 98, 0.7],
    [970, 231, 0.83],
    [1114, 162, 0.55],
    [830, 247, 0.48],
    [886, 216, 1.25],
  ]
    .map(([x, y, s]) =>
      place(x, y, s, '<path class="qc-bird" fill="' + ink + '" d="M-19 -5Q-6 -8 0 2Q5 -7 20 -10Q8 -5 1 7L-2 6Q-5 0 -19 -5Z"/>'),
    )
    .join("")}</g>
@@fader@@<path d="M416 326H872Q875 365 762 419Q678 456 705 506Q724 572 580 612H416Z" fill="#faf6ed"/>@@near@@${
    path("M368 731Q558 610 718 579L790 578L847 604L908 699L968 760Z", "#729164") +
    path("M368 731Q558 610 718 579L790 578L847 604L908 699L968 760Z", "url(#qc-hatch)") +
    cypress(777, 566, 1.32) +
    cypress(748, 563, 0.95) +
    cypress(807, 584, 0.8) +
    times(22, (i) => bush(536 + i * 14, 606 - i * 2, 0.8 + rand() * 0.7, rand() > 0.5 ? pine : "#4b704b")) +
    path("M-80 715Q138 679 291 663Q497 639 580 574Q753 551 951 744H-80Z", "#386549") +
    times(70, (i) =>
      bush(65 + i * 12, 726 - 124 * Math.sin(i * 0.041) ** 3, 0.65 + rand() * 1.3, rand() > 0.6 ? "#225241" : ink),
    ) +
    path("M-90 697Q240 649 341 688T629 661T918 709Q1180 753 1323 546L1500 462V790H-90Z", ink) +
    olive(1410, 540, 1.03, -1) +
    times(26, (i) => bush(1170 + i * 13, 707 - i * 7, 1.2 + rand() * 0.7, rand() > 0.6 ? pine : ink)) +
    times(135, (i) => {
      let x = rand() * 1510,
        y = 724 - ((x > 1280 ? 85 : 0) + rand() * 50)
      return (
        line("M" + x + " " + (y + 46) + "q5 -25 0 -46", "#88a268", 1.6) +
        disc(x, y, 2 + rand() * 5, rand() > 0.32 ? "#e0482f" : "#f6d391")
      )
    })
  }</g>

`
  const parts = scene.split("@@")
  const layers: CoastLayer[] = []
  for (let i = 1; i < parts.length; i += 2) {
    const art = parts[i + 1]
    layers.push({ name: parts[i], svg: parts[i] === "fader" ? art : art.slice(0, art.lastIndexOf("</g>")) })
  }
  return { defs: grey(parts[0]), layers: layers.map((layer) => ({ ...layer, svg: grey(layer.svg) })) }
}

/** The scene was painted in colour. Each colour becomes the grey that is just as light. */
const grey = (svg: string) =>
  svg.replace(/#([0-9a-f]{6})(?=(?:[0-9a-f]{2})?["'])/gi, (_, hex: string) => {
    const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16))
    const v = Math.round(r * 0.299 + g * 0.587 + b * 0.114)
      .toString(16)
      .padStart(2, "0")
    return `#${v}${v}${v}`
  })
