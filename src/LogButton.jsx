import { useState } from 'react'
import './LogButton.css'

// The +1 button: round on a card, wide on the details screen.
// "children" is the text inside it. "label" is what screen readers say instead, if given.
export default function LogButton({ label, wide = false, onLog, children }) {
  const [taps, setTaps] = useState(0)

  function handleClick() {
    setTaps(taps + 1)
    // One very short buzz, on phones that let web apps do that. iPhones don't.
    navigator.vibrate?.(15)
    onLog()
  }

  // When a key changes, React draws that element again from scratch.
  // Here that restarts the animation on every tap.
  const animated = taps > 0 ? 'animated' : ''

  return (
    <button
      type="button"
      className={wide ? 'log-button wide' : 'log-button'}
      aria-label={label}
      onClick={handleClick}
    >
      <span key={`halo-${taps}`} className={`log-halo ${animated}`} />
      <span key={`face-${taps}`} className={`log-face ${animated}`}>
        {children}
      </span>
    </button>
  )
}
