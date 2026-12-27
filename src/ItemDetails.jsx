import { useEffect, useRef, useState } from 'react'
import {
  getDaysSinceLastUse,
  getLevel,
  getTotalUses,
  getUnit,
  getUseHistory,
  isTreasured,
} from './calculations.js'
import { getCostText } from './itemText.js'
import { getReturnMonth, isResting } from './seasons.js'
import { formatDate, formatDay, formatMonth, formatPrice, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import LevelTag from './LevelTag.jsx'
import LogButton from './LogButton.jsx'
import LongLife from './LongLife.jsx'
import ProgressBar from './ProgressBar.jsx'
import ProgressText from './ProgressText.jsx'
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

// The little check-in: a question at first, and your answers once there are any.
// It is the same button in both cases, so the keyboard stays on it when the window closes.
function CheckIn({ item, onOpen }) {
  const answered = ['feeling', 'source'].filter((name) => item[name])
  const isEmpty = answered.length === 0
  return (
    <section>
      {!isEmpty && <h2>{t('details.checkIn')}</h2>}
      <button
        type="button"
        className={isEmpty ? 'check-in check-in-empty' : 'check-in'}
        onClick={onOpen}
      >
        {isEmpty && <Icon name="mind" />}
        <span className="check-in-lines">
          {isEmpty && t('details.checkIn.ask')}
          {answered.map((name) => (
            <span key={name} className="check-in-line">
              <span className="check-in-label">{t(`details.checkIn.${name}`)}</span>
              <span>{t(`checkIn.${name}.${item[name]}`)}</span>
            </span>
          ))}
        </span>
        <Icon name="next" size={20} />
      </button>
    </section>
  )
}

const SHORT_HISTORY = 5

// The logged uses, latest first. A long list starts short, and a button brings in the rest.
function History({ item }) {
  const [showsAll, setShowsAll] = useState(false)
  const firstOlderUse = useRef(null)
  const unit = getUnit(item)
  const history = getUseHistory(item)
  const isShort = history.length > SHORT_HISTORY && !showsAll

  // The button is gone after the tap, so the keyboard moves on to the first use it brought in
  useEffect(() => {
    if (showsAll) firstOlderUse.current?.focus({ preventScroll: true })
  }, [showsAll])

  return (
    <section>
      <h2>{t(`details.history.${unit}`)}</h2>
      {history.length === 0 ? (
        <p className="history-empty">{t('details.history.empty')}</p>
      ) : (
        <ul className="history">
          {(isShort ? history.slice(0, SHORT_HISTORY) : history).map((use, index) => (
            <li
              key={use.number}
              ref={index === SHORT_HISTORY ? firstOlderUse : undefined}
              tabIndex={index === SHORT_HISTORY ? -1 : undefined}
            >
              <span>{formatDay(use.date)}</span>
              <span className="history-number">
                {t(`details.history.number.${unit}`, { number: use.number })}
              </span>
            </li>
          ))}
        </ul>
      )}
      {isShort && (
        <button
          type="button"
          className="text-button history-more"
          onClick={() => setShowsAll(true)}
        >
          {t('details.history.all', { count: history.length })}
        </button>
      )}
    </section>
  )
}

export default function ItemDetails({
  item,
  backLabel,
  onBack,
  onEdit,
  onOpenCheckIn,
  onLog,
  onFinish,
  onReactivate,
}) {
  const unit = getUnit(item)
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
      {!isActive && <p className="details-status">{t('details.finished')}</p>}
      {isResting(item) && (
        <p className="details-status">
          {t('details.resting', { month: formatMonth(getReturnMonth(item)) })}
        </p>
      )}

      <section className="arch">
        <LevelTag item={item} />
        <p className="arch-level">{t(`level.${getLevel(item)}`)}</p>
        <ProgressBar item={item} />
        <p className="arch-progress">
          <ProgressText item={item} />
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

      <CheckIn item={item} onOpen={onOpenCheckIn} />

      <History item={item} />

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
