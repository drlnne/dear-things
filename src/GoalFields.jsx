import { parsePrice } from './calculations.js'
import { changeTargetCost, changeTargetUses } from './goalRules.js'
import { formatPrice, t } from './i18n/index.js'
import Field from './Field.jsx'
import Icon from './Icon.jsx'

// The treasure goal: a cost per use and a number of uses. Editing one changes the other.
export default function GoalFields({ form, errors, onChange }) {
  const price = parsePrice(form.price)

  return (
    <section className="form-card goal">
      <h2>{t('goal.title')}</h2>
      <p className="form-card-hint">
        {t(price ? `goal.hint.${form.goalEdited ? 'own' : form.category}` : 'goal.needsPrice')}
      </p>
      <div className="goal-fields">
        <div data-field="targetCost">
          <Field
            id="targetCost"
            label={t('goal.cost')}
            error={errors.targetCost}
            value={form.targetCostText}
            inputMode="decimal"
            onChange={(event) => onChange(changeTargetCost(form, event.target.value))}
            onBlur={() =>
              form.targetCost && onChange({ targetCostText: formatPrice(form.targetCost) })
            }
          />
        </div>
        <span className="goal-swap">
          <Icon name="swap" size={20} />
        </span>
        <div data-field="targetUses">
          <Field
            id="targetUses"
            label={t('goal.uses')}
            error={errors.targetUses}
            value={form.targetUses}
            inputMode="numeric"
            disabled={!price}
            onChange={(event) => onChange(changeTargetUses(form, event.target.value))}
          />
        </div>
      </div>
    </section>
  )
}
