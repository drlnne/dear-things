import { t } from './i18n/index.js'
import Icon from './Icon.jsx'
import './TodayCard.css'

// The dark card above the list that opens "Log today"
export default function TodayCard({ onOpen }) {
  return (
    <button type="button" className="today-card" onClick={onOpen}>
      <span className="today-card-icon">
        <Icon name="star" />
      </span>
      <span className="today-card-text">
        <strong>{t('today.title')}</strong>
        <span>{t('today.subtitle')}</span>
      </span>
      <Icon name="next" />
    </button>
  )
}
