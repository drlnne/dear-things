import { formatMonth, t } from './i18n/index.js'
import { getReturnMonth } from './seasons.js'
import Icon from './Icon.jsx'
import ItemCard from './ItemCard.jsx'
import './RestingItems.css'

// The things that are out of season, in a group at the end of "My things".
// Only one season rests at a time, so they all come back in the same month.
export default function RestingItems({ items, isOpen, onToggle, onOpen, onLog }) {
  return (
    <section className="resting">
      <h2>
        <button type="button" aria-expanded={isOpen} onClick={() => onToggle(!isOpen)}>
          {t('resting.title')}{' '}
          <span className="resting-until">
            {t('resting.until', { month: formatMonth(getReturnMonth(items[0])) })} · {items.length}
          </span>
          <Icon name="next" size={20} />
        </button>
      </h2>
      {isOpen && (
        <ul>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} onOpen={onOpen} onLog={onLog} />
          ))}
        </ul>
      )}
    </section>
  )
}
