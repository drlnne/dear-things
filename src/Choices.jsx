import './Choices.css'

// Pills next to each other, where you pick one. options is a list of { value, label, lang }.
// lang is only needed for a label in another language, so screen readers pronounce it well.
// soft is for a form, so the pills don't compete with its save button.
export default function Choices({ name, options, value, soft, onChange }) {
  return (
    <div className={soft ? 'choices choices-soft' : 'choices'}>
      {options.map((option) => (
        <label key={option.value} className="choice" lang={option.lang}>
          <input
            type="radio"
            name={name}
            className="visually-hidden"
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}
