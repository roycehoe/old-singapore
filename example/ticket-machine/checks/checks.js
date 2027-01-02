// Plays the machine and lists what passed. Run by check.sh.
;(async () => {
  const all = (s) => [...document.querySelectorAll(s)]
  const q = (s) => document.querySelector(s)
  const out = []
  const ok = (name, got, want) => out.push((JSON.stringify(got) === JSON.stringify(want) ? "pass " : "FAIL ") + name + " " + JSON.stringify(got))
  const settle = () => document.getAnimations().forEach((a) => a.effect.getComputedTiming().endTime < Infinity && a.finish())
  const W = (ms) => new Promise((r) => setTimeout(r, ms))
  const keys = () => all(".panel button.item")
  const B = (t, kind = "") => keys().find((e) => e.item.name === t && (!kind || e.item.kind === kind)).click()
  const names = (f) => keys().filter(f).map((e) => e.item.name)
  const on = () => names((e) => e.classList.contains("chosen"))
  const red = (kind) => names((e) => e.classList.contains("open") && e.item.kind === kind)
  const kinds = () => [...new Set(all(".panel button.open").map((e) => e.item.kind))]
  const said = () => q(".order").textContent.split("\n")
  const due = () => q(".credit").getAttribute("aria-label").split(" ")[0]
  const state = () => q(".pad").dataset.state
  const lights = () => [...document.querySelectorAll(".lamps i")].map((lamp) => { const look = getComputedStyle(lamp); return look.backgroundImage === "none" ? "dark" : look.animationName === "blink" ? "blinking" : "on" })
  const shown = () => [...(q(".code").hidden ? [] : ["qr"]), ...(said().some((line) => line.startsWith("Paid")) ? ["paid"] : [])]
  const dots = () => q(".screen canvas").toDataURL()
  const tickets = () => all(".paper .ticket").length
  const lines = () => [...(all(".paper .ticket").at(-1)?.querySelectorAll(".said") ?? [])].map((e) => [...e.children].map((c) => c.textContent).join(" ").trim()).filter((t) => !/\d\d:\d\d$/.test(t))
  const gaps = () => [...all(".paper .ticket").at(-1).children].slice(1).map((e) => e.children.length)
  const calm = () => q(".screen").classList.remove("ask")
  const flash = () => q(".screen").classList.contains("ask")
  // pays and stops while the ticket is printing; PAY also lets it drop
  const HOLD = async (thing) => { q(thing).click(); await W(60); settle(); await W(60) }
  const PAY = async (thing) => { await HOLD(thing); settle(); await W(60) }
  const inside = (e, box) => { const a = e.getBoundingClientRect(), b = box.getBoundingClientRect(); return a.left >= b.left - 0.5 && a.right <= b.right + 0.5 && a.top >= b.top - 0.5 && a.bottom <= b.bottom + 0.5 }
  const WHERE = MENUS[0].steps.at(-1).prompt.replace("\n", " ")
  try {
    BREAK_HERE
    ok("steps in order", all(".strip").map((e) => e.textContent), ["1Mains", "2Noodles", "3Customise", "4Sides", "5Where"])
    ok("nothing for coins, no tape, no added terminal, one print button", [all(".name-plate,.coin,.coins,.slot,.cup,.tape,.terminal,.mount").length, document.body.innerText.includes("Insert"), /^Ticket$/m.test(q(".machine").innerText), all(".go").length, document.body.innerText.includes("Print ticket")], [0, false, false, 0, false])
    ok("starts on bowls and sides with the terminal waiting", [kinds(), said(), state(), shown(), due()], [["bowl", "side-dish"], ["Please select your order"], "waiting", [], "0.00"])
    for (const thing of [".phone", ".card"]) { calm(); await PAY(thing); ok(thing + " too early only points at the display", [flash(), tickets(), state()], [true, 0, "waiting"]) }
    calm(); B("Liver"); ok("a dark button points at the display", [flash(), on()], [true, []])
    B("Bak chor mee"); ok("bowl", [said(), state(), due()], [["Bak chor mee", "Choose noodles"], "waiting", "5.00"])
    B("Mee kia", "dry"); ok("noodles", [said(), state(), red("add").length], [["Bak chor mee", "Mee kia dry", "Anything else?", WHERE], "waiting", 8])
    B("Liver"); B("× 3"); B("Seaweed soup"); ok("still nothing to pay before step 5", [state(), due()], ["waiting", "12.00"])
    await PAY(".phone"); ok("no ticket before step 5", tickets(), 0)
    ok("the first light blinks while the machine waits", lights(), ["blinking", "dark", "dark", "dark"])
    B("Take away"); ok("step 5 brings up the QR code", [state(), shown(), said().at(-1), due(), q(".purse").classList.contains("ready")], ["ready", ["qr"], "Scan or tap", "12.00", true])
    ok("the first light stays on when a card can be tapped", lights(), ["on", "dark", "dark", "dark"])
    const codeText = () => JSON.stringify(codeNow()), first = codeText(), drawn = dots(); B("Lard"); ok("an extra after that changes the QR code and the price", [codeText() !== first && dots() !== drawn, due()], [true, "13.00"]); B("Lard"); ok("and taking it off changes both back", [codeText() === first && dots() === drawn, due()], [true, "12.00"])
    q(".pad").click(); ok("pressing the pad lifts the phone and card", [q(".phone").getAnimations().length > 0, q(".card").getAnimations().length > 0, state()], [true, true, "ready"])
    B("Take away"); ok("step 5 off takes the QR code away", [state(), shown()], ["waiting", []]); B("Eat in")
    q(".code").scrollIntoView({ block: "center" }); q(".phone").click(); await W(60); const flight = q(".phone").getAnimations().at(-1); flight.pause(); flight.currentTime = 700; const at = q(".phone").getBoundingClientRect(); ok("the phone is held in front of the QR code", [document.elementFromPoint(at.left + 19, at.top + 36)?.closest("button")?.className, Math.abs(at.left + at.width / 2 - q(".code").getBoundingClientRect().left - q(".code").offsetWidth / 2) < 1], ["phone", true]); flight.play(); B("Fishball", "bowl"); q(".return").click(); q(".card").click(); ok("nothing changes the order during the scan", [on().includes("Bak chor mee"), on().length, tickets()], [true, 5, 0]); settle(); await W(60)
    ok("the scan pays and the ticket starts by itself", [tickets(), state(), shown(), due(), said().at(-1), q(".return").classList.contains("open"), kinds()], [1, "waiting", ["paid"], "0.00", "Printing your ticket", false, []])
    const kept = said().length; B("Lard"); B("Liver"); q(".return").click(); q(".card").click(); q(".paper").click(); ok("nothing can be changed, paid again or pulled out while it prints", [said().length === kept, tickets(), q(".hand").hidden], [true, 1, true])
    ok("a scanned QR code leaves the first light blinking", lights(), ["blinking", "dark", "dark", "dark"])
    settle(); await W(60); ok("one ticket drops and the machine starts again", [tickets(), lines(), gaps(), state(), shown(), on(), due(), said()], [1, ["Bak chor mee 5.00", "Mee kia dry", "Eat in", "Add liver × 3 3.00", "Seaweed soup 4.00", "Total 12.00"], [3, 1, 1, 2], "waiting", [], [], "0.00", ["Please select your order"]])
    ok("the ticket has no picture", [all(".ticket .picture,.ticket .grid").length, q("style").textContent.includes("--dragon:")], [0, false])
    B("Fried sole fish"); B("× 2"); B("Eat in"); await PAY(".card"); ok("the card pays for sides alone", [tickets(), lines(), gaps()], [2, ["Eat in", "Fried sole fish × 2 8.00"], [1, 1, 1]])
    B("Dumpling", "bowl"); q(".return").click(); ok("cancel clears", [on(), due(), said()], [[], "0.00", ["Please select your order"]])
    q(".paper").click(); const h = q(".hand").getBoundingClientRect(); ok("both tickets come out together", [all(".hand .ticket").length, h.left >= 0, h.right <= innerWidth], [2, true, true]); q(".hand").click(); settle(); await W(60)
    for (const e of keys()) { if (!isOpen(e.item)) continue; const before = JSON.stringify([...order].map(([i, n]) => i.name + n)); e.click(); e.click(); if (JSON.stringify([...order].map(([i, n]) => i.name + n)) !== before) out.push("FAIL stays on " + e.item.name) } ok("every button comes off when pressed again", on(), [])
    B("Bak chor mee"); B("Mee pok", "dry"); const lie = []; for (const e of keys()) { const lit = e.classList.contains("open"); if (e.classList.contains("chosen")) continue; const was = new Map(order), wasLast = last; e.click(); if (lit !== e.classList.contains("chosen")) lie.push(e.item.name); order = was; last = wasLast; show() } ok("a red lamp always means it can be pressed", lie, [])
    for (const t of ["Meatball", "Liver", "Lard", "Noodles", "Mushroom", "Dumpling"]) { B(t, "add"); B("× 3") } for (const t of ["Large", "Less chilli", "No vinegar", "Fried sole fish", "Seaweed soup", "Eat in"]) B(t)
    ok("no line runs off the display", screenPages().flat().filter((line) => line.length > LCD.columns), [])
    const seen = new Set(); for (let n = 0; n < 12; n++) { seen.add(page); await W(1100) } ok("a long order turns over by itself and can be paid", [seen.size > 1, state(), due()], [true, "ready", "33.00"]); await HOLD(".card"); document.getAnimations().filter((a) => a.animationName === "lamp").forEach((a) => a.finish()); ok("a tapped card lights all four while it prints", [state(), lights()], ["read", ["on", "on", "on", "on"]]); settle(); await W(60); ok("requests are in brackets, paid sizes are not", lines().filter((t) => /chilli|vinegar|Large/.test(t)), ["Large 2.00", "(Less chilli)", "(No vinegar)"]); ok("and prints, and the lights go back to waiting", [tickets(), lines().length, state()], [1, 15, "waiting"])
    for (const t of ["Kway teow", "Bee hoon"]) { B("Bak chor mee"); B(t, "soup"); B("Eat in"); await PAY(".phone") } ok("no name runs off the paper", all(".ticket .said").filter((e) => e.scrollWidth > e.clientWidth || e.firstChild.getBoundingClientRect().left < e.closest(".ticket").getBoundingClientRect().left).length, 0)
    B("Fishball", "bowl"); B("Mee pok", "dry"); B("Eat in")
ok("QR code stays inside the display", inside(q(".code"), q(".screen canvas")), true)
    { const box = q(".code").getBoundingClientRect(), lcd = q(".screen canvas").getBoundingClientRect(), dot = lcd.width / (LCD.columns * 6 - 1), wide = codeNow().length * CODE.square; ok("the phone aims at the spot where the QR code is drawn", [box.left - lcd.left - ((LCD.columns * 6 - 1 - wide) >> 1) * dot, box.top - lcd.top - CODE.top * dot, box.width - wide * dot].every((off) => Math.abs(off) <= 1), true) }
    const lit = (x, y) => q(".screen canvas").getContext("2d").getImageData(x, y, 1, 1).data.join(), unit = q(".screen canvas").width / (LCD.columns * 6 - 1), edge = (LCD.columns * 6 - 1 - codeNow().length * CODE.square) / 2 | 0
    ok("every square of the QR code is drawn where the phone looks", codeNow().every((row, y) => row.every((isBlack, x) => (lit((edge + x * CODE.square) * unit, (CODE.top + y * CODE.square) * unit) === lit(edge * unit, CODE.top * unit)) === Boolean(isBlack))), true)
    ok("nothing wider than the page", [document.documentElement.scrollWidth <= innerWidth, q(".pad").getBoundingClientRect().right <= innerWidth], [true, true])
    ok("the display stays in its window", q(".screen").scrollWidth <= q(".screen").clientWidth, true)
    ok("blanks cannot be pressed", all(".blank").filter((e) => e.matches("button")).length, 0)
    const wide = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width }
    ok("no label cut off", all("button .slip").filter((e) => Math.max(...[...e.children].map(wide)) > e.clientWidth - 1).map((e) => e.textContent), [])
    TEST_SHOP
    load(MENUS[0]); B("Laksa"); B("Udon", "soup"); B("Otah"); B("Take away"); await PAY(".card"); ok("a busy shop fits the same machine and sells", lines(), ["Laksa 3.00", "Udon soup", "Take away", "Otah 2.00", "Total 5.00"])
  } catch (e) { out.push("FAIL " + e.stack) }
  document.documentElement.innerHTML = "<pre>" + out.join("\n") + "</pre>"
})()
