import { t } from './i18n/index.js'
import { SEASONS } from './seasons.js'
import Choices from './Choices.jsx'
import './SeasonField.css'

// When something is in season. The line under the pills says which months that means.
export default function SeasonField({ value, onChange }) {
  return (
    <fieldset className="season">
      <legend className="field-label">{t('season.label')}</legend>
      <Choices
        name="season"
        soft
        options={['all', ...SEASONS].map((season) => ({
          value: season,
          label: t(`season.${season}`),
        }))}
        value={value}
        onChange={onChange}
      />
      {/* Screen readers read the new line out after each choice */}
      <p className="season-hint" aria-live="polite">
        {t(`season.hint.${value}`)}
      </p>
    </fieldset>
  )
}
