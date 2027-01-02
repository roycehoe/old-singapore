// The two displays. Neither can be touched, and neither draws anything finer than a 1983 part could.

// The order: one even grid of dots, 83 across and 124 down. It fits 14 letters by 14 lines, each letter 5 dots by 7.
const LCD = { columns: 14, rows: 14 }
// The QR code is drawn with the same dots, one for each of its squares, in the lines above the last one.
const CODE = { square: 1, top: 66 }
const GAP = 0.08 // the thin line between dots, 0.04 mm in every 0.52 mm on common 128 by 64 displays
const FIRST_LETTER = 32
// One byte a column, lowest bit at the top, from space to z.
const LETTERS =
  "0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649552250 0005030000 001C224100 0041221C00 14083E0814 08083E0808 0050300000 0808080808 0060600000 2010080402 " +
  "3E5149453E 00427F4000 4261514946 2141454B31 1814127F10 2745454539 3C4A494930 0171090503 3649494936 064949291E 0036360000 0056360000 0814224100 1414141414 0041221408 0201510906 " +
  "324979413E 7E1111117E 7F49494936 3E41414122 7F4141221C 7F49494941 7F09090901 3E4149497A 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F020C027F 7F0408107F 3E4141413E " +
  "7F09090906 3E4151215E 7F09192946 4649494931 01017F0101 3F4040403F 1F2040201F 3F4038403F 6314081463 0708700807 6151494543 007F414100 0204081020 0041417F00 0402010204 4040404040 " +
  "0001020400 2054545478 7F48444438 3844444420 384444487F 3854545418 087E090102 0C5252523E 7F08040478 00447D4000 2040443D00 7F10284400 00417F4000 7C04180478 7C08040478 3844444438 " +
  "7C14141408 081414187C 7C08040408 4854545420 043F444020 3C4040207C 1C2040201C 3C4030403C 4428102844 0C5050503C 4464544C44"
const glyphs = LETTERS.split(" ").map((glyph) => glyph.match(/../g).map((column) => parseInt(column, 16)))

function drawLcd(canvas, lines, code) {
  const dot = Math.round(getComputedStyle(canvas).getPropertyValue("--dot") * devicePixelRatio)
  const [wide, high] = [LCD.columns * 6 - 1, LCD.rows * 9 - 2]
  canvas.width = wide * dot
  canvas.height = high * dot
  const pen = canvas.getContext("2d")
  const style = getComputedStyle(canvas)
  const gap = dot * GAP
  const left = code && (wide - code.length * CODE.square) >> 1
  const isInk = (x, y) => {
    const square = code && code[Math.floor((y - CODE.top) / CODE.square)]
    if (square) return square[Math.floor((x - left) / CODE.square)]
    const letter = (lines[Math.floor(y / 9)] ?? "")[Math.floor(x / 6)] ?? " "
    return (glyphs[letter.charCodeAt(0) - FIRST_LETTER][x % 6] >> y % 9) & 1 && y % 9 < 7
  }
  for (let y = 0; y < high; y++)
    for (let x = 0; x < wide; x++) {
      pen.fillStyle = style.getPropertyValue(isInk(x, y) ? "--dot-on" : "--dot-off")
      pen.fillRect(x * dot, y * dot, dot - gap, dot - gap)
    }
}

const centred = (text) => " ".repeat((LCD.columns - text.length) >> 1) + text
const spread = (left, right) => left + right.padStart(LCD.columns - left.length)

// What there is to pay: seven segment lamps, four figures.
const SEGMENTS = { a: "3,1 15,1 12,4 6,4", b: "16,2 16,13 13,11.5 13,5", c: "16,15 16,26 13,23 13,16.5", d: "3,27 15,27 12,24 6,24", e: "2,15 2,26 5,23 5,16.5", f: "2,2 2,13 5,11.5 5,5", g: "3.5,14 5.5,12.5 12.5,12.5 14.5,14 12.5,15.5 5.5,15.5" }
const FIGURES = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcfgd"]

function drawMoney(box, cents) {
  const figures = (cents / 100).toFixed(2).padStart(5)
  let x = 0
  let shapes = ""
  for (const figure of figures) {
    if (figure === ".") {
      shapes += `<circle class="on" cx="${x - 0.5}" cy="26" r="1.7"/>`
      continue
    }
    for (const [name, points] of Object.entries(SEGMENTS)) shapes += `<polygon class="${FIGURES[figure]?.includes(name) ? "on" : ""}" transform="translate(${x})" points="${points}"/>`
    x += 21
  }
  box.innerHTML = `<svg viewBox="0 0 82 28" aria-hidden="true"><g transform="skewX(-5) translate(2)">${shapes}</g></svg>`
  box.setAttribute("aria-label", `${(cents / 100).toFixed(2)} dollars to pay`)
}
