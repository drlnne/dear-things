// The only file that saves and loads data.
// To move to a database later, this is the only file to change.

const ITEMS_KEY = 'dear-things:items'
const LANGUAGE_KEY = 'dear-things:language'
// index.html reads this one too, before the app starts
const WELCOMED_KEY = 'dear-things:welcomed'
const SORT_KEY = 'dear-things:sort'
// index.html reads this one too, before the app starts
const APPEARANCE_KEY = 'dear-things:appearance'

export function loadItems() {
  const saved = localStorage.getItem(ITEMS_KEY)
  return saved ? JSON.parse(saved) : []
}

// localStorage only stores text, so the list is turned into JSON text first
export function saveItems(items) {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items))
}

// The language chosen in Settings, or null if none was chosen yet
export function loadLanguage() {
  return localStorage.getItem(LANGUAGE_KEY)
}

export function saveLanguage(language) {
  localStorage.setItem(LANGUAGE_KEY, language)
}

// True once the welcome screens were finished or skipped
export function loadWelcomed() {
  return localStorage.getItem(WELCOMED_KEY) !== null
}

export function saveWelcomed() {
  localStorage.setItem(WELCOMED_KEY, 'yes')
}

// The order of "My things", or null if none was chosen yet
export function loadSort() {
  return localStorage.getItem(SORT_KEY)
}

export function saveSort(sort) {
  localStorage.setItem(SORT_KEY, sort)
}

// "auto", "light" or "dark", or null if none was chosen yet
export function loadAppearance() {
  return localStorage.getItem(APPEARANCE_KEY)
}

export function saveAppearance(appearance) {
  localStorage.setItem(APPEARANCE_KEY, appearance)
}
