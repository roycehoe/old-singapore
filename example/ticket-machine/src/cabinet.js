// The machine as it leaves the factory. Every shop gets the same buttons and slots in its own slips,
// so a shop with a short menu has blanks and a busy one fills them.
const CABINET = { columns: 4, rows: 11 }

// Gives each step its rows of buttons, with null for a blank, and stops if the menu is too big for the machine.
function fitMenu(menu) {
  const used = menu.steps.reduce((sum, step) => sum + step.rows.length, 0)
  if (used > CABINET.rows) throw new Error(`${menu.stall} needs ${used} rows and the machine has ${CABINET.rows}`)
  const steps = menu.steps.map((step) => {
    const fitted = { ...step }
    fitted.slips = step.rows.flatMap((row) => {
      if (row.length > CABINET.columns) throw new Error(`${step.name} has ${row.length} buttons in a row and the machine has ${CABINET.columns}`)
      return Array.from({ length: CABINET.columns }, (_, at) => (row[at] ? { ...row[at], step: fitted } : null))
    })
    return fitted
  })
  const spare = (CABINET.rows - used) * CABINET.columns
  return { ...menu, steps, spare: Array(spare).fill(null) }
}
