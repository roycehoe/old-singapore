// Paying. The machine shows a QR code on its own display, and the lamps on its tap pad report on the card, as Adyen's readers do.

// A QR code of version 6 with error correction level Q, which is 41 squares wide and holds 74 letters.
// A real NETS code on a NETS terminal is the same version and level. Its bytes are split into four blocks.
const QR = { size: 41, data: 76, check: 24, blocks: 4 }
const QR_FORMAT = "011010101011111" // level Q, mask 0

// The check bytes are the remainder of a division in the field the QR standard uses.
const timesTwo = (n) => (n << 1) ^ (n > 127 ? 285 : 0)
function multiply(a, b) {
  let product = 0
  for (let bit = 7; bit >= 0; bit--) product = timesTwo(product) ^ ((b >> bit) & 1 ? a : 0)
  return product
}
function checkBytes(data) {
  let divisor = [1]
  for (let n = 0, root = 1; n < QR.check; n++, root = timesTwo(root)) {
    const shorter = divisor
    divisor = [...shorter, 0].map((value, at) => value ^ (at ? multiply(shorter[at - 1], root) : 0))
  }
  const rest = [...data, ...Array(QR.check).fill(0)]
  for (let at = 0; at < data.length; at++) {
    const lead = rest[at]
    divisor.forEach((value, step) => (rest[at + step] ^= multiply(value, lead)))
  }
  return rest.slice(data.length)
}

// Returns rows of 0 and 1, where 1 is black.
function makeQr(text) {
  const asBits = (value, length) => value.toString(2).padStart(length, "0")
  const start = asBits(4, 4) + asBits(text.length, 8) + [...text].map((letter) => asBits(letter.charCodeAt(0), 8)).join("") + "0000"
  const data = start.match(/.{8}/g).map((byte) => parseInt(byte, 2))
  if (data.length > QR.data) throw new Error(`"${text}" is too long for the QR code`)
  for (let n = 0; data.length < QR.data; n++) data.push(n % 2 ? 17 : 236)
  const length = QR.data / QR.blocks
  const blocks = Array.from({ length: QR.blocks }, (_, n) => data.slice(n * length, (n + 1) * length))
  // The first byte of every block comes first, then every second byte, and the check bytes follow the same way.
  const takeTurns = (lists) => lists[0].flatMap((_, at) => lists.map((list) => list[at]))
  const bits = [...takeTurns(blocks), ...takeTurns(blocks.map(checkBytes))].map((byte) => asBits(byte, 8)).join("")

  const { size } = QR
  const grid = Array.from({ length: size }, () => Array(size).fill(null))
  // The square marks are rings round a middle: ring 0 is the middle, and the rest count outwards.
  const mark = (row, column, rings, white) => {
    for (let y = -rings; y <= rings; y++)
      for (let x = -rings; x <= rings; x++)
        if (grid[row + y]?.[column + x] !== undefined) grid[row + y][column + x] = Number(!white.includes(Math.max(Math.abs(x), Math.abs(y))))
  }
  mark(3, 3, 4, [2, 4])
  mark(3, size - 4, 4, [2, 4])
  mark(size - 4, 3, 4, [2, 4])
  mark(size - 7, size - 7, 2, [1])
  for (let at = 8; at < size - 8; at++) grid[6][at] = grid[at][6] = (at + 1) % 2
  // The format is written twice: round the top left mark, and split between the other two.
  ;[...QR_FORMAT].map(Number).forEach((bit, at) => {
    if (at < 8) grid[8][at < 6 ? at : at + 1] = bit
    else grid[at === 8 ? 7 : 14 - at][8] = bit
    if (at < 7) grid[size - 1 - at][8] = bit
    else grid[8][size - 15 + at] = bit
  })
  grid[size - 8][8] = 1

  // The letters run up and down in columns two wide, from the bottom right.
  let next = 0
  let isUp = true
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--
    for (let step = 0; step < size; step++) {
      const y = isUp ? size - 1 - step : step
      for (const x of [right, right - 1]) if (grid[y][x] === null) grid[y][x] = Number(bits[next++] ?? 0) ^ Number((x + y) % 2 === 0)
    }
    isUp = !isUp
  }
  return grid
}

const codeNow = () => makeQr(`Ticket ${queueNumber} $${asDollars(total())} Not a payment`)
const isPayable = () => isReady() && !hasPaid

// The first lamp blinks while the reader waits and stays on when a card can be tapped. All four mean a card was read.
function showPad() {
  $(".pad").dataset.state = hasReadCard ? "read" : isPayable() ? "ready" : "waiting"
  $(".code").hidden = !isPayable()
  $(".purse").classList.toggle("ready", isPayable())
}
