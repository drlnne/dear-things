import en from './en.json'
import fr from './fr.json'

const texts = { en, fr }

// The regions decide how numbers look: €12.50 in English, 12,50 € in French
const regions = { en: 'en-IE', fr: 'fr-FR' }

// English for now. Detecting and switching the language comes with US8.
const language = 'en'

// Finds a text by its key: t('form.name') gives "Name".
// If the key doesn't exist, it shows the key itself, so the mistake is easy to spot.
export function t(key) {
  return texts[language][key] ?? key
}

// Finds a text that depends on a number: "1 use" but "2 uses".
// The browser knows each language's rule and answers "one" or "other".
export function tCount(key, count) {
  const form = new Intl.PluralRules(language).select(count)
  return t(`${key}.${form}`).replace('{count}', count)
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
