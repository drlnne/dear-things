import { useState } from 'react'
import { t } from './i18n/index.js'
import { isResting } from './seasons.js'
import { ENOUGH_TO_SORT, SORTS, getCategories, sortItems } from './sorting.js'
import Icon from './Icon.jsx'
import ItemCard from './ItemCard.jsx'
import RestingItems from './RestingItems.jsx'
import './ActiveItems.css'

// The cards on "My things", with a filter and a sort menu once there are enough of them.
// Things that are out of season come last, in a group of their own.
export default function ActiveItems({
  items,
  category,
  sort,
  restingOpen,
  onChangeCategory,
  onChangeSort,
  onToggleResting,
  onOpen,
  onLog,
}) {
  const hasTools = items.length >= ENOUGH_TO_SORT
  const getOrder = (sort) => sortItems(items, hasTools ? sort : 'newest').map((item) => item.id)

  // The order is worked out when the list opens, and again when you pick another one.
  // In between it stays, so a card never moves away while you tap +1.
  const [order, setOrder] = useState(() => getOrder(sort))
  const sorted = [...items].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

  // Falls back to "all" when nothing is left in the chosen category
  const categories = getCategories(items)
  const shownCategory = hasTools && categories.includes(category) ? category : 'all'
  const visible = sorted.filter(
    (item) => shownCategory === 'all' || item.category === shownCategory,
  )
  const inSeason = visible.filter((item) => !isResting(item))
  const resting = visible.filter(isResting)

  return (
    <>
      {hasTools && (
        <div className="list-tools">
          <fieldset className="filter">
            <legend className="visually-hidden">{t('filter.label')}</legend>
            {['all', ...categories].map((option) => (
              <label key={option} className="filter-choice">
                <input
                  type="radio"
                  name="filter"
                  className="visually-hidden"
                  checked={shownCategory === option}
                  onChange={() => onChangeCategory(option)}
                />
                {t(option === 'all' ? 'filter.all' : `category.${option}`)}
              </label>
            ))}
          </fieldset>

          {/* A real select, so the phone shows its own menu */}
          <label className="sort">
            <Icon name="sort" size={18} />
            <span className="visually-hidden">{t('sort.label')}</span>
            <select
              value={sort}
              onChange={(event) => {
                onChangeSort(event.target.value)
                setOrder(getOrder(event.target.value))
              }}
            >
              {SORTS.map((option) => (
                <option key={option} value={option}>
                  {t(`sort.${option}`)}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {inSeason.length > 0 && (
        <ul>
          {inSeason.map((item) => (
            <ItemCard key={item.id} item={item} onOpen={onOpen} onLog={onLog} />
          ))}
        </ul>
      )}

      {resting.length > 0 && (
        <RestingItems
          items={resting}
          // Until you open or close it yourself, it is only open when nothing else is in the list
          isOpen={restingOpen ?? inSeason.length === 0}
          onToggle={onToggleResting}
          onOpen={onOpen}
          onLog={onLog}
        />
      )}
    </>
  )
}
