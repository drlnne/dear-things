import { useState } from 'react'
import { getLevel, getToday } from './calculations.js'
import { formatDay, t, tCount } from './i18n/index.js'
import { isResting } from './seasons.js'
import { sortByHabit } from './sorting.js'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import './LogToday.css'

// Choose everything you use today, then log it at once. What you use most comes first.
// startIds are the items already selected, after tapping Edit on the summary.
// Things that are out of season wait behind a button.
export default function LogToday({ items, startIds, onClose, onLog }) {
  const [selectedIds, setSelectedIds] = useState(startIds)
  const activeItems = sortByHabit(items.filter((item) => item.status === 'active'))
  const inSeason = activeItems.filter((item) => !isResting(item))
  const resting = activeItems.filter(isResting)
  // They show right away when there is nothing else, or when one is already selected
  const [startsWithResting] = useState(
    () => inSeason.length === 0 || resting.some((item) => startIds.includes(item.id)),
  )
  const [askedForResting, setAskedForResting] = useState(false)
  const showsResting = startsWithResting || askedForResting

  function toggle(id) {
    setSelectedIds(
      selectedIds.includes(id)
        ? selectedIds.filter((selected) => selected !== id)
        : [...selectedIds, id],
    )
  }

  return (
    <main className="screen today">
      <header className="today-header">
        <button type="button" className="text-button" onClick={onClose}>
          {t('today.close')}
        </button>
        <p>{formatDay(getToday())}</p>
      </header>

      <h1>{t('today.question')}</h1>
      <p className="today-hint">{t('today.hint')}</p>

      <ul>
        {(showsResting ? [...inSeason, ...resting] : inSeason).map((item) => (
          <li key={item.id} className={isResting(item) ? 'today-resting' : undefined}>
            <label className="today-item">
              <input
                type="checkbox"
                className="visually-hidden"
                checked={selectedIds.includes(item.id)}
                // The button is gone after the tap, so the keyboard moves on to the first new one
                autoFocus={askedForResting && item === resting[0]}
                onChange={() => toggle(item.id)}
              />
              <LevelTag item={item} small />
              <span className="today-check">
                <Icon name="check" size={18} />
              </span>
              <span className="today-name">{item.name}</span>
              <span className="today-level">{t(`level.${getLevel(item)}`)}</span>
            </label>
          </li>
        ))}
      </ul>

      {resting.length > 0 && !showsResting && (
        <button
          type="button"
          className="text-button today-more"
          onClick={() => setAskedForResting(true)}
        >
          {tCount('today.resting', resting.length)}
        </button>
      )}

      <div className="bottom-buttons">
        <button
          type="button"
          className="main-button"
          disabled={selectedIds.length === 0}
          onClick={() => onLog(selectedIds)}
        >
          {selectedIds.length === 0 ? t('today.log.none') : tCount('today.log', selectedIds.length)}
        </button>
      </div>
    </main>
  )
}
