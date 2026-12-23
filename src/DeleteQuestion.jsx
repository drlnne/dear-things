import { getTotalUses, getUnit } from './calculations.js'
import { t, tCount } from './i18n/index.js'
import Question from './Question.jsx'
import './DeleteQuestion.css'

// Asks before an item is deleted. "Keep it" comes first, so it is the safe default.
export default function DeleteQuestion({ item, onKeep, onDelete }) {
  const uses = getTotalUses(item)

  return (
    <Question
      title={t('delete.title', { name: item.name })}
      text={uses === 0 ? t('delete.text') : tCount(`delete.text.${getUnit(item)}`, uses)}
      onClose={onKeep}
    >
      <div className="question-buttons">
        <button type="button" className="main-button" onClick={onKeep}>
          {t('delete.keep')}
        </button>
        <button type="button" className="main-button delete-confirm" onClick={onDelete}>
          {t('delete.confirm')}
        </button>
      </div>
    </Question>
  )
}
