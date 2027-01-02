// Dishes, noodles and sizes come from real stalls. Hill Street Tai Hwa (trevallog.com, 2022) has dry noodles, kway teow soup,
// meatball soup, seaweed soup and fried sole, each in three sizes, and a sign that ingredients added cost extra.
// Fishball and dumpling dishes and bee hoon are from Sixties Chaozhou, Li Na, Bang Bang and Tai Wah.
// Tai Wah on foodpanda calls the fish "Fried Sole Fish".
// Prices are what Singapore hawker stalls charge now for a small bowl, checked on 2 January 2027. prices.md has every figure behind them.
{
  const noodles = (kind) => ["Mee pok", "Mee kia", "Kway teow", "Bee hoon"].map((name) => ({ kind, name, note: kind, has: [kind] }))
  const side = (name, tail, price) => ({ kind: "side-dish", name, tail, price, many: true })
  const add = (name, oneOf) => ({ kind: "add", name, price: 100, many: true, oneOf })
  const ask = (name, rule = {}) => ({ kind: "ask", name, ...rule })
  const times = (times) => ({ kind: "ask", name: `× ${times}`, times })

  MENUS.push({
    stall: "Bak chor mee",
    sign: "Bak chor mee",
    prompt: "Please select your order",
    // The steps run from top to bottom, and each takes as many rows of buttons as it lists. An empty row is left blank.
    // `food` is something to eat. `one` takes a single choice, and a step with a `prompt` cannot be skipped once what it comes `after` is chosen.
    // Pressing a button again takes it off. `times` buttons set how many of the last one pressed, if it is marked `many`.
    // `needs` is what a request is about, so "No vinegar" stays dark for soup. Only one choice from each `oneOf` can go on a ticket.
    // `tail` is the end of a long name, printed beside the price.
    steps: [
      { name: "Mains", food: true, one: true, rows: [
        [{ kind: "bowl", name: "Bak chor mee", price: 500, has: ["liver"] }, { kind: "bowl", name: "Fishball", price: 450 }, { kind: "bowl", name: "Dumpling", price: 550 }],
      ] },
      { name: "Noodles", food: true, one: true, after: "Mains", prompt: "Choose noodles", rows: [noodles("dry"), noodles("soup")] },
      { name: "Customise", after: "Noodles", rows: [
        [add("Noodles"), add("Minced meat"), add("Mushroom"), add("Liver", "liver")],
        [add("Lard", "lard"), add("Meatball"), add("Fishball"), add("Dumpling")],
        [times(2), times(3), ask("Medium", { price: 100, oneOf: "size" }), ask("Large", { price: 200, oneOf: "size" })],
        [ask("Less chilli", { oneOf: "chilli" }), ask("No chilli", { oneOf: "chilli" }), ask("No vinegar", { needs: "dry" }), ask("No liver", { needs: "liver", oneOf: "liver" })],
        [ask("No lard", { oneOf: "lard" })],
      ] },
      { name: "Sides", food: true, rows: [[side("Meatball soup", "soup", 400), side("Fishball soup", "soup", 450), side("Dumpling soup", "soup", 550), side("Seaweed soup", "soup", 400)], [side("Fried sole fish", "fish", 400)]] },
      { name: "Where", one: true, after: "food", prompt: "Eat in or\ntake away?", rows: [[{ kind: "where", name: "Eat in" }, { kind: "where", name: "Take away" }]] },
    ],
  })
}
