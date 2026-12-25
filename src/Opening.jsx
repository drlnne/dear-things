import { useEffect } from 'react'
import { t } from './i18n/index.js'
import Coco from './Coco.jsx'
import './Opening.css'

// How long it stays, in milliseconds. The last 300 are the fade-out in Opening.css.
const HELLO_TIME = 1200

// Coco sits on top of the first screen for a moment, each time the app starts fresh.
// index.html decides when. Screen readers skip it: the app underneath is already there for them.
export default function Opening({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, HELLO_TIME)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="opening" aria-hidden="true" onClick={onDone}>
      <Coco pose="sit" />
      <p>{t('app.name')}</p>
    </div>
  )
}
