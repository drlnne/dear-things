import { t } from './i18n/index.js'
import Icon from './Icon.jsx'

const CATEGORIES = ['clothes', 'beauty', 'tech']

// The three category blobs, where you pick one
export default function CategoryField({ value, error, onChange }) {
  return (
    <fieldset className="categories" data-field="category">
      <legend className="field-label">{t('form.category')}</legend>
      <div className="category-choices">
        {CATEGORIES.map((category) => (
          <label key={category} className={`category category-${category}`}>
            <input
              type="radio"
              name="category"
              className="visually-hidden"
              checked={value === category}
              onChange={() => onChange(category)}
            />
            <Icon name={category} />
            {t(`category.${category}`)}
          </label>
        ))}
      </div>
      {error && <p className="field-error">{t(error)}</p>}
    </fieldset>
  )
}
