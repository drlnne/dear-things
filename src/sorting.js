import { getProgress, getToday, isTreasured } from './calculations.js'
import { addDays } from './rhythm.js'

// The rules for filtering and sorting "My things" (US21) and "Log today" (US33).
// No screens and no saving in here.

export const SORTS = ['newest', 'recent', 'waiting', 'closest']
export const CATEGORIES = ['clothes', 'beauty', 'tech', 'stationery']

// A short list is easy to read without a filter and a menu
export const ENOUGH_TO_SORT = 5

const getLastUse = (item) => item.loggedUses.at(-1)

// Dates written like "2026-12-24" sort correctly as text. An empty text comes before any date.
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)

// Each rule compares two items: below 0 puts a first, above 0 puts b first, 0 is a tie
const RULES = {
  recent: (a, b) => compare(getLastUse(b) ?? '', getLastUse(a) ?? ''),
  waiting: (a, b) =>
    compare(getLastUse(a) ?? a.purchaseDate, getLastUse(b) ?? b.purchaseDate),
  // Treasured things don't need a push anymore, so they go last
  closest: (a, b) => isTreasured(a) - isTreasured(b) || getProgress(b) - getProgress(a),
}

// Gives a sorted copy. The items are saved newest first, and sorting keeps ties
// in that order, so "newest" needs no rule and every tie shows the newest first.
export function sortItems(items, sort) {
  return RULES[sort] ? [...items].sort(RULES[sort]) : [...items]
}

// For "Log today": the things you used most in the 30 days before today come first.
// Today doesn't count, so nothing moves when you come back to change what you just logged.
export function sortByHabit(items) {
  const today = getToday()
  const start = addDays(today, -30)
  const countUses = (item) =>
    item.loggedUses.filter((date) => date >= start && date < today).length
  const counts = new Map(items.map((item) => [item.id, countUses(item)]))
  return [...items].sort((a, b) => counts.get(b.id) - counts.get(a.id))
}

// The categories these items have, always in the same order
export function getCategories(items) {
  return CATEGORIES.filter((category) => items.some((item) => item.category === category))
}
