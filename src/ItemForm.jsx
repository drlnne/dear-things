import { useRef, useState } from 'react'
import { SUGGESTED_COST, getToday, parsePrice, parseWholeNumber } from './calculations.js'
import { changeCategory, changePrice } from './goalRules.js'
import { formatAmount, formatPrice, t } from './i18n/index.js'
import { validateItem } from './validateItem.js'
import CategoryField from './CategoryField.jsx'
import CheckInFields from './CheckInFields.jsx'
import Field from './Field.jsx'
import GoalFields from './GoalFields.jsx'
import Icon from './Icon.jsx'
import RhythmField from './RhythmField.jsx'
import './ItemForm.css'

// What the form starts with. Fields hold text, exactly as typed.
// targetCost is the exact number behind targetCostText: €33.33 is really 33.3333...
export const EMPTY_FORM = {
  name: '',
  category: null,
  price: '',
  startingUses: '',
  rhythmTimes: '',
  rhythmPer: 'week',
  feeling: null,
  source: null,
  targetCost: null,
  targetCostText: '',
  targetUses: '',
  goalEdited: false,
}

// Turns a saved item back into text for the fields
function fillForm(item) {
  return {
    name: item.name,
    category: item.category,
    price: formatAmount(item.price),
    purchaseDate: item.purchaseDate,
    startingUses: String(item.startingUses),
    rhythmTimes: item.rhythm ? String(item.rhythm.times) : '',
    rhythmPer: item.rhythm?.per ?? 'week',
    feeling: item.feeling ?? null,
    source: item.source ?? null,
    targetCost: item.targetCost,
    targetCostText: formatPrice(item.targetCost),
    targetUses: String(item.targetUses),
    // A goal that isn't the category's suggestion was chosen by hand
    goalEdited: item.targetCost !== SUGGESTED_COST[item.category],
  }
}

// The form for adding an item, or for editing one when it receives an item.
// draft is what a new item already has, after a visit to the estimate screen.
export default function ItemForm({ item, draft, onSave, onCancel, onDelete, onEstimate }) {
  const [form, setForm] = useState(() =>
    item ? fillForm(item) : { ...EMPTY_FORM, purchaseDate: getToday(), ...draft },
  )
  const [triedToSave, setTriedToSave] = useState(false)
  const formElement = useRef(null)

  // Errors show only after a first try, then disappear as soon as they are fixed
  const errors = triedToSave ? validateItem(form) : {}
  const price = parsePrice(form.price)

  function update(changes) {
    setForm({ ...form, ...changes })
  }

  function handleSubmit(event) {
    // Without this, the browser would reload the page
    event.preventDefault()
    setTriedToSave(true)

    const problems = validateItem(form)
    const firstProblem = Object.keys(problems)[0]
    if (firstProblem) {
      // Bring the first field to fix into view
      formElement.current.querySelector(`[data-field="${firstProblem}"] input`).focus()
      return
    }

    const times = parseWholeNumber(form.rhythmTimes)

    // Only what is in the form. The logged uses and the status are not touched here.
    onSave({
      name: form.name.trim(),
      category: form.category,
      price,
      purchaseDate: form.purchaseDate,
      startingUses: parseWholeNumber(form.startingUses) ?? 0,
      // An empty field means no rhythm
      rhythm: times ? { times, per: form.rhythmPer } : null,
      feeling: form.feeling,
      source: form.source,
      targetCost: form.targetCost,
      targetUses: parseWholeNumber(form.targetUses),
    })
  }

  return (
    <form className="screen item-form" ref={formElement} onSubmit={handleSubmit} noValidate>
      <header className="form-header">
        <button type="button" className="text-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
        <h1>{t(item ? 'form.titleEdit' : 'form.title')}</h1>
      </header>

      {!item && (
        <button type="button" className="estimate-link" onClick={() => onEstimate(form)}>
          {t('estimate.open')}
          <Icon name="next" size={18} />
        </button>
      )}

      <div data-field="name">
        <Field
          id="name"
          label={t('form.name')}
          error={errors.name}
          value={form.name}
          maxLength={60}
          onChange={(event) => update({ name: event.target.value })}
        />
      </div>

      <CategoryField
        value={form.category}
        error={errors.category}
        onChange={(category) => update(changeCategory(form, category))}
      />

      <div className="two-columns">
        <div data-field="price">
          <Field
            id="price"
            label={t('form.price')}
            error={errors.price}
            value={form.price}
            inputMode="decimal"
            onChange={(event) => update(changePrice(form, event.target.value))}
            // When you leave the field, 12,5 is tidied up to 12.50
            onBlur={() => price && update({ price: formatAmount(price) })}
          />
        </div>
        <div data-field="purchaseDate">
          <Field
            id="purchaseDate"
            label={t('form.purchaseDate')}
            error={errors.purchaseDate}
            type="date"
            max={getToday()}
            value={form.purchaseDate}
            onChange={(event) => update({ purchaseDate: event.target.value })}
          />
        </div>
      </div>

      <div data-field="startingUses">
        <Field
          id="startingUses"
          label={t('form.startingUses')}
          error={errors.startingUses}
          value={form.startingUses}
          inputMode="numeric"
          onChange={(event) => update({ startingUses: event.target.value })}
        />
      </div>

      <div data-field="rhythm">
        <RhythmField
          label={t('rhythm.label')}
          times={form.rhythmTimes}
          per={form.rhythmPer}
          error={errors.rhythm}
          onChangeTimes={(rhythmTimes) => update({ rhythmTimes })}
          onChangePer={(rhythmPer) => update({ rhythmPer })}
        />
      </div>

      <CheckInFields form={form} onChange={update} />

      {form.category && <GoalFields form={form} errors={errors} onChange={update} />}

      <button type="submit" className="main-button">
        {t('form.save')}
      </button>

      {item && (
        <button type="button" className="text-button delete-link" onClick={onDelete}>
          {t('delete.open')}
        </button>
      )}
    </form>
  )
}
