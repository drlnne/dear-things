import {
  getDaysOwned,
  getMonthsOwned,
  getTotalPoints,
  getTotalUses,
  getUnit,
  unlocksLongHaul,
} from './calculations.js'
import { getCostText } from './itemText.js'
import { t, tCount } from './i18n/index.js'
import Coco from './Coco.jsx'
import Icon from './Icon.jsx'
import LongLastingBonus from './LongLastingBonus.jsx'
import './FinishedReward.css'

// "13 months", or "12 days" when it was less than a month
function getTimeText(item) {
  const months = getMonthsOwned(item)
  return months > 0 ? tCount('reward.months', months) : tCount('reward.days', getDaysOwned(item))
}

// The screen shown right after an item is marked finished
export default function FinishedReward({ item, items, onUndo, onClose }) {
  const uses = getTotalUses(item)

  // An item that was never used has no uses or cost to be proud of, so only its time shows
  const summary = [getTimeText(item)]
  if (uses > 0) summary.push(tCount(`details.count.${getUnit(item)}`, uses), getCostText(item))

  return (
    <div className="reward-page">
      <main className="screen reward">
        <Coco pose="hug" icon={item.category} />
        <p className="reward-eyebrow">{t('details.finished')}</p>
        <h1>{t(`reward.title.${uses > 0 ? item.category : 'unused'}`, { name: item.name })}</h1>
        <p className="reward-summary">{summary.join(' · ')}</p>

        <LongLastingBonus item={item} />
        {unlocksLongHaul(item, items) && (
          <section className="badge">
            <span className="badge-icon category-beauty">
              <Icon name="timer" />
            </span>
            <div>
              <p className="badge-eyebrow">{t('badge.new')}</p>
              <h2>{t('badge.longHaul')}</h2>
              <p className="badge-text">{t('badge.longHaul.text')}</p>
            </div>
          </section>
        )}

        <p className="reward-total">{tCount('points.total', getTotalPoints(items))}</p>
        <div className="reward-buttons">
          <button type="button" className="quiet-button" onClick={onUndo}>
            {t('reward.undo')}
          </button>
          <button type="button" className="main-button" onClick={onClose}>
            {t('reward.close')}
          </button>
        </div>
      </main>
    </div>
  )
}
