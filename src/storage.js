// The only file that saves and loads data.
// To move to a database later, this is the only file to change.

const ITEMS_KEY = 'dear-things:items'

export function loadItems() {
  const saved = localStorage.getItem(ITEMS_KEY)
  return saved ? JSON.parse(saved) : []
}

// localStorage only stores text, so the list is turned into JSON text first
export function saveItems(items) {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items))
}
