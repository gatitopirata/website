/**
 * Draws the Gatito Pirata Technologies logo and writes every SVG and PNG next to this file,
 * plus the link preview and iPhone icon the website uses, in ../assets/images.
 * Run with `node build.mjs`. PNGs need `rsvg-convert` (brew install librsvg).
 * The colored one-pixel outline follows the same rule as the LGTM game's sprites.
 */
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const INK = '#1b1a2e'
const TEAL = '#0e3b43'
const CREAM = '#fbf3e4'
const GOLD = '#f2b705'

const COLORS = {
  L: '#ffd28e', a: '#f29a44', d: '#c56a2c', // fur
  p: '#f59ab0', P: '#d9708c', // ears and nose
  b: '#fff3dc', c: '#efcfa6', // muzzle
  k: INK, K: '#4a4868', // eyepatch, eye and mouth
  r: '#f25c54', R: '#b93a46', q: '#ff9a8c', // collar
  g: GOLD, G: '#c07c12', y: '#ffe88a', // coin
  t: '#2f8288', T: '#1d5f69', u: '#5fb3ae', // sweater
}

const mirror = (halves) => halves.map((half) => half + [...half].reverse().join(''))

function paint(rows, strokes) {
  const grid = rows.map((row) => [...row])
  for (const [y, x, symbols] of strokes) {
    ;[...symbols].forEach((symbol, i) => {
      if (symbol !== ' ') grid[y][x + i] = symbol
    })
  }
  return grid.map((row) => row.join(''))
}

const CAT = paint(
  mirror([
    '................',
    '.....aa.........',
    '.....aaa........',
    '....aapaa.......',
    '....aappaa......',
    '....aapppaaaaaaa',
    '....aappaaaaaaaa',
    '....aaaaaaaaaaaa',
    '...aaaaaaaaaaaaa',
    '...aaaaaaaaaaaaa',
    '..aaaaaaaaaaaaaa',
    '..aaaaaaaaaaaaaa',
    '..aaaaaaaaaaaaaa',
    '..aaaaaaaaaaabbb',
    '..aaaaaaaabbbbbb',
    '..aaaaaaabbbbbbb',
    '..aaaaaaabbbbbbb',
    '...aaaaaabbbbbbb',
    '...aaaaaaabbbbbb',
    '....aaaaaaaccccc',
    '...rrraaaaaaaaaa',
    '...rrrrrrraaaaaa',
    '....rrrrrrrrrrrr',
    '...ttttrrrrrrrrr',
    '...tttttttttrrrr',
    '..tttttttttttttt',
    '..tttttttttttttt',
    '..tttttttttttttt',
    '..ttbttbttbttttt',
    '..ttbttbttbttttt',
    '..tttttttttttttt',
    '................',
  ]),
  [
    // Light from the top left, shade on the right and under the chin.
    [1, 5, 'L'], [2, 5, 'L'], [3, 4, 'L'], [4, 4, 'L'], [5, 4, 'L'],
    [5, 9, 'LLLL'], [6, 8, 'LLL'], [7, 5, 'LLLL'], [8, 4, 'LLL'], [9, 3, 'LL'], [10, 3, 'L'], [11, 3, 'L'],
    [1, 26, 'd'], [2, 26, 'd'], [3, 27, 'd'], [4, 27, 'd'], [5, 27, 'd'], [6, 27, 'd'], [7, 27, 'd'],
    [8, 28, 'd'], [9, 28, 'd'], [10, 29, 'd'], [11, 29, 'd'], [12, 28, 'dd'], [13, 29, 'd'],
    [14, 28, 'dd'], [15, 29, 'd'], [16, 28, 'dd'], [17, 27, 'dd'], [18, 25, 'dddd'], [19, 23, 'ddddd'],
    [18, 4, 'd'], [19, 4, 'ddd'], [20, 6, 'dddddddddddddddddddd'], [21, 10, 'dddddddddddd'],
    // Tabby stripes.
    [5, 15, 'dd'], [6, 15, 'dd'], [7, 15, 'dd'], [8, 15, 'dd'],
    [5, 19, 'd'], [6, 19, 'd'], [7, 19, 'd'], [5, 12, 'd'], [6, 12, 'd'], [7, 12, 'd'],
    [14, 2, 'ddd'], [16, 2, 'ddd'], [14, 26, 'dd'], [16, 26, 'dd'],
    // Eyepatch, where the avatar has no eye, with a strap over the forehead.
    [5, 21, 'kk'], [6, 19, 'kk'], [7, 17, 'kk'], [8, 14, 'kkk'], [9, 12, 'kk'],
    [9, 6, 'kkkkkk'], [10, 5, 'kKKkkkkk'], [11, 5, 'kKkkkkkk'], [12, 5, 'kkkkkkkk'], [13, 6, 'kkkkkk'], [14, 7, 'kkkk'],
    [12, 3, 'kk'], [13, 2, 'k'],
    // The happy closed eye.
    [10, 21, 'kkkk'], [11, 20, 'kk  kk'], [12, 20, 'k    k'],
    // Nose and mouth.
    [13, 14, 'pppp'], [14, 15, 'PP'],
    [16, 10, 'k    kk    k'], [15, 15, 'kk'], [17, 11, 'kkkk  kkkk'],
    // Collar light and shade.
    [20, 3, 'qq'], [21, 4, 'qqq'], [22, 7, 'qqq'], [20, 27, 'RR'], [21, 25, 'RRRR'], [22, 22, 'RRRRRR'], [23, 18, 'RRRRRRR'], [24, 18, 'RR'],
    // Coin.
    [22, 14, 'kkkk'], [23, 13, 'kyyggk'], [24, 12, 'kyygggGk'], [25, 12, 'kygkkgGk'], [26, 12, 'kggkkgGk'], [27, 12, 'kggggGGk'], [28, 13, 'kGGGGk'], [29, 14, 'kkkk'],
    // Sweater light and shade.
    [23, 3, 'uuu'], [24, 3, 'uu'], [25, 2, 'uu'], [26, 2, 'u'], [27, 2, 'u'], [28, 2, 'u'], [29, 2, 'u'],
    [23, 26, 'TTT'], [24, 26, 'TTT'], [25, 27, 'TTT'], [26, 28, 'TT'], [27, 28, 'TT'], [28, 28, 'TT'], [29, 28, 'TT'],
    [30, 2, 'TTTTTTTTTTTTTTTTTTTTTTTTTTTT'],
  ],
)

/** The head alone at 16×16, for favicons. */
const MINI = paint(
  mirror([
    '........',
    '..a.....',
    '..aa....',
    '..apa...',
    '..aaaaaa',
    '.aaaaaaa',
    '.aaaaaaa',
    '.aaaaaaa',
    '.aaaaaaa',
    '.aaaabbb',
    '.aaabbbb',
    '.aaabbbb',
    '..aabbbb',
    '...rrrrr',
    '........',
    '........',
  ]),
  [
    [1, 2, 'L'], [2, 2, 'L'], [3, 2, 'L'], [4, 2, 'LL'], [5, 1, 'LL'], [6, 1, 'L'],
    [4, 13, 'd'], [5, 14, 'd'], [6, 14, 'd'], [7, 14, 'd'], [8, 14, 'd'], [9, 14, 'd'], [10, 14, 'd'], [11, 14, 'd'], [12, 12, 'dd'],
    [4, 10, 'kk'], [5, 8, 'kk'], [6, 3, 'kkkkk'], [7, 3, 'kkkk'], [8, 3, 'kkkk'], [9, 4, 'kk'], [7, 1, 'kk'],
    [7, 10, 'kk'], [8, 9, 'k  k'],
    [9, 7, 'PP'], [10, 5, 'k    k'], [11, 6, 'kkkk'],
    [13, 7, 'gg'], [13, 11, 'RR'],
  ],
)

// Nine-pixel-tall letters with two-pixel strokes. The O is a pixel wider so both words end at the same column.
const BIG = {
  G: ['.#####.', '#######', '##...##', '##.....', '##.####', '##.####', '##...##', '#######', '.#####.'],
  A: ['.#####.', '#######', '##...##', '##...##', '#######', '#######', '##...##', '##...##', '##...##'],
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..'],
  I: ['##', '##', '##', '##', '##', '##', '##', '##', '##'],
  O: ['.######.', '########', '##....##', '##....##', '##....##', '##....##', '##....##', '########', '.######.'],
  P: ['######.', '#######', '##...##', '##...##', '#######', '######.', '##.....', '##.....', '##.....'],
  R: ['######.', '#######', '##...##', '##...##', '#######', '######.', '##.###.', '##..###', '##...##'],
}
const SMALL = {
  T: ['###', '.#.', '.#.', '.#.', '.#.'], E: ['###', '#..', '##.', '#..', '###'], C: ['###', '#..', '#..', '#..', '###'],
  H: ['#.#', '#.#', '###', '#.#', '#.#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['###', '#.#', '#.#', '#.#', '###'],
  L: ['#..', '#..', '#..', '#..', '###'], G: ['###', '#..', '#.#', '#.#', '###'], I: ['#', '#', '#', '#', '#'],
  S: ['###', '#..', '###', '..#', '###'],
}

const channels = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
const darken = (hex) => {
  const ink = channels(INK)
  return `#${channels(hex).map((v, i) => Math.round(v + (ink[i] - v) * 0.68).toString(16).padStart(2, '0')).join('')}`
}

function spritePixels(rows, left = 0, top = 0) {
  rows.forEach((row, y) => {
    if (row.length !== rows[0].length) throw new Error(`Row ${y} is ${row.length} pixels wide`)
  })
  const at = (x, y) => COLORS[rows[y]?.[x]]
  return rows.flatMap((row, y) =>
    [...row].flatMap((_, x) => {
      const near = at(x, y + 1) ?? at(x, y - 1) ?? at(x - 1, y) ?? at(x + 1, y)
      const color = at(x, y) ?? (near && darken(near))
      return color ? [[left + x, top + y, color]] : []
    }),
  )
}

function textWidth(font, text, gap) {
  return [...text].reduce((width, letter) => width + font[letter][0].length + gap, -gap)
}

function textPixels(font, text, left, top, gap, color) {
  const pixels = []
  for (const letter of text) {
    font[letter].forEach((row, y) => [...row].forEach((dot, x) => dot === '#' && pixels.push([left + x, top + y, color])))
    left += font[letter][0].length + gap
  }
  return pixels
}

/** A square with stepped corners, like the game's pills. */
function badgePixels(size, color) {
  const inset = [4, 2, 1, 1]
  const pixels = []
  for (let y = 0; y < size; y++) {
    const cut = inset[Math.min(y, size - 1 - y)] ?? 0
    for (let x = cut; x < size - cut; x++) pixels.push([x, y, color])
  }
  return pixels
}

/** One path per color, with runs of pixels merged, so the SVG stays small and has no seams. */
function toSvg(width, height, pixels) {
  const grid = new Map(pixels.map(([x, y, color]) => [y * width + x, color]))
  const paths = new Map()
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; ) {
      const color = grid.get(y * width + x)
      let end = x + 1
      while (end < width && grid.get(y * width + end) === color) end++
      if (color) paths.set(color, `${paths.get(color) ?? ''}M${x} ${y}h${end - x}v1h-${end - x}z`)
      x = end
    }
  }
  const body = [...paths].map(([color, d]) => `<path fill="${color}" d="${d}"/>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges" role="img"><title>Gatito Pirata Technologies</title>${body}</svg>\n`
}

/** Writes only a PNG, for images the website serves as they are. */
function savePng(path, width, height, pixels, scale) {
  execFileSync('rsvg-convert', ['-w', width * scale, '-h', height * scale, '-o', path], { input: toSvg(width, height, pixels) })
}

function fill(width, height, color) {
  return Array.from({ length: width * height }, (_, i) => [i % width, Math.floor(i / width), color])
}

/** The 1200×630 link preview, drawn at 120×63, with the sweater's stitches along the bottom. */
function previewPixels() {
  const [width, logo] = lockup(CREAM, GOLD)
  const left = Math.round((120 - width) / 2)
  const stitches = Array.from({ length: 40 }, (_, i) => [[i * 3 + 1, 57, CREAM], [i * 3 + 1, 58, CREAM]]).flat()
  return [
    ...fill(120, 63, TEAL),
    ...logo.map(([x, y, color]) => [x + left, y + 13, color]),
    ...stitches,
  ]
}

function save(name, width, height, pixels, scales) {
  writeFileSync(`${name}.svg`, toSvg(width, height, pixels))
  for (const scale of scales) {
    const suffix = scales.length > 1 ? `-${width * scale}` : ''
    execFileSync('rsvg-convert', ['-w', width * scale, '-h', height * scale, `${name}.svg`, '-o', `${name}${suffix}.png`])
  }
}

function lockup(textColor, subtitleColor) {
  const left = 37
  const widths = [textWidth(BIG, 'GATITO', 2), textWidth(BIG, 'PIRATA', 2), textWidth(SMALL, 'TECHNOLOGIES', 1)]
  return [
    left + Math.max(...widths) + 1,
    [
      ...spritePixels(CAT),
      ...textPixels(BIG, 'GATITO', left, 3, 2, textColor),
      ...textPixels(BIG, 'PIRATA', left, 14, 2, textColor),
      ...textPixels(SMALL, 'TECHNOLOGIES', left, 26, 1, subtitleColor),
    ],
  ]
}

process.chdir(import.meta.dirname ?? new URL('.', import.meta.url).pathname)
save('gatito-pirata-mark', 32, 32, spritePixels(CAT), [32])
save('gatito-pirata-icon', 40, 40, [...badgePixels(40, GOLD), ...spritePixels(CAT, 4, 8)], [25])
save('gatito-pirata-favicon', 16, 16, spritePixels(MINI), [1, 2, 4])
for (const [name, text, subtitle] of [['logo', TEAL, '#c4452f'], ['logo-on-dark', CREAM, GOLD]]) {
  const [width, pixels] = lockup(text, subtitle)
  save(`gatito-pirata-${name}`, width, 32, pixels, [20])
}
savePng('../assets/images/link-preview.png', 120, 63, previewPixels(), 10)
// iOS rounds the corners itself, so this one is a full square.
savePng('../assets/images/apple-touch-icon.png', 36, 36, [...fill(36, 36, GOLD), ...spritePixels(CAT, 2, 4)], 5)
