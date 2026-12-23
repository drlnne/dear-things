import { t } from './i18n/index.js'
import './App.css'

export default function App() {
  return (
    <main className="app">
      <h1 className="app-title">{t('app.name')}</h1>
    </main>
  )
}
