import { useEffect, useRef } from 'react'
import './Question.css'

// A small window on top of the screen. "children" are its fields and buttons.
// onClose runs when the Escape key, or Back on some phones, closes it.
export default function Question({ title, text, onClose, children }) {
  const dialog = useRef(null)

  // showModal() opens the window above everything else and keeps the keyboard inside it
  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="question"
      aria-labelledby="question-title"
      aria-describedby="question-text"
      onClose={onClose}
    >
      <h2 id="question-title">{title}</h2>
      <p id="question-text">{text}</p>
      {children}
    </dialog>
  )
}
