import { t } from './i18n/index.js'
import './LevelChip.css'

// The small colored label with a level's name: New, Familiar, Dear or Treasured
export default function LevelChip({ level }) {
  return <span className={`level-chip ${level}`}>{t(`level.${level}`)}</span>
}
