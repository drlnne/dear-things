import { useEffect, useState } from 'react'
import { addUse, removeLastUse } from './calculations.js'
import { loadItems, saveItems } from './storage.js'
import AddItem from './AddItem.jsx'
import ItemList from './ItemList.jsx'
import './App.css'

const UNDO_TIME = 6000 // 6 seconds, in milliseconds

export default function App() {
  const [items, setItems] = useState(loadItems)
  // Which screen is showing: 'items', 'finished' or 'add'
  const [screen, setScreen] = useState('items')
  // The last +1, while it can still be undone: { itemId }, or null
  const [lastLog, setLastLog] = useState(null)

  // Start each screen from the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  // Each new +1 starts a 6 second timer. The returned function cancels the old one.
  useEffect(() => {
    if (!lastLog) return
    const timer = setTimeout(() => setLastLog(null), UNDO_TIME)
    return () => clearTimeout(timer)
  }, [lastLog])

  // Every change to the items goes through here, so nothing is shown without being saved
  function changeItems(newItems) {
    saveItems(newItems)
    setItems(newItems)
  }

  function goTo(newScreen) {
    setLastLog(null)
    setScreen(newScreen)
  }

  function addItem(item) {
    // The new item goes first, so it appears at the top of the list
    changeItems([item, ...items])
    goTo('items')
  }

  function logUse(itemId) {
    changeItems(items.map((item) => (item.id === itemId ? addUse(item) : item)))
    setLastLog({ itemId })
  }

  function undoLastLog() {
    changeItems(items.map((item) => (item.id === lastLog.itemId ? removeLastUse(item) : item)))
    setLastLog(null)
  }

  if (screen === 'add') {
    return <AddItem onSave={addItem} onCancel={() => goTo('items')} />
  }
  return (
    <ItemList
      items={items}
      screen={screen}
      lastLoggedItem={items.find((item) => item.id === lastLog?.itemId)}
      onNavigate={goTo}
      onLog={logUse}
      onUndo={undoLastLog}
    />
  )
}
