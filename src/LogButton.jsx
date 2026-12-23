import { useState } from 'react'
import { t } from './i18n/index.js'
import './LogButton.css'

// The round +1 button. "label" is what screen readers say, such as "+1 wear for Wool coat".
export default function LogButton({ label, onLog }) {
  const [taps, setTaps] = useState(0)

  function handleClick() {
    setTaps(taps + 1)
    onLog()
  }

  // When a key changes, React draws that element again from scratch.
  // Here that restarts the animation on every tap.
  const animated = taps > 0 ? 'animated' : ''

  return (
    <button type="button" className="log-button" aria-label={label} onClick={handleClick}>
      <span key={`halo-${taps}`} className={`log-halo ${animated}`} />
      <span key={`face-${taps}`} className={`log-face ${animated}`}>
        {t('log.plusOne')}
      </span>
    </button>
  )
}
