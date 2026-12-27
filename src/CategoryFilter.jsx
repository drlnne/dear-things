import { useEffect, useRef } from 'react'
import { t } from './i18n/index.js'
import './CategoryFilter.css'

// The pills above the list. They stay on one row, which slides sideways when they don't all fit.
export default function CategoryFilter({ categories, chosen, onChange }) {
  const row = useRef(null)
  const chosenPill = useRef(null)
  const isOpen = useRef(false)

  // Slides the row until the chosen pill is in the middle, or as close as the row can go.
  // At once when the list opens, and gliding when another category is chosen after that.
  useEffect(() => {
    const pill = chosenPill.current
    row.current.scrollTo({
      left: pill.offsetLeft - (row.current.clientWidth - pill.offsetWidth) / 2,
      behavior: isOpen.current ? 'auto' : 'instant', // auto follows CategoryFilter.css
    })
    isOpen.current = true
  }, [chosen])

  return (
    <fieldset className="filter" ref={row}>
      <legend className="visually-hidden">{t('filter.label')}</legend>
      {['all', ...categories].map((option) => (
        <label
          key={option}
          className="filter-choice"
          ref={option === chosen ? chosenPill : undefined}
        >
          <input
            type="radio"
            name="filter"
            className="visually-hidden"
            checked={chosen === option}
            onChange={() => onChange(option)}
          />
          {t(option === 'all' ? 'filter.all' : `category.${option}`)}
        </label>
      ))}
    </fieldset>
  )
}
