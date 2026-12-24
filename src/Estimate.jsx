import { useState } from 'react'
import { getUnit, parsePrice, parseWholeNumber } from './calculations.js'
import { changeCategory, changePrice } from './goalRules.js'
import { formatAmount, formatPrice, t, tCount } from './i18n/index.js'
import { EMPTY_FORM } from './ItemForm.jsx'
import { getEstimatedTime } from './rhythm.js'
import { isRhythmValid } from './validateItem.js'
import CategoryField from './CategoryField.jsx'
import Coco from './Coco.jsx'
import Field from './Field.jsx'
import GoalFields from './GoalFields.jsx'
import Icon from './Icon.jsx'
import RhythmField from './RhythmField.jsx'
import './Estimate.css'

// What is still missing for an estimate, as a text key, or null when it's complete
function getMissing(form) {
  if (form.price.trim() === '') return 'estimate.needsPrice'
  if (parsePrice(form.price) === null) return 'error.price'
  if (!form.category) return 'estimate.needsCategory'
  if (form.targetCost === null) return 'error.targetCost'
  if (!parseWholeNumber(form.targetUses)) return 'error.targetUses'
  return null
}

// "60 wears to become Treasured", and how long that takes
function Answer({ form }) {
  const unit = getUnit(form)
  const uses = parseWholeNumber(form.targetUses)
  const times = isRhythmValid(form.rhythmTimes) ? parseWholeNumber(form.rhythmTimes) : null
  const time = times && getEstimatedTime(uses, { times, per: form.rhythmPer })
  const cost = t(`card.cost.${unit}`, { price: formatPrice(form.targetCost) })

  return (
    <>
      <p className="estimate-uses">{tCount(`details.count.${unit}`, uses)}</p>
      <p>{t('estimate.goal', { cost })}</p>
      {time && (
        <p className="estimate-time">
          {t('estimate.time', {
            pace: tCount(`estimate.pace.${form.rhythmPer}`, times),
            time: tCount(`estimate.time.${time.unit}`, time.count),
          })}
        </p>
      )}
    </>
  )
}

// How much something would need to be used, before buying it. Nothing here is saved.
// draft is what was already typed on the item form.
export default function Estimate({ draft, onBack, onBought }) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...draft })
  const price = parsePrice(form.price)
  const missing = getMissing(form)

  function update(changes) {
    setForm({ ...form, ...changes })
  }

  return (
    <main className="screen item-form estimate">
      <header>
        <button type="button" className="header-link" onClick={onBack}>
          <Icon name="back" size={20} />
          {t('form.title')}
        </button>
        <h1>{t('estimate.title')}</h1>
      </header>

      <Field
        id="price"
        label={t('form.price')}
        value={form.price}
        inputMode="decimal"
        onChange={(event) => update(changePrice(form, event.target.value))}
        // When you leave the field, 12,5 is tidied up to 12.50
        onBlur={() => price && update({ price: formatAmount(price) })}
      />

      <CategoryField
        value={form.category}
        onChange={(category) => update(changeCategory(form, category))}
      />

      <RhythmField
        label={t('estimate.rhythm')}
        times={form.rhythmTimes}
        per={form.rhythmPer}
        error={isRhythmValid(form.rhythmTimes) ? undefined : 'error.rhythm'}
        onChangeTimes={(rhythmTimes) => update({ rhythmTimes })}
        onChangePer={(rhythmPer) => update({ rhythmPer })}
      />

      {/* role="status" makes screen readers read the answer when it changes */}
      <section className="estimate-answer" role="status">
        {missing ? <p>{t(missing)}</p> : <Answer form={form} />}
      </section>

      {!missing && (
        <div className="estimate-question">
          <Coco pose="sit" />
          <p>{t('estimate.question')}</p>
        </div>
      )}

      {form.category && <GoalFields form={form} errors={{}} onChange={update} />}

      {!missing && (
        <button type="button" className="main-button" onClick={() => onBought(form)}>
          {t('estimate.bought')}
        </button>
      )}
    </main>
  )
}
