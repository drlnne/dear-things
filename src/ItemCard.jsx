import { getCostPerUse, getProgress, getTotalUses } from './calculations.js'
import { formatPrice, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import './ItemCard.css'

// One item in the list: tag, name, cost per use and progress
export default function ItemCard({ item }) {
  const totalUses = getTotalUses(item)
  const costPerUse = getCostPerUse(item)
  const progress = getProgress(item)
  const reachedGoal = progress === 1

  // We wear clothes and use everything else
  const unit = item.category === 'clothes' ? 'wear' : 'use'

  const progressText = reachedGoal
    ? tCount(`card.reached.${unit}`, totalUses, { target: item.targetUses })
    : tCount(`card.progress.${unit}`, item.targetUses, { uses: totalUses })

  return (
    <li className="card">
      <span className={`card-tag category-${item.category}`}>
        <Icon name={item.category} />
      </span>

      <div className="card-text">
        <p className="card-name">{item.name}</p>
        {costPerUse === null ? (
          <p className="card-not-used">{t('card.notUsed')}</p>
        ) : (
          <p className="card-cost">
            {t(`card.cost.${unit}`, { price: formatPrice(costPerUse) })}
          </p>
        )}
        {/* The line below says the same in words, so screen readers skip the bar */}
        <div className="card-bar" aria-hidden="true">
          <div
            className={reachedGoal ? 'card-bar-fill reached' : 'card-bar-fill'}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="card-progress">{progressText}</p>
      </div>
    </li>
  )
}
