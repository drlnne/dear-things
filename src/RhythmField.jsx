import { t } from './i18n/index.js'
import { PERIOD_DAYS } from './rhythm.js'
import Choices from './Choices.jsx'
import './RhythmField.css'

// "About 3 times per week". Leaving the number empty means no rhythm.
export default function RhythmField({ label, times, per, error, onChangeTimes, onChangePer }) {
  return (
    <fieldset className="rhythm">
      <legend className="field-label">{label}</legend>
      <div className="rhythm-times">
        <span>{t('rhythm.about')}</span>
        <input
          id="rhythm"
          className="field-input"
          inputMode="numeric"
          autoComplete="off"
          aria-label={t('rhythm.times')}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'rhythm-error' : undefined}
          value={times}
          onChange={(event) => onChangeTimes(event.target.value)}
        />
        <span>{t('rhythm.timesPer')}</span>
      </div>
      <Choices
        name="rhythm-per"
        soft
        options={Object.keys(PERIOD_DAYS).map((period) => ({
          value: period,
          label: t(`rhythm.per.${period}`),
        }))}
        value={per}
        onChange={onChangePer}
      />
      {error && (
        <p id="rhythm-error" className="field-error">
          {t(error)}
        </p>
      )}
    </fieldset>
  )
}
