import en from './en.json'
import fr from './fr.json'

const texts = { en, fr }

// The regions decide how numbers look: €12.50 in English, 12,50 € in French
const regions = { en: 'en-IE', fr: 'fr-FR' }

// English for now. Detecting and switching the language comes with US8.
const language = 'en'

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

// 12.5 gives "€12.50" in English and "12,50 €" in French
export function formatPrice(amount) {
  return amount.toLocaleString(regions[language], {
    style: 'currency',
    currency: 'EUR',
    useGrouping: false,
  })
}
