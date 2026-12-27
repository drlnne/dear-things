import { getTotalUses } from './calculations.js'
import { getProgressText } from './itemText.js'
import { useRise } from './useRise.js'
import './ProgressText.css'

// "59 of 60 wears". It bounces once after each new use.
export default function ProgressText({ item }) {
  const rise = useRise(getTotalUses(item))
  return (
    <span key={rise} className={rise > 0 ? 'progress-text bounces' : 'progress-text'}>
      {getProgressText(item)}
    </span>
  )
}
