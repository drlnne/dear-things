// The number rules from SPEC.md. No screens and no saving in here.

// Suggested target cost per use, in euros, for each category
export const SUGGESTED_COST = {
  clothes: 2,
  beauty: 0.5,
  tech: 1,
}

// Turns typed text into a price: "12,50", "12.50" and "€12.50" all give 12.5.
// Gives null when the text isn't a price above 0.
export function parsePrice(text) {
  const cleaned = text.replace(/[€\s]/g, '').replace(',', '.')
  const looksLikeAPrice = /^\d+(\.\d{1,2})?$/.test(cleaned)
  if (!looksLikeAPrice) return null

  const price = Number(cleaned)
  return price > 0 ? price : null
}

// Turns typed text into a whole number: "40" gives 40.
// Gives null for anything else, such as "4.5", "-2" or an empty field.
export function parseWholeNumber(text) {
  const cleaned = text.trim()
  return /^\d+$/.test(cleaned) ? Number(cleaned) : null
}

// Target uses = price ÷ target cost per use, rounded up.
// Computers can turn an exact 60 into 60.0000000001, which would round up to 61.
// toFixed(6) removes that tiny error first.
export function getTargetUses(price, targetCost) {
  const uses = Number((price / targetCost).toFixed(6))
  return Math.max(1, Math.ceil(uses))
}

// Target cost per use = price ÷ target uses.
// Not rounded here: we only round when we show it.
export function getTargetCost(price, targetUses) {
  return price / targetUses
}

// Total uses = starting uses + logged uses
export function getTotalUses(item) {
  return item.startingUses + item.loggedUses.length
}

// Today as "2026-12-23", in the phone's own time zone.
// Dates written this way can be compared directly: a later date is "bigger".
export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
