import { getItemPoints, getTotalPoints, hasLongHaul } from './calculations.js'
import { t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import LongHaulBadge from './LongHaulBadge.jsx'
import PointsPill from './PointsPill.jsx'
import './TrophyShelf.css'

// One treasured or finished item. Tapping it opens its details.
function Trophy({ item, onOpen }) {
  return (
    <li className="trophy">
      <LevelTag item={item} />
      {/* This button is stretched over the whole trophy in the CSS */}
      <button type="button" className="trophy-open" onClick={() => onOpen(item.id)}>
        {item.name}
      </button>
      <PointsPill>+{getItemPoints(item)}</PointsPill>
    </li>
  )
}

// Everything that earned points, in one place
export default function TrophyShelf({ items, backLabel, onBack, onOpen }) {
  // Every item with points is a trophy, so together they always add up to the total
  const trophies = items.filter((item) => getItemPoints(item) > 0)

  return (
    <main className="screen shelf">
      <button type="button" className="header-link" onClick={onBack}>
        <Icon name="back" size={20} />
        {backLabel}
      </button>

      <h1>{t('shelf.title')}</h1>
      <p className="shelf-total">
        <Icon name="star" size={22} />
        {tCount('shelf.total', getTotalPoints(items))}
      </p>

      <LongHaulBadge state={items.some(hasLongHaul) ? 'earned' : 'waiting'} />

      {trophies.length > 0 ? (
        <ul>
          {trophies.map((item) => (
            <Trophy key={item.id} item={item} onOpen={onOpen} />
          ))}
        </ul>
      ) : (
        <div className="shelf-empty">
          <h2>{t('shelf.empty.title')}</h2>
          <p>{t('shelf.empty.text')}</p>
        </div>
      )}
    </main>
  )
}
