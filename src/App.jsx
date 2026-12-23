import { useEffect, useState } from 'react'
import { loadItems, saveItems } from './storage.js'
import AddItem from './AddItem.jsx'
import ItemList from './ItemList.jsx'
import './App.css'

export default function App() {
  const [items, setItems] = useState(loadItems)
  // Which screen is showing: 'items', 'finished' or 'add'
  const [screen, setScreen] = useState('items')

  // Start each screen from the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  function addItem(item) {
    // The new item goes first, so it appears at the top of the list
    const newItems = [item, ...items]
    saveItems(newItems)
    setItems(newItems)
    setScreen('items')
  }

  if (screen === 'add') {
    return <AddItem onSave={addItem} onCancel={() => setScreen('items')} />
  }
  return <ItemList items={items} screen={screen} onNavigate={setScreen} />
}
