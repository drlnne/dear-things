import { getUnit } from './calculations.js'
import { t } from './i18n/index.js'
import './UndoMessage.css'

// The dark message shown after a +1. "item" is the one just logged, or undefined.
// role="status" makes screen readers read the message out when it appears,
// so this outer element stays on the page even when there is no message.
export default function UndoMessage({ item, onUndo }) {
  return (
    <div className="undo-area" role="status">
      {item && (
        <div className="undo-message">
          <p>
            <span className="undo-name">{item.name}</span>
            <span className="undo-done">{t(`log.done.${getUnit(item)}`)}</span>
          </p>
          <button type="button" onClick={onUndo}>
            {t('log.undo')}
          </button>
        </div>
      )}
    </div>
  )
}
