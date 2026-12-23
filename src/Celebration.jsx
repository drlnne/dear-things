import { useEffect, useRef } from 'react'
import { GOAL_POINTS, getCostPerUse, getDaysInUse, getUnit } from './calculations.js'
import { formatPrice, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import Rosette from './Rosette.jsx'
import './Celebration.css'

// One lens: Money, Mind or Planet
function Lens({ name, headline, detail }) {
  return (
    <section className={`lens lens-${name}`}>
      <h2>
        <span className="lens-icon">
          <Icon name={name} size={18} />
        </span>
        {t(`celebration.${name}`)}
      </h2>
      <p className="lens-headline">{headline}</p>
      <p className="lens-detail">{detail}</p>
    </section>
  )
}

// The full-screen "Treasured!" moment
export default function Celebration({ item, totalPoints, onClose }) {
  const dialog = useRef(null)
  const unit = getUnit(item)
  const days = getDaysInUse(item)

  // showModal() opens the dialog above everything else and keeps the keyboard inside it
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
    // On small phones the browser scrolls down to the button, so go back to the top
    dialog.current.scrollTo(0, 0)
  }, [])

  // "Keep going" and the Escape key both close the dialog, and closing it calls onClose
  return (
    <dialog
      ref={dialog}
      className="celebration"
      aria-labelledby="celebration-title"
      onClose={onClose}
    >
      <div className="celebration-content">
        <p className="celebration-eyebrow">{t('celebration.eyebrow', { name: item.name })}</p>
        <Rosette icon={item.category} />
        <h1 id="celebration-title">{t('celebration.title')}</h1>
        <svg className="celebration-line" viewBox="0 0 200 14" aria-hidden="true">
          <path d="M4 10Q100-3 196 7" />
        </svg>
        <p className="celebration-text">{t('celebration.text', { name: item.name })}</p>

        <div className="lenses">
          <Lens
            name="money"
            headline={t(`celebration.money.${unit}`, { price: formatPrice(getCostPerUse(item)) })}
            detail={t('celebration.money.from', { price: formatPrice(item.price) })}
          />
          {/* The check-in answers arrive with US11 */}
          <Lens
            name="mind"
            headline={t('celebration.mind.loved')}
            detail={t('celebration.mind.noCheckIn')}
          />
          <Lens
            name="planet"
            headline={
              days === 0
                ? t('celebration.planet.firstDay')
                : tCount('celebration.planet.days', days)
            }
            detail={t(`celebration.planet.${unit}`)}
          />
        </div>

        <div className="earned">
          <span className="earned-coin">
            <Icon name="star" size={22} />
          </span>
          <div>
            <p className="earned-points">{tCount('points.earned', GOAL_POINTS)}</p>
            <p className="earned-total">{tCount('points.total', totalPoints)}</p>
          </div>
        </div>

        <button type="button" className="main-button" onClick={() => dialog.current.close()}>
          {t('celebration.close')}
        </button>
      </div>
    </dialog>
  )
}
