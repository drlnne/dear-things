import { t } from './i18n/index.js'
import BottomBar from './BottomBar.jsx'
import ItemCard from './ItemCard.jsx'
import UndoMessage from './UndoMessage.jsx'
import './ItemList.css'

// The Items and Finished screens. They look the same but show different items.
export default function ItemList({ items, screen, lastLoggedItem, onNavigate, onLog, onUndo }) {
  const showFinished = screen === 'finished'
  const status = showFinished ? 'finished' : 'active'
  const visibleItems = items.filter((item) => item.status === status)

  return (
    <>
      <main className="screen item-list">
        <h1>{t(showFinished ? 'finished.title' : 'list.title')}</h1>

        {visibleItems.length > 0 && (
          <ul>
            {visibleItems.map((item) => (
              <ItemCard key={item.id} item={item} onLog={onLog} />
            ))}
          </ul>
        )}

        {visibleItems.length === 0 && showFinished && (
          <p className="empty-text">{t('finished.empty')}</p>
        )}

        {visibleItems.length === 0 && !showFinished && (
          <div className="empty">
            <h2>{t('empty.title')}</h2>
            <p className="empty-text">{t('empty.text')}</p>
            <button type="button" className="main-button" onClick={() => onNavigate('add')}>
              {/* "First" is only true when there are no finished items either */}
              {t(items.length === 0 ? 'empty.addFirst' : 'list.add')}
            </button>
          </div>
        )}
      </main>

      <UndoMessage item={lastLoggedItem} onUndo={onUndo} />
      <BottomBar screen={screen} onNavigate={onNavigate} />
    </>
  )
}
