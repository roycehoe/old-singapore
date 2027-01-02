{
  const many = (kind, names, rest = {}) => names.split(",").map((name) => ({ kind, name, ...rest }))
  MENUS.length = 0
  MENUS.push({ stall: "Test shop", sign: "Busy test shop", prompt: "Please select your order", steps: [
    { name: "Mains", food: true, one: true, rows: [many("bowl", "Prawn mee,Laksa,Mee rebus,Mee siam", { price: 300 }), many("bowl", "Lor mee,Ban mian,Mee soto,Yong tau foo", { price: 350 })] },
    { name: "Noodles", food: true, one: true, after: "Mains", prompt: "Choose noodles", rows: ["dry", "soup"].flatMap((kind) => [many(kind, "Yellow mee,Bee hoon,Mee pok,Udon", { note: kind })]) },
    { name: "Customise", after: "Noodles", rows: [many("add", "Egg,Prawn,Tau pok,Fishcake", { price: 50, many: true }), many("add", "Cockles,Pork,Crab,Squid", { price: 50, many: true }), many("ask", "No chilli,No garlic,Less salt,Less oil")] },
    { name: "Sides", food: true, rows: [many("side-dish", "Ngoh hiang,Otah,Tau kwa,Popiah", { price: 200, many: true }), many("side-dish", "Chwee kueh,Satay,Carrot cake,Achar", { price: 200, many: true })] },
    { name: "Where", one: true, after: "food", prompt: "Eat in or\ntake away?", rows: [many("where", "Eat in,Take away")] },
  ] })
}
