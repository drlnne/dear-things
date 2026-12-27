// The number rules from SPEC.md. No screens and no saving in here.

// Suggested target cost per use, in euros, for each category
export const SUGGESTED_COST = {
  clothes: 2,
  beauty: 0.5,
  tech: 1,
  stationery: 0.5,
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

// Cost per use = price ÷ total uses. Gives null when the item isn't used yet,
// because dividing by 0 makes no sense.
export function getCostPerUse(item) {
  const totalUses = getTotalUses(item)
  return totalUses === 0 ? null : item.price / totalUses
}

// Progress = total uses ÷ target uses, from 0 to 1 (0.5 is 50%), never above 1
export function getProgress(item) {
  return Math.min(1, getTotalUses(item) / item.targetUses)
}

// Treasured = total uses have reached the target uses
export function isTreasured(item) {
  return getTotalUses(item) >= item.targetUses
}

// From the first to the last
export const LEVELS = ['new', 'familiar', 'dear', 'treasured']

// The level grows with progress: New under 10%, Familiar under 50%, Dear under 100%.
// Multiplying instead of dividing keeps the limits exact.
export function getLevel(item) {
  const uses = getTotalUses(item)
  if (uses * 10 < item.targetUses) return 'new'
  if (uses * 2 < item.targetUses) return 'familiar'
  if (uses < item.targetUses) return 'dear'
  return 'treasured'
}

// The level an item has just moved up to, or null when it stayed the same.
// before and after are the same item, without and with the new uses.
export function getNewLevel(before, after) {
  const level = getLevel(after)
  return level === getLevel(before) ? null : level
}

// Whole days from one date to another: yesterday to today gives 1
export function getDaysBetween(start, end) {
  const oneDay = 24 * 60 * 60 * 1000 // in milliseconds
  return Math.round((Date.parse(end) - Date.parse(start)) / oneDay)
}

function getDaysSince(date) {
  return getDaysBetween(date, getToday())
}

export function getDaysInUse(item) {
  return getDaysSince(item.purchaseDate)
}

// Days since the latest logged use, or null if nothing was logged
export function getDaysSinceLastUse(item) {
  return item.loggedUses.length === 0 ? null : getDaysSince(item.loggedUses.at(-1))
}

// Days from the purchase to the finish date. The same day counts as 1 day.
export function getDaysOwned(item) {
  return Math.max(1, getDaysBetween(item.purchaseDate, item.finishedDate))
}

// Whole months from the purchase to the finish date, or to today for an active item:
// Oct 3 to Dec 2 is 1, to Dec 3 is 2
export function getMonthsOwned(item) {
  const [startYear, startMonth, startDay] = item.purchaseDate.split('-').map(Number)
  const end = item.finishedDate ?? getToday()
  const [endYear, endMonth, endDay] = end.split('-').map(Number)
  const months = (endYear - startYear) * 12 + (endMonth - startMonth)
  // The last month only counts once its day is reached
  return endDay < startDay ? months - 1 : months
}

// Reaching the treasure goal earns this many points
export const GOAL_POINTS = 50

// The points for finishing an item grow with the months it was owned.
// Each step starts at its number of months: 3 full months already earn 60.
export const BONUS_STEPS = [
  { months: 0, points: 10 },
  { months: 1, points: 30 },
  { months: 3, points: 60 },
  { months: 6, points: 120 },
  { months: 12, points: 200 },
]

// The highest step a finished item has reached
export function getBonusStep(item) {
  const months = getMonthsOwned(item)
  return BONUS_STEPS.findLast((step) => months >= step.months) ?? BONUS_STEPS[0]
}

// Points are worked out from the items each time and never saved.
// So undoing a use, bringing an item back or deleting it removes its points by itself.
export function getItemPoints(item) {
  const goalPoints = isTreasured(item) ? GOAL_POINTS : 0
  const finishPoints = item.status === 'finished' ? getBonusStep(item).points : 0
  return goalPoints + finishPoints
}

export function getTotalPoints(items) {
  return items.reduce((total, item) => total + getItemPoints(item), 0)
}

// The "Long haul" badge: for finishing something owned for a year or more
export function hasLongHaul(item) {
  return item.status === 'finished' && getMonthsOwned(item) >= 12
}

// True when this item unlocked the badge, so no other item had it already
export function unlocksLongHaul(item, items) {
  return hasLongHaul(item) && !items.some((other) => other.id !== item.id && hasLongHaul(other))
}

// The logged uses, newest first. Each one knows its number, counting starting uses:
// with 40 starting uses, the first logged use is number 41.
export function getUseHistory(item) {
  return item.loggedUses
    .map((date, index) => ({ date, number: item.startingUses + index + 1 }))
    .reverse()
}

// Gives a copy of the item with one more use, dated today
export function addUse(item) {
  return { ...item, loggedUses: [...item.loggedUses, getToday()] }
}

// Gives a copy of the item without its latest logged use.
// Starting uses are stored separately, so they never change here.
export function removeLastUse(item) {
  return { ...item, loggedUses: item.loggedUses.slice(0, -1) }
}

// Gives a copy of the item marked finished today
export function finishItem(item) {
  return { ...item, status: 'finished', finishedDate: getToday() }
}

// Gives a copy of the item that is active again, without a finish date. Its uses stay.
export function reactivateItem(item) {
  const { finishedDate, ...rest } = item
  const active = { ...rest, status: 'active' }
  // Its rhythm starts again today, so the days it was finished are not suggested as uses.
  // Undoing a finish on the same day changes nothing.
  if (active.rhythm && finishedDate < getToday()) {
    active.rhythm = { ...active.rhythm, since: getToday(), carry: 0 }
  }
  return active
}

// We wear clothes and use everything else
export function getUnit(item) {
  return item.category === 'clothes' ? 'wear' : 'use'
}

// Today as "2026-12-23", in the phone's own time zone.
// Dates written this way can be compared directly: a later date is "bigger".
export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
