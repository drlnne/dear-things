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
import './AddItem.css'

const CATEGORIES = ['clothes', 'beauty', 'tech']

export default function AddItem({ onSave, onCancel }) {
  // What is in the form right now. Fields hold text, exactly as typed.
  // targetCost is the exact number behind targetCostText: €33.33 is really 33.3333...
  const [form, setForm] = useState({
    name: '',
    category: null,
    price: '',
    purchaseDate: getToday(),
    startingUses: '',
    targetCost: null,
    targetCostText: '',
    targetUses: '',
    goalEdited: false,
  })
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

    onSave({
      id: String(Date.now()),
      name: form.name.trim(),
      category: form.category,
      price,
      purchaseDate: form.purchaseDate,
      startingUses: parseWholeNumber(form.startingUses) ?? 0,
      loggedUses: [],
      targetCost: form.targetCost,
      targetUses: parseWholeNumber(form.targetUses),
      status: 'active',
    })
  }

  return (
    <form className="screen add-item" ref={formElement} onSubmit={handleSubmit} noValidate>
      <header className="add-header">
        <button type="button" className="text-button" onClick={onCancel}>
          {t('form.cancel')}
        </button>
        <h1>{t('form.title')}</h1>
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

      {form.category && (
        <section className="goal">
          <h2>{t('goal.title')}</h2>
          <p className="goal-hint">
            {t(price ? `goal.hint.${form.category}` : 'goal.needsPrice')}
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
    </form>
  )
}
