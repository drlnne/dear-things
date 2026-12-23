import { useEffect, useState } from 'react'
import {
  addUse,
  finishItem,
  getTotalPoints,
  isTreasured,
  reactivateItem,
  removeLastUse,
} from './calculations.js'
import { changeLanguage, getLanguage, t } from './i18n/index.js'
import { loadItems, saveItems } from './storage.js'
import Celebration from './Celebration.jsx'
import DeleteQuestion from './DeleteQuestion.jsx'
import FinishedReward from './FinishedReward.jsx'
import ItemDetails from './ItemDetails.jsx'
import ItemForm from './ItemForm.jsx'
import ItemList from './ItemList.jsx'
import Settings from './Settings.jsx'
import TrophyShelf from './TrophyShelf.jsx'
import UndoMessage from './UndoMessage.jsx'
import './App.css'

const UNDO_TIME = 6000 // 6 seconds, in milliseconds

// The first screen. Every other screen opens on top of it.
const HOME = { screen: 'items' }

// What a back link says, when it doesn't return to My things
const BACK_LABELS = { finished: 'finished.title', shelf: 'shelf.title' }

export default function App() {
  const [items, setItems] = useState(loadItems)
  const [language, setLanguage] = useState(getLanguage)
  // What is showing: { screen, itemId, askDelete, from }
  // screen is 'items', 'finished', 'add', 'details', 'edit', 'reward', 'settings' or 'shelf'.
  // askDelete is true while the delete question is open on top of 'edit'.
  // from is the view underneath, the one Back returns to.
  // The browser remembers it too (history.state), so a reload stays on the same screen.
  const [view, setView] = useState(window.history.state?.screen ? window.history.state : HOME)
  // The last +1, while it can still be undone: { itemId }, or null
  const [lastLog, setLastLog] = useState(null)
  // The id of the item being celebrated, or null
  const [celebratedId, setCelebratedId] = useState(null)

  // Start each screen from the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view.screen, view.itemId])

  // Each new +1 starts a 6 second timer. The returned function cancels the old one.
  useEffect(() => {
    if (!lastLog) return
    const timer = setTimeout(() => setLastLog(null), UNDO_TIME)
    return () => clearTimeout(timer)
  }, [lastLog])

  function showView(newView, swiped = false) {
    document.body.classList.toggle('swiped', swiped)
    setLastLog(null)
    setCelebratedId(null)
    setView(newView)
  }

  // The phone's back button: the browser hands us the view to go back to
  useEffect(() => {
    function handleBack(event) {
      showView(event.state ?? HOME, event.hasUAVisualTransition === true)
    }
    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [])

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
    const item = { id: String(Date.now()), ...values, loggedUses: [], status: 'active' }
    // The new item goes first, so it appears at the top of the list
    changeItems([item, ...items])
    goBack()
  }

  // The new values replace the old ones. Everything else, like the logged uses, stays.
  function editItem(values) {
    changeItems(items.map((item) => (item.id === view.itemId ? { ...item, ...values } : item)))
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
    if (!isTreasured(before) && isTreasured(after)) {
      setLastLog(null)
      setCelebratedId(itemId)
    } else {
      setLastLog({ itemId })
    }
  }

  // The celebration covers the Undo message, so its 6 seconds start afterwards
  function closeCelebration() {
    setLastLog({ itemId: celebratedId })
    setCelebratedId(null)
  }

  function undoLastLog() {
    changeItems(items.map((item) => (item.id === lastLog.itemId ? removeLastUse(item) : item)))
    setLastLog(null)
  }

  // Changing the state makes React draw every text again, now in the new language
  function switchLanguage(newLanguage) {
    changeLanguage(newLanguage)
    setLanguage(newLanguage)
  }

  const backLabel = t(BACK_LABELS[view.from?.screen] ?? 'list.title')

  if (view.screen === 'settings') {
    return (
      <Settings
        items={items}
        language={language}
        backLabel={backLabel}
        onBack={goBack}
        onChangeLanguage={switchLanguage}
        onRestore={changeItems}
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
    return <ItemForm onSave={addItem} onCancel={goBack} />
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

  const celebratedItem = items.find((item) => item.id === celebratedId)
  return (
    <>
      {openItem ? (
        <ItemDetails
          item={openItem}
          backLabel={backLabel}
          onBack={goBack}
          onEdit={() => open({ screen: 'edit', itemId: openItem.id, from: view })}
          onLog={logUse}
          onFinish={() => finish(openItem)}
          onReactivate={() => changeItem(reactivateItem(openItem))}
        />
      ) : (
        <ItemList
          items={items}
          screen={view.screen === 'finished' ? 'finished' : 'items'}
          onNavigate={navigate}
          onOpen={(itemId) => open({ screen: 'details', itemId, from: view })}
          onOpenSettings={() => open({ screen: 'settings', from: view })}
          onOpenShelf={() => open({ screen: 'shelf', from: view })}
          onLog={logUse}
        />
      )}
      <UndoMessage item={items.find((item) => item.id === lastLog?.itemId)} onUndo={undoLastLog} />
      {celebratedItem && (
        <Celebration
          item={celebratedItem}
          totalPoints={getTotalPoints(items)}
          onClose={closeCelebration}
        />
      )}
    </>
  )
}
