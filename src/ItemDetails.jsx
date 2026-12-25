import {
  getDaysSinceLastUse,
  getLevel,
  getTotalUses,
  getUnit,
  getUseHistory,
  isTreasured,
} from './calculations.js'
import { getCostText, getProgressText } from './itemText.js'
import { formatDate, formatDay, formatPrice, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import LogButton from './LogButton.jsx'
import LongLife from './LongLife.jsx'
import ProgressBar from './ProgressBar.jsx'
import './ItemDetails.css'

// "today", "yesterday", "5 days ago", or "not yet"
function getLastUsedText(item) {
  const days = getDaysSinceLastUse(item)
  if (days === null) return t('details.last.never')
  if (days === 0) return t('details.last.today')
  if (days === 1) return t('details.last.yesterday')
  return tCount('details.last.days', days)
}

function Fact({ label, value }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

// The answers of the little check-in. Nothing shows when both were skipped.
function CheckIn({ item }) {
  const answered = ['feeling', 'source'].filter((name) => item[name])
  if (answered.length === 0) return null
  return (
    <section>
      <h2>{t('details.checkIn')}</h2>
      <dl className="check-in">
        {answered.map((name) => (
          <div key={name}>
            <dt>{t(`details.checkIn.${name}`)}</dt>
            <dd>{t(`checkIn.${name}.${item[name]}`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function ItemDetails({
  item,
  backLabel,
  onBack,
  onEdit,
  onLog,
  onFinish,
  onReactivate,
}) {
  const unit = getUnit(item)
  const history = getUseHistory(item)
  const isActive = item.status === 'active'

  return (
    <main className="screen details">
      <header className="details-header">
        <button type="button" className="header-link" onClick={onBack}>
          <Icon name="back" size={20} />
          {backLabel}
        </button>
        <button type="button" className="header-link" onClick={onEdit}>
          {t('details.edit')}
        </button>
      </header>

      <h1>{item.name}</h1>
      <p className="details-bought">
        {t('details.bought', {
          category: t(`category.${item.category}`),
          date: formatDate(item.purchaseDate),
        })}
      </p>
      {!isActive && <p className="details-finished">{t('details.finished')}</p>}

      <section className="arch">
        <LevelTag item={item} />
        <p className="arch-level">{t(`level.${getLevel(item)}`)}</p>
        <ProgressBar item={item} />
        <p className="arch-progress">
          <span>{getProgressText(item)}</span>
          {!isTreasured(item) && (
            <span className="arch-to-goal">
              {tCount(`details.toGoal.${unit}`, item.targetUses - getTotalUses(item))}
            </span>
          )}
        </p>
        <p className="arch-cost">
          {t('details.cost', {
            cost: getCostText(item),
            target: formatPrice(item.targetCost),
          })}
        </p>
      </section>

      <dl className="facts">
        <Fact label={t('details.price')} value={formatPrice(item.price)} />
        <Fact
          label={t('details.before')}
          value={tCount(`details.count.${unit}`, item.startingUses)}
        />
        <Fact label={t(`details.last.${unit}`)} value={getLastUsedText(item)} />
      </dl>

      <LongLife item={item} />

      <CheckIn item={item} />

      <h2>{t(`details.history.${unit}`)}</h2>
      {history.length === 0 ? (
        <p className="history-empty">{t('details.history.empty')}</p>
      ) : (
        <ul className="history">
          {history.map((use) => (
            <li key={use.number}>
              <span>{formatDay(use.date)}</span>
              <span className="history-number">
                {t(`details.history.number.${unit}`, { number: use.number })}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Finished items can't be logged, only brought back */}
      <div className="bottom-buttons details-buttons">
        {isActive ? (
          <>
            <button type="button" className="quiet-button" onClick={onFinish}>
              {t('details.finish')}
            </button>
            <LogButton wide onLog={() => onLog(item.id)}>
              {t(`details.log.${unit}`)}
            </LogButton>
          </>
        ) : (
          <button type="button" className="quiet-button" onClick={onReactivate}>
            {t('details.reactivate')}
          </button>
        )}
      </div>
    </main>
  )
}
