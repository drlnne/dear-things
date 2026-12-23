import { useState } from 'react'
import { getUnit } from './calculations.js'
import { formatDate, t, tCount } from './i18n/index.js'
import Icon from './Icon.jsx'
import Question from './Question.jsx'
import './SuggestionCard.css'

// Turns the suggestions into { itemId: uses }
function getCounts(suggestions) {
  return Object.fromEntries(suggestions.map(({ item, uses }) => [item.id, uses]))
}

// The window to change each number before adding
function AdjustQuestion({ suggestions, onAdd, onCancel }) {
  const [counts, setCounts] = useState(() => getCounts(suggestions))
  const nothingUsed = Object.values(counts).every((uses) => uses === 0)

  return (
    <Question title={t('rhythm.adjust.title')} text={t('rhythm.adjust.text')} onClose={onCancel}>
      <ul className="adjust-list">
        {suggestions.map(({ item }) => {
          const uses = counts[item.id]
          return (
            <li key={item.id}>
              <span className="adjust-name">{item.name}</span>
              <button
                type="button"
                aria-label={t('rhythm.less', { name: item.name })}
                disabled={uses === 0}
                onClick={() => setCounts({ ...counts, [item.id]: uses - 1 })}
              >
                <Icon name="minus" size={20} />
              </button>
              <output>{uses}</output>
              <button
                type="button"
                aria-label={t('rhythm.more', { name: item.name })}
                onClick={() => setCounts({ ...counts, [item.id]: uses + 1 })}
              >
                <Icon name="plus" size={20} />
              </button>
            </li>
          )
        })}
      </ul>
      <div className="question-buttons">
        <button type="button" className="quiet-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
        <button type="button" className="main-button" onClick={() => onAdd(counts)}>
          {t(nothingUsed ? 'rhythm.skip' : 'rhythm.add')}
        </button>
      </div>
    </Question>
  )
}

// The card above the list, with the uses that the usual rhythms suggest.
// Nothing is counted until you tap "Add them".
export default function SuggestionCard({ suggestions, onAdd }) {
  const [adjusting, setAdjusting] = useState(false)

  return (
    <section className="suggestions">
      <h2>{t('rhythm.title')}</h2>
      <ul>
        {suggestions.map(({ item, uses }) => (
          <li key={item.id}>
            <span className="suggestion-text">
              <span className="suggestion-name">{item.name}</span>
              <span className="suggestion-since">
                {t('rhythm.since', { date: formatDate(item.rhythm.since) })}
              </span>
            </span>
            <span className="suggestion-uses">{tCount(`details.count.${getUnit(item)}`, uses)}</span>
          </li>
        ))}
      </ul>
      <div className="suggestion-buttons">
        <button type="button" className="quiet-button" onClick={() => setAdjusting(true)}>
          {t('rhythm.adjust')}
        </button>
        <button type="button" className="main-button" onClick={() => onAdd(getCounts(suggestions))}>
          {t('rhythm.add')}
        </button>
      </div>

      {adjusting && (
        <AdjustQuestion
          suggestions={suggestions}
          onAdd={onAdd}
          onCancel={() => setAdjusting(false)}
        />
      )}
    </section>
  )
}
