// The shared styles come first, so each screen's own styles can change them
import './App.css'
import { useEffect, useState } from 'react'
import {
  addUse,
  finishItem,
  getLevel,
  getNewLevel,
  getToday,
  getTotalPoints,
  getUnit,
  isTreasured,
  reactivateItem,
  removeLastUse,
} from './calculations.js'
import { addSuggestedUses, changeRhythm, skipRestDays } from './rhythm.js'
import { isResting } from './seasons.js'
import { changeLanguage, getLanguage, t, tCount } from './i18n/index.js'
import { SORTS } from './sorting.js'
import { allowRefresh } from './offline/startOffline.js'
import { loadItems, loadSort, loadWelcomed, saveItems, saveSort, saveWelcomed } from './storage.js'
import Celebration from './Celebration.jsx'
import CheckInWindow from './CheckInWindow.jsx'
import DeleteQuestion from './DeleteQuestion.jsx'
import Estimate from './Estimate.jsx'
import FinishedReward from './FinishedReward.jsx'
import Frame from './Frame.jsx'
import ItemDetails from './ItemDetails.jsx'
import ItemForm from './ItemForm.jsx'
import ItemList from './ItemList.jsx'
import LogToday from './LogToday.jsx'
import Opening from './Opening.jsx'
import Settings from './Settings.jsx'
import TodaySummary from './TodaySummary.jsx'
import TrophyShelf from './TrophyShelf.jsx'
import UndoMessage from './UndoMessage.jsx'
import Welcome from './Welcome.jsx'
import Why from './Why.jsx'

const UNDO_TIME = 6000 // 6 seconds, in milliseconds

// The first screen. Every other screen opens on top of it.
const HOME = { screen: 'items' }

// On these screens nothing is being typed or chosen, so the app may refresh itself there
const CALM_SCREENS = ['items', 'finished', 'details', 'shelf', 'why']

// What a back link says, when it doesn't return to My things
const BACK_LABELS = {
  finished: 'finished.title',
  shelf: 'shelf.title',
  settings: 'settings.title',
  welcome: 'welcome.back',
}

// The app in its column, with the frame around it
export default function App() {
  const [language, setLanguage] = useState(getLanguage)
  // index.html already decided if Coco shows first, before anything was drawn
  const [saysHello, setSaysHello] = useState('hello' in document.documentElement.dataset)

  // Changing the state makes React draw every text again, now in the new language
  function switchLanguage(newLanguage) {
    changeLanguage(newLanguage)
    setLanguage(newLanguage)
  }

  return (
    <>
      <Frame />
      <div className="column">
        <Screens language={language} onChangeLanguage={switchLanguage} />
      </div>
      {saysHello && <Opening onDone={() => setSaysHello(false)} />}
    </>
  )
}

// Everything the app remembers while it is open, and the screen that shows
function Screens({ language, onChangeLanguage }) {
  const [items, setItems] = useState(loadItems)
  // False the first time the app is opened. People who already have items don't need a welcome.
  const [welcomed, setWelcomed] = useState(() => loadWelcomed() || items.length > 0)
  // What is showing: { screen, itemId, askDelete, askCheckIn, step, from }
  // screen is 'welcome', 'items', 'finished', 'add', 'details', 'edit', 'reward', 'settings',
  // 'shelf', 'why', 'today', 'summary' or 'estimate'.
  // askDelete is true while the delete question is open on top of 'edit'.
  // askCheckIn is true while the check-in is open on top of 'details'.
  // step is the number of the welcome screen, from 1 to 3.
  // from is the view underneath, the one Back returns to.
  // The browser remembers it too (history.state), so a reload stays on the same screen.
  const [view, setView] = useState(window.history.state?.screen ? window.history.state : HOME)
  // The last logged uses, while they can still be undone, or null:
  // { itemId, movedUp } after a +1, { before, uses, movedUp } after adding suggested uses,
  // or { before, fromToday } after "Log today".
  // before holds those items as they were, movedUp the ids of items that got a new level.
  const [lastLog, setLastLog] = useState(null)
  // The items to celebrate, one after the other, or null: { ids, log }
  // log becomes the lastLog above once the celebrations are over
  const [celebration, setCelebration] = useState(null)
  // What "Log today" just logged, while its two screens are open, or null: { before }
  // before holds the logged items as they were, so Edit can replace the log
  const [todayLog, setTodayLog] = useState(null)
  // What was typed on the add form when the estimate opened, or null.
  // It fills the form again on the way back.
  const [draft, setDraft] = useState(null)
  // The order of "My things" is saved. The category filter is not, so a forgotten filter
  // can never make things look lost.
  const [sort, setSort] = useState(() => loadSort() ?? SORTS[0])
  const [category, setCategory] = useState('all')
  // The "Resting" group: true or false after you open or close it, null before that.
  // It is remembered here, so it stays open while you look at one of its things.
  const [restingOpen, setRestingOpen] = useState(null)
  const [today, setToday] = useState(getToday)

  // Phones keep the app open in the background for days. Coming back on a new day
  // draws the screen again, so new suggestions and "yesterday" are up to date.
  useEffect(() => {
    const checkDay = () => setToday(getToday())
    document.addEventListener('visibilitychange', checkDay)
    return () => document.removeEventListener('visibilitychange', checkDay)
  }, [])

  // A new day counts as opening the app again
  useEffect(() => {
    setCategory('all')
    setRestingOpen(null)
  }, [today])

  // Start each screen from the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view.screen, view.itemId, view.step])

  useEffect(() => {
    if (welcomed) saveWelcomed()
  }, [welcomed])

  // A new version waits while something is still open: an Undo message, a celebration
  // or the check-in
  useEffect(() => {
    const isCalm = CALM_SCREENS.includes(view.screen) && !view.askCheckIn
    allowRefresh(welcomed && isCalm && !lastLog && !celebration)
  }, [welcomed, view.screen, view.askCheckIn, lastLog, celebration])

  // Each new +1 starts a 6 second timer. The returned function cancels the old one.
  useEffect(() => {
    if (!lastLog) return
    const timer = setTimeout(() => setLastLog(null), UNDO_TIME)
    return () => clearTimeout(timer)
  }, [lastLog])

  function showView(newView, swiped = false) {
    document.body.classList.toggle('swiped', swiped)
    // Leaving "Log today" after logging something: it can still be undone from the list
    const leavesToday = !['today', 'summary'].includes(newView.screen)
    setLastLog(leavesToday && todayLog ? { before: todayLog.before, fromToday: true } : null)
    setCelebration(null)
    if (leavesToday) setTodayLog(null)
    if (!['add', 'estimate'].includes(newView.screen)) setDraft(null)
    setView(newView)
  }

  // The phone's back button: the browser hands us the view to go back to.
  // [todayLog] keeps this function up to date with what was just logged.
  useEffect(() => {
    function handleBack(event) {
      showView(event.state ?? HOME, event.hasUAVisualTransition === true)
    }
    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [todayLog])

  // Opens a screen on top of this one, and tells the browser, so Back can return here
  function open(newView) {
    window.history.pushState(newView, '')
    showView(newView)
  }

  // Swaps this screen for another one, so Back skips the old one
  function replace(newView) {
    window.history.replaceState(newView, '')
    showView(newView)
  }

  // Our own back links do the same as the phone's back button
  function goBack() {
    showView(view.from ?? HOME)
    window.history.back()
  }

  // Closes "Log today". Only the browser goes back here, and handleBack shows the list.
  // Showing it twice, like goBack does, would remove the Undo message right away.
  function closeToday() {
    window.history.back()
  }

  // Goes back past all the welcome screens, so Back never returns to them
  function finishWelcome(screen) {
    setWelcomed(true)
    if (screen === 'add') {
      // Going back takes the browser a moment. The form opens on top of the list right after.
      window.addEventListener('popstate', () => open({ screen: 'add', from: HOME }), {
        once: true,
      })
    } else {
      showView(HOME)
    }
    window.history.go(1 - view.step)
  }

  // The three buttons in the bottom bar
  function navigate(screen) {
    if (screen === view.screen) return
    if (screen === 'items') {
      goBack()
    } else if (view.screen === 'finished') {
      // The form replaces Finished, so saving or canceling returns to Items
      replace({ screen, from: HOME })
    } else {
      open({ screen, from: HOME })
    }
  }

  // Every change to the items goes through here, so nothing is shown without being saved
  function changeItems(newItems) {
    saveItems(newItems)
    setItems(newItems)
  }

  // Swaps one item for its changed version
  function changeItem(newItem) {
    changeItems(items.map((item) => (item.id === newItem.id ? newItem : item)))
  }

  function addItem(values) {
    const item = {
      id: String(Date.now()),
      ...values,
      rhythm: changeRhythm(undefined, values.rhythm),
      loggedUses: [],
      status: 'active',
    }
    // The new item goes first, so it appears at the top of the list
    changeItems([item, ...items])
    // Otherwise the filter or the closed group could hide the new item
    setCategory('all')
    if (isResting(item)) setRestingOpen(true)
    goBack()
  }

  // The new values replace the old ones. Everything else, like the logged uses, stays.
  function editItem(values) {
    const item = items.find((item) => item.id === view.itemId)
    const rhythm = item.season === values.season ? item.rhythm : skipRestDays(item)
    const newItem = { ...item, ...values, rhythm: changeRhythm(rhythm, values.rhythm) }
    changeItem(newItem)
    if (isResting(newItem)) setRestingOpen(true)
    goBack()
  }

  // The uses are stored inside the item, so they are removed with it
  function deleteItem() {
    changeItems(items.filter((item) => item.id !== view.itemId))
    // Three steps back: from the question to the form, the details, then the list
    showView(view.from.from.from)
    window.history.go(-3)
  }

  // The reward takes the place of the details, so closing it returns to the list
  function finish(item) {
    changeItem(finishItem(item))
    replace({ screen: 'reward', itemId: item.id, from: view.from })
  }

  function undoFinish(item) {
    changeItem(reactivateItem(item))
    replace({ screen: 'details', itemId: item.id, from: view.from })
  }

  function logUse(itemId) {
    const before = items.find((item) => item.id === itemId)
    const after = addUse(before)
    changeItem(after)

    // Celebrate only when this very tap reaches the goal
    const reachedGoal = !isTreasured(before) && isTreasured(after)
    celebrate(reachedGoal ? [itemId] : [], { itemId, movedUp: getMovedUp([before], [after]) })
  }

  // Adds the uses confirmed on the suggestion card. counts is { itemId: uses }.
  function addSuggestions(counts) {
    const before = items.filter((item) => item.id in counts)
    const after = before.map((item) => addSuggestedUses(item, counts[item.id]))
    changeItems(items.map((item) => after.find((changed) => changed.id === item.id) ?? item))

    const reachedGoal = after.filter((item, i) => !isTreasured(before[i]) && isTreasured(item))
    const uses = Object.values(counts).reduce((total, count) => total + count, 0)
    celebrate(
      reachedGoal.map((item) => item.id),
      { before, uses, movedUp: getMovedUp(before, after) },
    )
  }

  // The ids of the items that moved up a level.
  // Treasured is left out, because it already gets a celebration.
  function getMovedUp(before, after) {
    return after
      .filter((item, i) => {
        const level = getNewLevel(before[i], item)
        return level !== null && level !== 'treasured'
      })
      .map((item) => item.id)
  }

  // Logs one use today for each of these items. After Edit, the first log is taken back
  // before the new one is added, so nothing counts twice.
  function logToday(ids) {
    const start = items.map(
      (item) => todayLog?.before.find((old) => old.id === item.id) ?? item,
    )
    changeItems(start.map((item) => (ids.includes(item.id) ? addUse(item) : item)))
    setTodayLog({ before: start.filter((item) => ids.includes(item.id)) })
    replace({ screen: 'summary', from: view.from })
  }

  // Shows a celebration for each of these items, then the Undo message.
  // A celebration covers that message, so its 6 seconds only start afterwards.
  function celebrate(ids, log) {
    setCelebration(ids.length > 0 ? { ids, log } : null)
    setLastLog(ids.length > 0 ? null : log)
  }

  function undoLastLog() {
    const { itemId, before } = lastLog
    changeItems(
      items.map((item) => {
        if (before) return before.find((old) => old.id === item.id) ?? item
        return item.id === itemId ? removeLastUse(item) : item
      }),
    )
    setLastLog(null)
  }

  function getUndoMessage() {
    if (!lastLog) return null
    if (lastLog.fromToday) {
      const { before } = lastLog
      return before.length === 1
        ? { title: before[0].name, text: t(`log.done.${getUnit(before[0])}`) }
        : { title: tCount('today.logged', before.length) }
    }
    const { before, uses, movedUp } = lastLog
    const item = items.find((item) => item.id === (movedUp[0] ?? lastLog.itemId))
    const newLevel = movedUp.length > 0 && t('log.newLevel', { level: t(`level.${getLevel(item)}`) })

    if (before) {
      const added = tCount('rhythm.added', uses)
      if (movedUp.length === 0) return { title: t('rhythm.done'), text: added }
      if (movedUp.length === 1) return { title: added, text: `${item.name} · ${newLevel}` }
      return { title: added, text: t('log.movedUp', { count: movedUp.length }) }
    }
    return { title: item.name, text: newLevel || t(`log.done.${getUnit(item)}`) }
  }

  // A closed group may open by itself again, when the new category only has resting things
  function changeCategory(newCategory) {
    setCategory(newCategory)
    setRestingOpen(restingOpen || null)
  }

  function changeSort(newSort) {
    saveSort(newSort)
    setSort(newSort)
  }

  function restoreItems(newItems) {
    changeItems(newItems)
    setCategory('all')
    setRestingOpen(null)
  }

  const backLabel = t(BACK_LABELS[view.from?.screen] ?? 'list.title')

  // Comes before the welcome, because its second screen links to this page
  if (view.screen === 'why') {
    return <Why backLabel={backLabel} onBack={goBack} />
  }

  if (!welcomed) {
    // The first screen has no step yet
    const step = view.step ?? 1
    return (
      <Welcome
        step={step}
        language={language}
        onNext={() => open({ screen: 'welcome', step: step + 1, from: view })}
        onBack={goBack}
        onChangeLanguage={onChangeLanguage}
        onFinish={finishWelcome}
        onOpenWhy={() => open({ screen: 'why', from: view })}
      />
    )
  }

  if (view.screen === 'settings') {
    return (
      <Settings
        items={items}
        language={language}
        backLabel={backLabel}
        onBack={goBack}
        onChangeLanguage={onChangeLanguage}
        onRestore={restoreItems}
        onOpenWhy={() => open({ screen: 'why', from: view })}
      />
    )
  }

  if (view.screen === 'shelf') {
    return (
      <TrophyShelf
        items={items}
        backLabel={backLabel}
        onBack={goBack}
        onOpen={(itemId) => open({ screen: 'details', itemId, from: view })}
      />
    )
  }

  if (view.screen === 'add') {
    return (
      <ItemForm
        draft={draft}
        onSave={addItem}
        onCancel={goBack}
        onEstimate={(form) => {
          open({ screen: 'estimate', from: view })
          setDraft(form)
        }}
      />
    )
  }

  if (view.screen === 'estimate') {
    return (
      <Estimate
        draft={draft}
        onBack={goBack}
        onBought={(form) => {
          // Back to the add form, now filled in with the estimate
          goBack()
          setDraft(form)
        }}
      />
    )
  }

  if (view.screen === 'today') {
    return (
      <LogToday
        items={items}
        startIds={todayLog ? todayLog.before.map((item) => item.id) : []}
        onClose={closeToday}
        onLog={logToday}
      />
    )
  }

  // Not found when the browser's Forward button returns to a deleted item: then the list shows
  const openItem = items.find((item) => item.id === view.itemId)

  if (view.screen === 'edit' && openItem) {
    return (
      <>
        <ItemForm
          item={openItem}
          onSave={editItem}
          onCancel={goBack}
          onDelete={() => open({ ...view, askDelete: true, from: view })}
        />
        {view.askDelete && (
          <DeleteQuestion item={openItem} onKeep={goBack} onDelete={deleteItem} />
        )}
      </>
    )
  }

  // If the item was brought back since, its details show instead
  if (view.screen === 'reward' && openItem?.status === 'finished') {
    return (
      <FinishedReward
        item={openItem}
        items={items}
        onUndo={() => undoFinish(openItem)}
        onClose={goBack}
      />
    )
  }

  const celebratedItem = items.find((item) => item.id === celebration?.ids[0])
  const celebrationWindow = celebratedItem && (
    <Celebration
      // The key opens a new window for each item
      key={celebratedItem.id}
      item={celebratedItem}
      totalPoints={getTotalPoints(items)}
      onClose={() => celebrate(celebration.ids.slice(1), celebration.log)}
    />
  )

  // Without a todayLog, for example after a reload, the list shows instead
  if (view.screen === 'summary' && todayLog) {
    return (
      <>
        <TodaySummary
          items={items}
          before={todayLog.before}
          onCelebrate={(itemId) => celebrate([itemId], null)}
          onEdit={() => replace({ screen: 'today', from: view.from })}
          onDone={closeToday}
        />
        {celebrationWindow}
      </>
    )
  }

  return (
    <>
      {openItem ? (
        <ItemDetails
          item={openItem}
          backLabel={backLabel}
          onBack={goBack}
          onEdit={() => open({ screen: 'edit', itemId: openItem.id, from: view })}
          onOpenCheckIn={() => open({ ...view, askCheckIn: true, from: view })}
          onLog={logUse}
          onFinish={() => finish(openItem)}
          onReactivate={() => changeItem(reactivateItem(openItem))}
        />
      ) : (
        <ItemList
          items={items}
          screen={view.screen === 'finished' ? 'finished' : 'items'}
          today={today}
          category={category}
          sort={sort}
          restingOpen={restingOpen}
          onChangeCategory={changeCategory}
          onChangeSort={changeSort}
          onToggleResting={setRestingOpen}
          onNavigate={navigate}
          onOpen={(itemId) => open({ screen: 'details', itemId, from: view })}
          onOpenSettings={() => open({ screen: 'settings', from: view })}
          onOpenShelf={() => open({ screen: 'shelf', from: view })}
          onOpenToday={() => open({ screen: 'today', from: view })}
          onLog={logUse}
          onAddSuggestions={addSuggestions}
        />
      )}
      {openItem && view.askCheckIn && (
        <CheckInWindow
          item={openItem}
          onChange={(answer) => changeItem({ ...openItem, ...answer })}
          onClose={goBack}
        />
      )}
      <UndoMessage message={getUndoMessage()} onUndo={undoLastLog} />
      {celebrationWindow}
    </>
  )
}
