import { getTotalUses } from './calculations.js'
import { t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import './ItemList.css'

// A simple list for now. The full cards come with US2.
export default function ItemList({ items, onAdd }) {
  return (
    <main className="screen item-list">
      <h1>{t('list.title')}</h1>

      <ul>
        {items.map((item) => (
          <li key={item.id} className="item-row">
            <span className={`item-tag category-${item.category}`}>
              <Icon name={item.category} />
            </span>
            <span className="item-text">
              <span className="item-name">{item.name}</span>
              <span className="item-uses">{tCount('list.uses', getTotalUses(item))}</span>
            </span>
          </li>
        ))}
      </ul>

      <button type="button" className="add-button" aria-label={t('list.add')} onClick={onAdd}>
        <Icon name="plus" />
      </button>
    </main>
  )
}
