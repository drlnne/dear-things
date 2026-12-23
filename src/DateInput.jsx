import { formatDate, t } from './i18n/index.js'
import Icon from './Icon.jsx'
import './DateInput.css'

// Keys that would change the date bit by bit, in the browser's own hidden order
const EDITING_KEYS = /^([0-9]|Backspace|Delete|ArrowUp|ArrowDown)$/

// The browser writes dates in its own language, such as 12/23/2026 on an American one.
// So its text is hidden in the CSS, and ours is shown on top. Its calendar still opens.
export default function DateInput(inputProps) {
  function handleKeyDown(event) {
    if (!EDITING_KEYS.test(event.key)) return
    event.preventDefault()
    event.target.showPicker?.()
  }

  return (
    <div className="date-input">
      <input type="date" onKeyDown={handleKeyDown} {...inputProps} />
      <span className="date-input-text" aria-hidden="true">
        {inputProps.value ? formatDate(inputProps.value) : t('form.dateEmpty')}
        <Icon name="calendar" size={18} />
      </span>
    </div>
  )
}
