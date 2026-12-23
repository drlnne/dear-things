import { useEffect, useRef } from 'react'
import { getTotalUses, getUnit } from './calculations.js'
import { t, tCount } from './i18n/index.js'
import './DeleteQuestion.css'

// Asks before an item is deleted. "Keep it" comes first, so it is the safe default.
export default function DeleteQuestion({ item, onKeep, onDelete }) {
  const dialog = useRef(null)
  const uses = getTotalUses(item)

  // showModal() opens the question above the form and keeps the keyboard inside it
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  // "Keep it" and the Escape key both close the dialog, and closing it calls onKeep
  return (
    <dialog
      ref={dialog}
      className="delete-question"
      aria-labelledby="delete-title"
      aria-describedby="delete-text"
      onClose={onKeep}
    >
      <h2 id="delete-title">{t('delete.title', { name: item.name })}</h2>
      <p id="delete-text">
        {uses === 0 ? t('delete.text') : tCount(`delete.text.${getUnit(item)}`, uses)}
      </p>
      <div className="delete-buttons">
        <button type="button" className="main-button" onClick={() => dialog.current.close()}>
          {t('delete.keep')}
        </button>
        <button type="button" className="main-button delete-confirm" onClick={onDelete}>
          {t('delete.confirm')}
        </button>
      </div>
    </dialog>
  )
}
