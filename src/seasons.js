import { getToday } from './calculations.js'

// The rules for things that rest out of season (US31). No screens and no saving in here.
//
// An item for all year has no season. The others have season: 'warm' or 'cold'.
// April and October belong to both, so only one of the two ever rests at a time.

export const SEASONS = ['warm', 'cold']

// The month each season starts, and the months in which its things rest
const START_MONTH = { warm: 4, cold: 10 }
const REST_MONTHS = { warm: [11, 12, 1, 2, 3], cold: [5, 6, 7, 8, 9] }

// True when things of this season rest on this date. "2026-12-27" is in month 12.
export function isRestDay(season, date) {
  const month = Number(date.slice(5, 7))
  return season !== undefined && REST_MONTHS[season].includes(month)
}

// Finished items don't rest: they have their own list
export function isResting(item) {
  return item.status === 'active' && isRestDay(item.season, getToday())
}

// The month a resting item comes back: 4 is April
export function getReturnMonth(item) {
  return START_MONTH[item.season]
}
