import { useEffect, useState } from 'react'
import { addUse, isTreasured, removeLastUse } from './calculations.js'
import { t } from './i18n/index.js'
import { loadItems, saveItems } from './storage.js'
import AddItem from './AddItem.jsx'
import Celebration from './Celebration.jsx'
import ItemDetails from './ItemDetails.jsx'
import ItemList from './ItemList.jsx'
import UndoMessage from './UndoMessage.jsx'
import './App.css'

const UNDO_TIME = 6000 // 6 seconds, in milliseconds

// The first screen. Every other screen opens on top of it.
const HOME = { screen: 'items' }

export default function App() {
  const [items, setItems] = useState(loadItems)
  // What is showing: { screen, from, itemId }
  // screen is 'items', 'finished', 'add' or 'details', and from is the screen underneath.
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

  function showView(newView) {
    setLastLog(null)
    setCelebratedId(null)
    setView(newView)
  }

  // The phone's back button: the browser hands us the view to go back to
  useEffect(() => {
    function handleBack(event) {
      showView(event.state ?? HOME)
    }
    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [])

  // Opens a screen on top of this one, and tells the browser, so Back can return here
  function open(newView) {
    window.history.pushState(newView, '')
    showView(newView)
  }

  // Our own back links do the same as the phone's back button
  function goBack() {
    showView(view.from === 'finished' ? { screen: 'finished', from: 'items' } : HOME)
    window.history.back()
  }

  // The three buttons in the bottom bar
  function navigate(screen) {
    if (screen === view.screen) return
    if (screen === 'items') {
      goBack()
    } else if (view.screen === 'finished') {
      // The form replaces Finished, so saving or canceling returns to Items
      const newView = { screen, from: 'items' }
      window.history.replaceState(newView, '')
      showView(newView)
    } else {
      open({ screen, from: 'items' })
    }
  }

  // Every change to the items goes through here, so nothing is shown without being saved
  function changeItems(newItems) {
    saveItems(newItems)
    setItems(newItems)
  }

  function addItem(item) {
    // The new item goes first, so it appears at the top of the list
    changeItems([item, ...items])
    goBack()
  }

  function logUse(itemId) {
    const before = items.find((item) => item.id === itemId)
    const after = addUse(before)
    changeItems(items.map((item) => (item.id === itemId ? after : item)))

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

  if (view.screen === 'add') {
    return <AddItem onSave={addItem} onCancel={goBack} />
  }

  const openItem = items.find((item) => item.id === view.itemId)
  const celebratedItem = items.find((item) => item.id === celebratedId)
  return (
    <>
      {openItem ? (
        <ItemDetails
          item={openItem}
          backLabel={t(view.from === 'finished' ? 'finished.title' : 'list.title')}
          onBack={goBack}
          onLog={logUse}
        />
      ) : (
        <ItemList
          items={items}
          screen={view.screen}
          onNavigate={navigate}
          onOpen={(itemId) => open({ screen: 'details', from: view.screen, itemId })}
          onLog={logUse}
        />
      )}
      <UndoMessage item={items.find((item) => item.id === lastLog?.itemId)} onUndo={undoLastLog} />
      {celebratedItem && <Celebration item={celebratedItem} onClose={closeCelebration} />}
    </>
  )
}
