import { loadAppearance, saveAppearance } from './storage.js'

// Light or dark (US23). "auto" follows the phone, the other two override it.
export const APPEARANCES = ['auto', 'light', 'dark']

// Knows if the phone is set to dark, and tells us when that changes
const phoneIsDark = window.matchMedia('(prefers-color-scheme: dark)')

const saved = loadAppearance()
let appearance = APPEARANCES.includes(saved) ? saved : 'auto'

showAppearance()
phoneIsDark.addEventListener('change', showAppearance)

// Tells the page which colors to use. The colors themselves are in tokens.css.
function showAppearance() {
  const isDark = appearance === 'auto' ? phoneIsDark.matches : appearance === 'dark'
  const page = document.documentElement
  page.dataset.appearance = isDark ? 'dark' : 'light'

  // The phone's top bar gets the color of the background
  const background = getComputedStyle(page).getPropertyValue('--color-background').trim()
  for (const tag of document.querySelectorAll('meta[name="theme-color"]')) tag.content = background
}

export function getAppearance() {
  return appearance
}

// Switches right away and remembers the choice
export function changeAppearance(newAppearance) {
  appearance = newAppearance
  saveAppearance(newAppearance)
  showAppearance()
}
