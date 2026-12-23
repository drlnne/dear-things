import { t } from './i18n/index.js'
import DateInput from './DateInput.jsx'

// One form field: its label, its input, and its error message if there is one.
// Everything else it receives (value, onChange...) goes straight to the input.
export default function Field({ id, label, error, type, ...inputProps }) {
  const Input = type === 'date' ? DateInput : 'input'
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        type={type}
        className="field-input"
        autoComplete="off"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="field-error">
          {t(error)}
        </p>
      )}
    </div>
  )
}
