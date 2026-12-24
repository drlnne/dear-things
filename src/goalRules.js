import {
  SUGGESTED_COST,
  getTargetCost,
  getTargetUses,
  parsePrice,
  parseWholeNumber,
} from './calculations.js'
import { formatPrice } from './i18n/index.js'

// How the price, the category and the treasure goal change each other.
// Shared by the item form and the estimate. Each function receives the form
// and gives back only the fields that change.

// Target uses for a price and a target cost, as text for the field
function usesText(price, cost) {
  return price && cost ? String(getTargetUses(price, cost)) : ''
}

// Editing the price keeps the target cost and recalculates the target uses
export function changePrice(form, text) {
  return { price: text, targetUses: usesText(parsePrice(text), form.targetCost) }
}

// Picking a category suggests a goal, unless the goal was already edited by hand
export function changeCategory(form, category) {
  if (form.goalEdited) return { category }
  const targetCost = SUGGESTED_COST[category]
  return {
    category,
    targetCost,
    targetCostText: formatPrice(targetCost),
    targetUses: usesText(parsePrice(form.price), targetCost),
  }
}

export function changeTargetCost(form, text) {
  const targetCost = parsePrice(text)
  return {
    targetCostText: text,
    targetCost,
    targetUses: targetCost ? usesText(parsePrice(form.price), targetCost) : form.targetUses,
    goalEdited: true,
  }
}

export function changeTargetUses(form, text) {
  const uses = parseWholeNumber(text)
  // While the field is empty or 0, keep the last target cost
  if (!uses) return { targetUses: text, goalEdited: true }

  const targetCost = getTargetCost(parsePrice(form.price), uses)
  return {
    targetUses: text,
    targetCost,
    targetCostText: formatPrice(targetCost),
    goalEdited: true,
  }
}
