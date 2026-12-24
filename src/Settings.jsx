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
  return (
    <main className="screen settings">
      <button type="button" className="header-link" onClick={onBack}>
        <Icon name="back" size={20} />
        {backLabel}
      </button>

      <h1>{t('settings.title')}</h1>

      <fieldset className="languages">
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
