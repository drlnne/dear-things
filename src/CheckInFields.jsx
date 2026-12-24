import { FEELINGS, SOURCES } from './checkIn.js'
import { t } from './i18n/index.js'
import './CheckInFields.css'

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
export default function CheckInFields({ form, onChange }) {
  return (
    <section className="form-card">
      <h2>{t('checkIn.title')}</h2>
      <p className="form-card-hint">{t('checkIn.hint')}</p>
      <CheckInQuestion
        name="feeling"
        answers={FEELINGS}
        value={form.feeling}
        onChange={(feeling) => onChange({ feeling })}
      />
      <CheckInQuestion
        name="source"
        answers={SOURCES}
        value={form.source}
        onChange={(source) => onChange({ source })}
      />
    </section>
  )
}
