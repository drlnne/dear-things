import { t } from './i18n/index.js'
import './Frame.css'

const BLOBS = ['clothes', 'tech', 'beauty']

// What sits on both sides of the app on a computer. It is only decoration:
// screen readers skip it, and Frame.css hides it when there isn't enough room.
export default function Frame() {
  return (
    <div className="frame" aria-hidden="true">
      <div className="frame-words">
        <p className="frame-name">{t('app.name')}</p>
        <p className="frame-tagline">{t('welcome.tagline')}</p>
      </div>
      <div className="frame-blobs">
        {BLOBS.map((category) => (
          <span key={category} className={`frame-blob category-${category}`} />
        ))}
      </div>
    </div>
  )
}
