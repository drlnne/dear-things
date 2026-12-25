import { useState } from 'react'
import { APPEARANCES, changeAppearance, getAppearance } from './appearance.js'
import { LANGUAGES, t } from './i18n/index.js'
import Backup from './Backup.jsx'
import Choices from './Choices.jsx'
import Icon from './Icon.jsx'
import Install from './Install.jsx'
import './Settings.css'

export default function Settings({
  items,
  language,
  backLabel,
  onBack,
  onChangeLanguage,
  onRestore,
  onOpenWhy,
}) {
  const [appearance, setAppearance] = useState(getAppearance)

  return (
    <main className="screen settings">
      <button type="button" className="header-link" onClick={onBack}>
        <Icon name="back" size={20} />
        {backLabel}
      </button>

      <h1>{t('settings.title')}</h1>

      <fieldset className="setting">
        <legend>{t('settings.language')}</legend>
        <Choices
          name="language"
          options={LANGUAGES.map((name) => ({
            value: name,
            label: t(`language.${name}`),
            lang: name,
          }))}
          value={language}
          onChange={onChangeLanguage}
        />
      </fieldset>

      <fieldset className="setting">
        <legend>{t('settings.appearance')}</legend>
        <Choices
          name="appearance"
          options={APPEARANCES.map((name) => ({
            value: name,
            label: t(`appearance.${name}`),
          }))}
          value={appearance}
          onChange={(newAppearance) => {
            changeAppearance(newAppearance)
            setAppearance(newAppearance)
          }}
        />
      </fieldset>

      <Backup items={items} onRestore={onRestore} />

      <Install hasItems={items.length > 0} />

      <button type="button" className="settings-why" onClick={onOpenWhy}>
        <span>
          <strong>{t('why.title')}</strong>
          <span>{t('why.subtitle')}</span>
        </span>
        <Icon name="next" size={20} />
      </button>
    </main>
  )
}
