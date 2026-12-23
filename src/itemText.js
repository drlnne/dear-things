import { getCostPerUse, getTotalUses, getUnit, isTreasured } from './calculations.js'
import { formatPrice, t, tCount } from './i18n/index.js'

// Sentences about an item that both the list and the details screen show

// "€2.03 per wear", or "Not used yet"
export function getCostText(item) {
  const costPerUse = getCostPerUse(item)
  if (costPerUse === null) return t('card.notUsed')
  return t(`card.cost.${getUnit(item)}`, { price: formatPrice(costPerUse) })
}

// "59 of 60 wears", or "214 uses · goal was 199" once Treasured
export function getProgressText(item) {
  const uses = getTotalUses(item)
  const unit = getUnit(item)
  return isTreasured(item)
    ? tCount(`card.reached.${unit}`, uses, { target: item.targetUses })
    : tCount(`card.progress.${unit}`, item.targetUses, { uses })
}
