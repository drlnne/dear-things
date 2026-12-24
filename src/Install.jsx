import { t } from './i18n/index.js'
import './Install.css'

// True when the app was opened from its icon. The second check is for older iPhones.
function isInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
}

// How to put the app on the home screen. There's nothing to explain once it's installed.
export default function Install({ hasItems }) {
  if (isInstalled()) return null

  return (
    <section className="install">
      <h2>{t('install.title')}</h2>
      <p>{t('install.text')}</p>
      <dl>
        <div>
          <dt>{t('install.iphone')}</dt>
          <dd>{t('install.iphoneSteps')}</dd>
        </div>
        <div>
          <dt>{t('install.android')}</dt>
          <dd>{t('install.androidSteps')}</dd>
        </div>
      </dl>
      {hasItems && <p className="install-backup">{t('install.backupFirst')}</p>}
    </section>
  )
}
