import { useRef, useState } from 'react'
import {
  SUGGESTED_COST,
  getTargetCost,
  getTargetUses,
  getToday,
  parsePrice,
  parseWholeNumber,
} from './calculations.js'
import { formatAmount, formatPrice, t } from './i18n/index.js'
import { validateItem } from './validateItem.js'
import Field from './Field.jsx'
import Icon from './Icon.jsx'
import RhythmField from './RhythmField.jsx'
import './ItemForm.css'

const CATEGORIES = ['clothes', 'beauty', 'tech']

// What the form starts with. Fields hold text, exactly as typed.
// targetCost is the exact number behind targetCostText: €33.33 is really 33.3333...
const EMPTY_FORM = {
  name: '',
  category: null,
  price: '',
  startingUses: '',
  rhythmTimes: '',
  rhythmPer: 'week',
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
    targetCost: item.targetCost,
    targetCostText: formatPrice(item.targetCost),
    targetUses: String(item.targetUses),
    // A goal that isn't the category's suggestion was chosen by hand
    goalEdited: item.targetCost !== SUGGESTED_COST[item.category],
  }
}

// The form for adding an item, or for editing one when it receives an item
export default function ItemForm({ item, onSave, onCancel, onDelete }) {
  const [form, setForm] = useState(() =>
    item ? fillForm(item) : { ...EMPTY_FORM, purchaseDate: getToday() },
  )
  const [triedToSave, setTriedToSave] = useState(false)
  const formElement = useRef(null)

  // Errors show only after a first try, then disappear as soon as they are fixed
  const errors = triedToSave ? validateItem(form) : {}
  const price = parsePrice(form.price)

  function update(changes) {
    setForm({ ...form, ...changes })
  }

  // Target uses for a price and a target cost, as text for the field
  function usesText(newPrice, newCost) {
    return newPrice && newCost ? String(getTargetUses(newPrice, newCost)) : ''
  }

  // Editing the price keeps the target cost and recalculates the target uses
  function changePrice(text) {
    update({ price: text, targetUses: usesText(parsePrice(text), form.targetCost) })
  }

  // Picking a category suggests a goal, unless the goal was already edited by hand
  function changeCategory(category) {
    if (form.goalEdited) {
      update({ category })
      return
    }
    const targetCost = SUGGESTED_COST[category]
    update({
      category,
      targetCost,
      targetCostText: formatPrice(targetCost),
      targetUses: usesText(price, targetCost),
    })
  }

  function changeTargetCost(text) {
    const targetCost = parsePrice(text)
    update({
      targetCostText: text,
      targetCost,
      targetUses: targetCost ? usesText(price, targetCost) : form.targetUses,
      goalEdited: true,
    })
  }

  function changeTargetUses(text) {
    const uses = parseWholeNumber(text)
    // While the field is empty or 0, keep the last target cost
    if (!uses) {
      update({ targetUses: text, goalEdited: true })
      return
    }
    const targetCost = getTargetCost(price, uses)
    update({
      targetUses: text,
      targetCost,
      targetCostText: formatPrice(targetCost),
      goalEdited: true,
    })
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

      <fieldset className="categories" data-field="category">
        <legend className="field-label">{t('form.category')}</legend>
        <div className="category-choices">
          {CATEGORIES.map((category) => (
            <label key={category} className={`category category-${category}`}>
              <input
                type="radio"
                name="category"
                className="visually-hidden"
                checked={form.category === category}
                onChange={() => changeCategory(category)}
              />
              <Icon name={category} />
              {t(`category.${category}`)}
            </label>
          ))}
        </div>
        {errors.category && <p className="field-error">{t(errors.category)}</p>}
      </fieldset>

      <div className="two-columns">
        <div data-field="price">
          <Field
            id="price"
            label={t('form.price')}
            error={errors.price}
            value={form.price}
            inputMode="decimal"
            onChange={(event) => changePrice(event.target.value)}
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
          times={form.rhythmTimes}
          per={form.rhythmPer}
          error={errors.rhythm}
          onChangeTimes={(rhythmTimes) => update({ rhythmTimes })}
          onChangePer={(rhythmPer) => update({ rhythmPer })}
        />
      </div>

      {form.category && (
        <section className="goal">
          <h2>{t('goal.title')}</h2>
          <p className="goal-hint">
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
                onChange={(event) => changeTargetCost(event.target.value)}
                onBlur={() =>
                  form.targetCost && update({ targetCostText: formatPrice(form.targetCost) })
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
                onChange={(event) => changeTargetUses(event.target.value)}
              />
            </div>
          </div>
        </section>
      )}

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
