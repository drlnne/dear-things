import { loadLanguage, saveLanguage } from '../storage.js'
import en from './en.json'
import fr from './fr.json'

const texts = { en, fr }

export const LANGUAGES = Object.keys(texts)

// The regions decide how numbers and dates look:
// €12.50 and Oct 3, 2026 in English, 12,50 € and 3 oct. 2026 in French
const regions = { en: 'en-US', fr: 'fr-FR' }

// The language chosen in Settings. Without a choice, the phone's language:
// French for any kind of French, such as fr-CA, and English for everything else.
function getStartLanguage() {
  const chosen = loadLanguage()
  if (LANGUAGES.includes(chosen)) return chosen
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

let language
applyLanguage(getStartLanguage())

// Also tells the browser, so screen readers pronounce the texts correctly
function applyLanguage(newLanguage) {
  language = newLanguage
  document.documentElement.lang = newLanguage
}

export function getLanguage() {
  return language
}

// Switches the language and remembers the choice
export function changeLanguage(newLanguage) {
  applyLanguage(newLanguage)
  saveLanguage(newLanguage)
}

// Finds a text by its key: t('form.name') gives "Name".
// If the key doesn't exist, it shows the key itself, so the mistake is easy to spot.
// Values fill the gaps: t('card.cost.use', { price: '€2.00' }) gives "€2.00 per use".
export function t(key, values = {}) {
  let text = texts[language][key] ?? key
  for (const name in values) {
    // Written as a function so an item name with a "$" in it is kept exactly as typed
    text = text.replace(`{${name}}`, () => values[name])
  }
  return text
}

// Finds a text that depends on a number: "1 use" but "2 uses".
// The browser knows each language's rule and answers "one" or "other".
export function tCount(key, count, values = {}) {
  const form = new Intl.PluralRules(language).select(count)
  return t(`${key}.${form}`, { count, ...values })
}

// 12.5 gives "12.50" in English and "12,50" in French
export function formatAmount(amount) {
  return amount.toLocaleString(regions[language], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  })
}

// "2026-10-03" gives "Oct 3, 2026"
export function formatDate(date) {
  return showDate(date, { day: 'numeric', month: 'short', year: 'numeric' })
}

// "2026-12-22" gives "Tue, Dec 22". The year is added only when it isn't this year.
export function formatDay(date) {
  const thisYear = String(new Date().getFullYear())
  const year = date.startsWith(thisYear) ? undefined : 'numeric'
  return showDate(date, { weekday: 'short', day: 'numeric', month: 'short', year })
}

// Our dates have no time, so UTC stops the time zone from moving them by a day
function showDate(date, options) {
  return new Date(date).toLocaleDateString(regions[language], { ...options, timeZone: 'UTC' })
}

// 12.5 gives "€12.50" in English and "12,50 €" in French
export function formatPrice(amount) {
  return amount.toLocaleString(regions[language], {
    style: 'currency',
    currency: 'EUR',
    useGrouping: false,
  })
}
