import { FEELINGS, SOURCES } from './checkIn.js'
import { t } from './i18n/index.js'
import Question from './Question.jsx'
import './CheckInWindow.css'

// One question with its pills. Tapping the chosen pill again removes the answer,
// so these are buttons that are on or off, not radio buttons.
function CheckInQuestion({ name, answers, value, onChange }) {
  return (
    <fieldset className="check-in-question">
      <legend className="field-label">{t(`checkIn.${name}.question`)}</legend>
      <div className="check-in-answers">
        {answers.map((answer) => (
          <button
            key={answer}
            type="button"
            className="check-in-answer"
            aria-pressed={value === answer}
            onClick={() => onChange(value === answer ? null : answer)}
          >
            {t(`checkIn.${name}.${answer}`)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

// How you felt when you bought it, and where you first saw it. Both can be skipped.
// Each answer is saved as soon as it is tapped, so Done only closes the window.
export default function CheckInWindow({ item, onChange, onClose }) {
  return (
    <Question title={t('checkIn.title')} text={t('checkIn.hint')} onClose={onClose}>
      <CheckInQuestion
        name="feeling"
        answers={FEELINGS}
        value={item.feeling}
        onChange={(feeling) => onChange({ feeling })}
      />
      <CheckInQuestion
        name="source"
        answers={SOURCES}
        value={item.source}
        onChange={(source) => onChange({ source })}
      />
      {/* In a form like this, the button closes the window without any extra code */}
      <form method="dialog" className="check-in-done">
        <button className="main-button">{t('checkIn.done')}</button>
      </form>
    </Question>
  )
}
