import { t } from './i18n/index.js'
import Icon from './Icon.jsx'
import './BottomBar.css'

// The bar at the bottom of the list: Items, + and Finished
export default function BottomBar({ screen, onNavigate }) {
  function tab(name) {
    return (
      <button
        type="button"
        className="bar-tab"
        aria-current={screen === name ? 'page' : undefined}
        onClick={() => onNavigate(name)}
      >
        <Icon name={name} size={19} />
        {t(`nav.${name}`)}
      </button>
    )
  }

  return (
    <nav className="bottom-bar" aria-label={t('nav.label')}>
      {tab('items')}
      <button
        type="button"
        className="add-button"
        aria-label={t('list.add')}
        onClick={() => onNavigate('add')}
      >
        <Icon name="plus" />
      </button>
      {tab('finished')}
    </nav>
  )
}
