import { useState } from 'react'
import { getLevel, getToday } from './calculations.js'
import { formatDay, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import './LogToday.css'

// Choose everything you use today, then log it at once.
// startIds are the items already selected, after tapping Edit on the summary.
export default function LogToday({ items, startIds, onClose, onLog }) {
  const [selectedIds, setSelectedIds] = useState(startIds)
  const activeItems = items.filter((item) => item.status === 'active')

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
        {activeItems.map((item) => (
          <li key={item.id}>
            <label className="today-item">
              <input
                type="checkbox"
                className="visually-hidden"
                checked={selectedIds.includes(item.id)}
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
