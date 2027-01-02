const $ = (selector) => document.querySelector(selector)
const make = (tag, className, text = "") => Object.assign(document.createElement(tag), { className, textContent: text })
const asDollars = (cents) => (cents / 100).toFixed(2)
const PAGE_TIME = 2200
const PHONE_COLUMNS = 4
const CODE_LINES = 7 // how many lines the QR code takes up on the display
const PRINTING = "Printing\nyour ticket"
const CLOSE_UP = 14 // letter size of a ticket in the hand

let menu
let queueNumber = 6507
let page = 0
let turning
let order = new Map() // what the display shows and no ticket has yet, each with how many
let isPaying = false // the phone or the card is being held up
let hasPaid = false // the order is paid for and its ticket is printing
let hasReadCard = false // it was paid by tapping a card, not by scanning the QR code
let last = null // the side or add-on that "× 2" and "× 3" work on

const chosenIn = (step) => step.slips.find((item) => order.has(item))
const isFood = (item) => item.step.food
const isAbout = (item) => !item.needs || [...order.keys()].some((other) => other.has?.includes(item.needs))
// A step that takes one choice keeps only the last one pressed, and Large takes the place of Medium.
const clashes = (item, other) => item !== other && ((item.step.one && item.step === other.step) || (item.oneOf && item.oneOf === other.oneOf))
const priceOf = (item, count) => (item.price ?? 0) * count
const sum = (entries) => entries.reduce((cents, [item, count]) => cents + priceOf(item, count), 0)
const total = () => sum([...order])

// What a step waits for: another step by name, or "food", which is anything to eat.
function hasGround(step) {
  if (!step.after) return true
  if (step.after === "food") return [...order.keys()].some(isFood)
  return Boolean(chosenIn(menu.steps.find((other) => other.name === step.after)))
}
const isMissing = (step) => Boolean(step.prompt) && hasGround(step) && !chosenIn(step)
const isReached = (step) => hasGround(step) && !menu.steps.slice(0, menu.steps.indexOf(step)).some(isMissing)
const isReady = () => order.size > 0 && !menu.steps.some(isMissing)

// Each button has two lamps. Green is for what you chose. Red is for what you can press next.
const isChosen = (item) => order.has(item) || (Boolean(item.times) && order.get(last) === item.times)
const fitsOrder = (item) => (item.times ? order.has(last) : isReached(item.step) && isAbout(item))
const isOpen = (item) => !hasPaid && !isChosen(item) && fitsOrder(item)

const prompt = () => (hasPaid ? PRINTING : order.size ? (menu.steps.find(isMissing)?.prompt ?? "Scan or tap") : menu.prompt)

// The bowl and its noodles head the display and the ticket. An order of sides alone has no heading.
const heading = () => menu.steps.filter((step) => step.one && step.food).map(chosenIn).filter(Boolean)

// Breaks a line that is too long for the display between words, and wherever the text asks for a new line.
const wrap = (text) => text.split("\n").flatMap((part) => part.split(" ").reduce((lines, word) => {
  const longer = `${lines.at(-1)} ${word}`.trim()
  return longer.length > LCD.columns ? [...lines, word] : [...lines.slice(0, -1), longer]
}, [""]))
function counted(name, count) {
  const lines = wrap(name)
  if (count < 2) return lines
  const end = lines.at(-1).length + 3 > LCD.columns ? "" : lines.pop()
  return [...lines, spread(end, `x${count}`)]
}

// What the display says. Only what was chosen and how many, because a line has no room for each price.
// The last line always says what to do next.
function screenPages() {
  const top = heading().map((item) => (item.note ? `${item.name} ${item.note}` : item.name))
  const code = isPayable() ? CODE_LINES : 0
  const bottom = [...Array(code).fill(""), ...(hasPaid ? [spread("Paid", asDollars(total()))] : []), ...(code ? [] : [""]), ...wrap(prompt())]
  const room = LCD.rows - top.length - bottom.length
  const rows = sortedExtras().flatMap(([item, count]) => counted(item.name, count))
  if (order.size && !rows.length && menu.steps.some((step) => !step.one && isReached(step))) rows.push("", "Anything else?")
  const pages = []
  do pages.push([...top, ...Array.from({ length: room }, () => rows.shift() ?? ""), ...bottom])
  while (rows.length)
  return pages
}

// An order too long for the display turns over by itself, as there is nothing on it to press.
function showScreen(changed) {
  const pages = screenPages()
  const at = changed ? pages.findIndex((page) => page.some((line, row) => row >= heading().length && line.startsWith(wrap(changed.name)[0]))) : 0
  page = Math.max(0, at)
  clearInterval(turning)
  const draw = () => drawLcd($(".screen canvas"), pages[page], isPayable() && codeNow())
  if (pages.length > 1)
    turning = setInterval(() => {
      page = (page + 1) % pages.length
      draw()
    }, PAGE_TIME)
  draw()
  const foot = wrap(prompt()).length
  $(".order").textContent = [...new Set(pages.flatMap((page) => page.slice(0, -foot))), prompt()].filter(Boolean).map((line) => line.trim().replace(/\s+/g, " ")).join("\n")
}

function showLights() {
  drawMoney($(".credit"), hasPaid ? 0 : total())
  for (const button of document.querySelectorAll(".panel button.item")) {
    button.classList.toggle("open", isOpen(button.item))
    button.classList.toggle("chosen", isChosen(button.item))
    button.setAttribute("aria-disabled", hasPaid || (!isChosen(button.item) && !fitsOrder(button.item)))
    button.setAttribute("aria-pressed", isChosen(button.item))
  }
  $(".return").classList.toggle("open", order.size > 0 && !hasPaid)
  $(".return").setAttribute("aria-disabled", hasPaid)
}

function show(changed) {
  showScreen(changed)
  showLights()
  showPad()
}

// In the order of the steps, except that Eat in or Take away comes first, because the kitchen needs to know before it starts.
function sortedExtras() {
  const slips = [...menu.steps].sort((a, b) => Boolean(b.one) - Boolean(a.one)).flatMap((step) => step.slips)
  const top = heading()
  return [...order].filter(([item]) => !top.includes(item)).sort(([a], [b]) => slips.indexOf(a) - slips.indexOf(b))
}

// Anything pressed too early points at the display, which says what to do next.
function nudge() {
  $(".screen").classList.remove("ask")
  void $(".screen").offsetWidth
  $(".screen").classList.add("ask")
}

// Any button pressed again comes off. Whatever hung on it comes off too, such as the noodles when their bowl goes.
function press(item) {
  if (isPaying) return
  if (hasPaid || (!isOpen(item) && !isChosen(item))) return nudge()
  if (item.times) order.set(last, isChosen(item) ? 1 : item.times)
  else if (isChosen(item)) order.delete(item)
  else {
    for (const other of order.keys()) if (clashes(item, other)) order.delete(other)
    order.set(item, 1)
    if (item.many) last = item
  }
  for (const step of menu.steps) for (const other of step.slips) if (other && order.has(other) && !(hasGround(step) && isAbout(other))) order.delete(other)
  show(item.times ? last : item)
}

// The ticket is laid out like a Channel 5 programme card from 1984: centred capitals, no lines, and brackets round what to leave out.
// A blank line separates the bowl, its extras, the sides and the total.
function makeTicket() {
  const now = new Date()
  const top = heading()
  const extras = sortedExtras()
  const [where, asked, sides] = [["where"], ["add", "ask"], ["side-dish"]].map((kinds) => extras.filter(([item]) => kinds.includes(item.kind)))
  const hasManyPrices = [...order].filter(([item]) => item.price).length > 1
  const ticket = make("div", "ticket")
  ticket.append(make("p", "no", String(queueNumber++)))
  for (const part of [
    [...top.map((item) => [`${item.name} ${item.note ?? ""}`.trim(), priceOf(item, 1)]), ...where.map(lineFor)],
    asked.map(lineFor),
    sides.map(lineFor),
    [...(hasManyPrices ? [["Total", total()]] : []), [now.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })]],
  ]) {
    if (part.length) ticket.append(make("div", "part"))
    for (const [words, end] of part) {
      const line = make("p", "said")
      line.append(make("span", "", words))
      if (end) line.append(make("span", "", typeof end === "number" ? asDollars(end) : end))
      ticket.lastChild.append(line)
    }
  }
  $(".paper").append(ticket)
  return ticket
}

function lineFor([item, count]) {
  const name = item.kind === "add" ? `Add ${item.name.toLowerCase()}` : item.name
  const words = count > 1 ? `${name} × ${count}` : name
  return [item.kind === "ask" && !item.price ? `(${words})` : words, priceOf(item, count)]
}

// Runs by itself once the order is paid. The ticket is fed down from the slot at the back, cut, and lands on any ticket still lying in the chute.
async function print() {
  $(".paper").hidden = false
  const ticket = makeTicket()
  const length = ticket.offsetHeight
  const lean = `rotate(${(queueNumber % 3) - 1}deg)`
  ticket.style.transform = lean
  await ticket.animate([{ transform: `translateY(${-length}px)`, easing: `steps(${Math.ceil(length / 5)})` }, { transform: "translateY(-16px)", offset: 0.88, easing: "ease-in" }, { transform: lean }], { delay: 500, fill: "backwards", duration: 400 + length * 3.5 }).finished
  hasPaid = false
  hasReadCard = false
  order.clear()
  show()
}

// Once it has dropped, the ticket can be torn off. It comes up close so it can be read. The next click hands it over.
function tearOff() {
  if (hasPaid) return
  const hand = $(".hand")
  const window = $(".printer").getBoundingClientRect()
  hand.replaceChildren(...$(".paper").children)
  for (const ticket of hand.children) ticket.style.transform = ""
  $(".paper").hidden = true
  hand.hidden = false
  hand.style.fontSize = `${CLOSE_UP}px`
  const room = { width: $("main").offsetWidth - 24, height: $("main").offsetHeight - 24 }
  hand.style.fontSize = `${CLOSE_UP * Math.min(1, room.width / hand.offsetWidth, room.height / hand.offsetHeight)}px`
  const middle = window.top + window.height / 2 - hand.offsetHeight / 2
  hand.style.top = `${Math.max(12, Math.min(middle, room.height + 12 - hand.offsetHeight))}px`
  hand.animate([{ transform: "translate(-50%,40px) scale(.58)" }, {}], { duration: 260, easing: "ease-out" })
  hand.focus({ preventScroll: true })
}

// The uncle punches it, as the bus conductor did, and takes it.
function handOver() {
  const hand = $(".hand")
  if (hand.classList.contains("punched")) return
  hand.classList.add("punched")
  hand.animate([{}, { transform: "translate(-50%,0)", offset: 0.55 }, { transform: "translate(-50%,-60px)", opacity: 0 }], { duration: 700, easing: "ease-in" }).finished.then(() => {
    hand.classList.remove("punched")
    hand.hidden = true
    hand.replaceChildren()
  })
}

// Holds the phone or the card up to the machine. Once it is paid the order cannot change, and the ticket prints.
async function pay(thing) {
  if (isPaying) return
  if (hasPaid || !isReady()) return nudge()
  isPaying = true
  $(".purse").classList.add("paying")
  const from = thing.getBoundingClientRect()
  const to = $(thing.matches(".phone") ? ".code" : ".mark").getBoundingClientRect()
  const across = to.left + to.width / 2 - from.left - from.width / 2
  const up = to.top + to.height / 2 - from.top - from.height / 2
  const there = `translate(${across}px,${up}px)`
  const isStill = matchMedia("(prefers-reduced-motion:reduce)").matches
  await thing.animate([{}, { transform: there, offset: 0.45 }, { transform: there }], { duration: isStill ? 1 : 1000, easing: "ease-in-out" }).finished
  thing.animate([{ transform: there }, {}], { duration: isStill ? 1 : 350, easing: "ease-out" }).finished.then(() => $(".purse").classList.remove("paying"))
  isPaying = false
  hasPaid = true
  hasReadCard = thing.matches(".card")
  show()
  print()
}

function cancel() {
  if (isPaying) return
  if (hasPaid) return nudge()
  order.clear()
  show()
}

// A button is a clear plastic cap with a slip of printed paper tucked behind it. Slips are cut and slotted by hand, so none sits quite square.
function makeButton(item, at) {
  const slip = make("span", "slip")
  slip.style.setProperty("--tilt", `${((at * 37) % 11 - 5) / 9}deg`)
  slip.style.setProperty("--slide", `${((at * 53) % 7 - 3) / 6}px`)
  const led = make("span", "led")
  if (!item) {
    const blank = make("div", "item blank")
    blank.append(slip, led)
    return blank
  }
  const button = make("button", `item ${item.kind}`)
  // `tail` is the end of a long name, which goes on the line with the price.
  // What is added to a bowl shows a plus, so "Noodles +0.50" is not taken for a bowl of noodles.
  const isExtra = item.kind === "add" || item.kind === "ask"
  const price = item.price && (isExtra ? "+" : "") + asDollars(item.price)
  const foot = [item.tail, item.note, price].filter(Boolean).join(" ")
  slip.append(make("b", "", item.tail ? item.name.slice(0, -item.tail.length - 1) : item.name), make("i", "", foot))
  button.setAttribute("aria-label", [item.name, item.note, price].filter(Boolean).join(", "))
  button.append(slip, led)
  button.item = item
  button.onclick = () => press(item)
  return button
}

function makeStep(step, at) {
  const box = make("div", "step")
  box.setAttribute("role", "group")
  box.setAttribute("aria-label", step.name)
  const strip = make("h2", "strip", step.name)
  strip.prepend(make("b", "", at + 1))
  const buttons = make("div", "buttons")
  buttons.append(...step.slips.map(makeButton))
  // A phone folds a wide row in two, and leaves out a half with nothing in it.
  step.slips.forEach((slip, at) => {
    const half = at - (at % PHONE_COLUMNS)
    if (step.slips.slice(half, half + PHONE_COLUMNS).every((other) => !other)) buttons.children[at].classList.add("bare")
  })
  box.append(strip, buttons)
  return box
}

function load(nextMenu) {
  menu = fitMenu(nextMenu)
  order.clear()
  $(".paper").replaceChildren()
  $(".paper").hidden = true
  $(".sign").textContent = menu.sign
  const spare = make("div", "buttons spare")
  spare.append(...menu.spare.map(makeButton))
  $(".panel").style.setProperty("--columns", CABINET.columns)
  $(".panel").replaceChildren(...menu.steps.map(makeStep), spare)
  for (const stall of $(".stalls").children) stall.setAttribute("aria-pressed", stall.textContent === menu.stall)
  show()
  tellHeight()
}

function tellHeight() {
  parent.postMessage({ osHeight: document.body.offsetHeight }, "*")
}

if (MENUS.length > 1)
  $(".stalls").append(...MENUS.map((each) => {
    const button = make("button", "", each.stall)
    button.onclick = () => load(each)
    return button
  }))
for (const thing of $(".purse").children) thing.onclick = () => pay(thing)
$(".return").onclick = cancel
// The pad is not a button, so pressing it points at the phone and the card.
$(".pad").onclick = () => {
  for (const thing of $(".purse.ready")?.children ?? []) thing.animate([{}, { transform: "translateY(-9px)", offset: 0.4 }, {}], { duration: 500, easing: "ease-out" })
}
$(".paper").onclick = tearOff
$(".hand").onclick = handOver
addEventListener("resize", () => {
  tellHeight()
  showScreen()
})
document.fonts.ready.then(tellHeight)
load(MENUS[0])
