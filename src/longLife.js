import { getDaysOwned, getMonthsOwned, getTotalUses } from './calculations.js'

// The long life goals from SPEC.md: our own approximate targets, apart from the treasure goal.
// Nothing here is saved. It is worked out from the uses and dates an item already has.
const WEARS_GOAL = 100
const YEARS_GOAL = 5

// Things we use up stop here, because only finishing them fills the leaf
const ALMOST_FULL = 0.9

// Gives how far the leaf has grown, from 0 to 1, and which line goes with it.
// count is the number in that line, for the lines that have one.
// Gives null for clothes finished without a single wear: there is nothing kind to count.
export function getLongLife(item) {
  if (item.category === 'clothes') return getWornLife(item)
  if (item.category === 'tech') return getKeptLife(item)
  return getUsedUpLife(item)
}

// Clothes: 100 wears
function getWornLife(item) {
  const wears = getTotalUses(item)
  const isFinished = item.status === 'finished'
  if (wears >= WEARS_GOAL) return { growth: 1, line: 'clothes.full', count: wears }
  if (isFinished && wears === 0) return null
  return {
    growth: wears / WEARS_GOAL,
    line: isFinished ? 'clothes.given' : 'clothes.growing',
    count: wears,
  }
}

// Tech: 5 years, counted in full months. The line counts years from one year on.
function getKeptLife(item) {
  const months = getMonthsOwned(item)
  const years = Math.floor(months / 12)
  if (years >= YEARS_GOAL) return { growth: 1, line: 'tech.full', count: years }

  const growth = months / (YEARS_GOAL * 12)
  const line = item.status === 'finished' ? 'tech.given' : 'tech.growing'
  if (years > 0) return { growth, line: `${line}.year`, count: years }
  if (months > 0) return { growth, line: `${line}.month`, count: months }
  // Less than a month: finished things count days, the others say "First month"
  if (item.status === 'finished') return { growth, line: `${line}.day`, count: getDaysOwned(item) }
  return { growth, line: `${line}.start` }
}

// Beauty and stationery: use it up
function getUsedUpLife(item) {
  if (item.status === 'finished') return { growth: 1, line: `${item.category}.full` }
  return {
    growth: Math.min(ALMOST_FULL, getTotalUses(item) / 100),
    line: `${item.category}.growing`,
  }
}
