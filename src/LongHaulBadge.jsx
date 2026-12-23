import { t } from './i18n/index.js'
import Icon from './Icon.jsx'
import './LongHaulBadge.css'

// The "Long haul" badge. state is 'new' on the reward screen,
// and 'earned' or 'waiting' on the trophy shelf.
export default function LongHaulBadge({ state }) {
  return (
    <section className={`badge ${state}`}>
      <span className="badge-icon category-beauty">
        <Icon name="timer" />
      </span>
      <div>
        <p className="badge-eyebrow">{t(`badge.${state}`)}</p>
        <h2>{t('badge.longHaul')}</h2>
        <p>{t(state === 'waiting' ? 'badge.longHaul.how' : 'badge.longHaul.text')}</p>
      </div>
    </section>
  )
}
