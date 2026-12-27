import { getToday, parsePrice, parseWholeNumber } from './calculations.js'
import { MOST_TIMES } from './rhythm.js'

// The usual rhythm is optional, so an empty field is fine.
// parseWholeNumber gives null for text, and null < 1 is true.
export function isRhythmValid(text) {
  const times = parseWholeNumber(text)
  return text.trim() === '' || !(times < 1 || times > MOST_TIMES)
}

// Checks the form and returns the text key of each error, by field.
// The checks follow the order on the screen, because the first problem is shown first.
// An empty object means everything is fine.
export function validateItem(form) {
  const errors = {}
  const nameLength = form.name.trim().length
  const price = parsePrice(form.price)

  if (nameLength < 1 || nameLength > 60) errors.name = 'error.name'
  if (!form.category) errors.category = 'error.category'
  if (price === null) errors.price = 'error.price'

  if (!form.purchaseDate) errors.purchaseDate = 'error.dateMissing'
  else if (form.purchaseDate > getToday()) errors.purchaseDate = 'error.dateFuture'

  // Past uses are optional, so an empty field is fine
  if (form.startingUses.trim() !== '' && parseWholeNumber(form.startingUses) === null) {
    errors.startingUses = 'error.startingUses'
  }

  // The goal only exists once there is a category, and its uses need a price
  if (form.category && form.targetCost === null) errors.targetCost = 'error.targetCost'
  if (form.category && price !== null && !parseWholeNumber(form.targetUses)) {
    errors.targetUses = 'error.targetUses'
  }

  if (!isRhythmValid(form.rhythmTimes)) errors.rhythm = 'error.rhythm'

  return errors
}
