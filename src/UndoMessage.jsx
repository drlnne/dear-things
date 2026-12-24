import { t } from './i18n/index.js'
import './UndoMessage.css'

// The dark message shown after logging uses. message is { title, text }, or null.
// text is optional.
// role="status" makes screen readers read the message out when it appears,
// so this outer element stays on the page even when there is no message.
export default function UndoMessage({ message, onUndo }) {
  return (
    <div className="undo-area" role="status">
      {message && (
        <div className="undo-message">
          <p>
            <span className="undo-name">{message.title}</span>
            {message.text && <span className="undo-done">{message.text}</span>}
          </p>
          <button type="button" onClick={onUndo}>
            {t('log.undo')}
          </button>
        </div>
      )}
    </div>
  )
}
