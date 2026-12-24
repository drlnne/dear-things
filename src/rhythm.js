import { getDaysBetween, getToday } from './calculations.js'

// The rules for the usual rhythm (US18). No screens and no saving in here.
//
// An item with a rhythm has: rhythm: { times: 3, per: 'week', since: '2026-12-20', carry: 2 }
// since is the first day that isn't counted yet.
// carry is what was left over last time. See countRhythm below.

export const PERIOD_DAYS = { day: 1, week: 7, month: 30 }
export const MOST_TIMES = 99

// 3 times per week is 3/7 of a use per day. Computers are not exact with such numbers,
// so we count in sevenths: each day adds 3, and every full 7 is one use.
// What is left over is carried to the next count, so no use gets lost.
function countRhythm({ times, per, since, carry }) {
  const days = Math.max(0, getDaysBetween(since, getToday()))
  const parts = times * days + carry
  const uses = Math.floor(parts / PERIOD_DAYS[per])
  return { days, uses, carry: parts - uses * PERIOD_DAYS[per] }
}

// How many uses to suggest. The uses logged with +1 on those same days already count.
export function getSuggestedUses(item) {
  if (!item.rhythm || item.status !== 'active') return 0
  const today = getToday()
  const logged = item.loggedUses.filter((date) => date >= item.rhythm.since && date < today)
  return Math.max(0, countRhythm(item.rhythm).uses - logged.length)
}

// The items with uses to suggest: [{ item, uses }]
export function getSuggestions(items) {
  return items
    .map((item) => ({ item, uses: getSuggestedUses(item) }))
    .filter((suggestion) => suggestion.uses > 0)
}

// "2026-12-30" plus 3 days gives "2027-01-02"
function addDays(date, days) {
  const result = new Date(date)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

// Gives a copy of the item with these uses added, spread evenly over the days since
// the last count. Counting starts again from today, also when uses is 0.
export function addSuggestedUses(item, uses) {
  const { since } = item.rhythm
  const { days, carry } = countRhythm(item.rhythm)
  const dates = Array.from({ length: uses }, (_, index) =>
    addDays(since, Math.floor(((index + 0.5) * days) / uses)),
  )
  return {
    ...item,
    // Sorted, because the last date in the list must be the latest use
    loggedUses: [...item.loggedUses, ...dates].sort(),
    rhythm: { ...item.rhythm, since: getToday(), carry },
  }
}

// The rhythm to save after the form. choice is { times, per }, or null when it's off.
export function changeRhythm(rhythm, choice) {
  if (!choice) return undefined
  if (!rhythm) return { ...choice, since: getToday(), carry: 0 }
  if (rhythm.times === choice.times && rhythm.per === choice.per) return rhythm
  // The days that aren't counted yet will follow the new rhythm
  return { ...choice, since: rhythm.since, carry: 0 }
}

// About how long it takes to reach a number of uses: { count, unit }, such as 7 months.
// Whole days first, then rounded to the nearest week, month or year.
export function getEstimatedTime(uses, { times, per }) {
  const days = Math.ceil((uses * PERIOD_DAYS[per]) / times)
  if (days < 14) return { count: days, unit: 'day' }
  if (days < 60) return { count: Math.round(days / 7), unit: 'week' }
  if (days < 720) return { count: Math.round(days / 30), unit: 'month' }
  return { count: Math.round(days / 365), unit: 'year' }
}
