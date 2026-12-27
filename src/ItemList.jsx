import { getTotalPoints } from './calculations.js'
import { getSuggestions } from './rhythm.js'
import { t, tCount } from './i18n/index.js'
import ActiveItems from './ActiveItems.jsx'
import BottomBar from './BottomBar.jsx'
import Coco from './Coco.jsx'
import Icon from './Icon.jsx'
import ItemCard from './ItemCard.jsx'
import PointsPill from './PointsPill.jsx'
import SuggestionCard from './SuggestionCard.jsx'
import TodayCard from './TodayCard.jsx'
import './ItemList.css'

// The Items and Finished screens. They look the same but show different items.
export default function ItemList({
  items,
  screen,
  today,
  category,
  sort,
  restingOpen,
  onChangeCategory,
  onChangeSort,
  onToggleResting,
  onNavigate,
  onOpen,
  onOpenSettings,
  onOpenShelf,
  onOpenToday,
  onLog,
  onAddSuggestions,
}) {
  const showFinished = screen === 'finished'
  const status = showFinished ? 'finished' : 'active'
  const visibleItems = items.filter((item) => item.status === status)
  const suggestions = showFinished ? [] : getSuggestions(items)

  return (
    <>
      {/* The key makes Items and Finished two separate screens, so switching fades too */}
      <main key={screen} className="screen item-list">
        <header className="list-header">
          <h1>{t(showFinished ? 'finished.title' : 'list.title')}</h1>
          {!showFinished && (
            <PointsPill onClick={onOpenShelf}>
              {tCount('points.balance', getTotalPoints(items))}
              <span className="visually-hidden">, {t('shelf.title')}</span>
            </PointsPill>
          )}
          <button
            type="button"
            className="settings-button"
            aria-label={t('settings.title')}
            onClick={onOpenSettings}
          >
            <Icon name="settings" />
          </button>
        </header>

        {!showFinished && visibleItems.length > 0 && <TodayCard onOpen={onOpenToday} />}

        {suggestions.length > 0 && (
          <SuggestionCard suggestions={suggestions} onAdd={onAddSuggestions} />
        )}

        {visibleItems.length > 0 && !showFinished && (
          // The key starts a fresh list on a new day, so its order is up to date
          <ActiveItems
            key={today}
            items={visibleItems}
            category={category}
            sort={sort}
            restingOpen={restingOpen}
            onChangeCategory={onChangeCategory}
            onChangeSort={onChangeSort}
            onToggleResting={onToggleResting}
            onOpen={onOpen}
            onLog={onLog}
          />
        )}

        {visibleItems.length > 0 && showFinished && (
          <ul>
            {visibleItems.map((item) => (
              <ItemCard key={item.id} item={item} onOpen={onOpen} onLog={onLog} />
            ))}
          </ul>
        )}

        {visibleItems.length === 0 && showFinished && (
          <div className="empty">
            <Coco pose="nap" />
            <p className="empty-text">{t('finished.empty')}</p>
          </div>
        )}

        {visibleItems.length === 0 && !showFinished && (
          <div className="empty">
            <Coco pose="sit" />
            <h2>{t('empty.title')}</h2>
            <p className="empty-text">{t('empty.text')}</p>
            <button type="button" className="main-button" onClick={() => onNavigate('add')}>
              {/* "First" is only true when there are no finished items either */}
              {t(items.length === 0 ? 'empty.addFirst' : 'list.add')}
            </button>
          </div>
        )}
      </main>

      <BottomBar screen={screen} onNavigate={onNavigate} />
    </>
  )
}
