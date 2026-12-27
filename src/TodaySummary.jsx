import { getNewLevel, getTotalUses, getUnit } from './calculations.js'
import { t, tCount } from './i18n/index.js'
import Coco from './Coco.jsx'
import LevelTag from './LevelTag.jsx'
import './TodaySummary.css'

// What this use changed for one item. before is the same item without the use.
function getChange(before, item) {
  const newLevel = getNewLevel(before, item)
  return { item, newLevel, firstUse: getTotalUses(before) === 0 }
}

function getChangeText({ item, newLevel, firstUse }) {
  if (newLevel === 'treasured') return t('celebration.title')

  const news = []
  if (firstUse) news.push(t('summary.firstUse'))
  if (newLevel) news.push(t('log.newLevel', { level: t(`level.${newLevel}`) }))
  if (news.length > 0) return news.join(' · ')

  return tCount(`details.count.${getUnit(item)}`, getTotalUses(item))
}

// Shown after "Log today": one line for each item.
// before holds the logged items as they were, without today's use.
export default function TodaySummary({ items, before, onCelebrate, onEdit, onDone }) {
  const changes = before.map((old) =>
    getChange(
      old,
      items.find((item) => item.id === old.id),
    ),
  )
  const hasNews = changes.some(({ newLevel, firstUse }) => newLevel || firstUse)

  return (
    <main className="screen summary">
      <div className="summary-top">
        {hasNews && <Coco pose="joy" />}
        <h1>{t('summary.title')}</h1>
        <p>{tCount('summary.text', changes.length)}</p>
      </div>

      <ul>
        {changes.map((change) => {
          const { item, newLevel, firstUse } = change
          return (
            <li key={item.id}>
              <LevelTag item={item} small justRose={newLevel !== null} />
              <span className="summary-item">
                <span className="summary-name">{item.name}</span>
                <span className={newLevel || firstUse ? 'summary-news' : 'summary-count'}>
                  {getChangeText(change)}
                </span>
              </span>
              {newLevel === 'treasured' && (
                <button
                  type="button"
                  aria-label={t('summary.celebrate.label', { name: item.name })}
                  onClick={() => onCelebrate(item.id)}
                >
                  {t('summary.celebrate')}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      <div className="bottom-buttons">
        <button type="button" className="quiet-button" onClick={onEdit}>
          {t('details.edit')}
        </button>
        <button type="button" className="main-button" onClick={onDone}>
          {t('summary.done')}
        </button>
      </div>
    </main>
  )
}
