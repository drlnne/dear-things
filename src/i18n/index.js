import en from './en.json'
import fr from './fr.json'

const texts = { en, fr }

// English for now. Detecting and switching the language comes with US8.
const language = 'en'

// Finds a text by its key: t('app.name') gives "Dear Things".
// If the key doesn't exist, it shows the key itself, so the mistake is easy to spot.
export function t(key) {
  return texts[language][key] ?? key
}
