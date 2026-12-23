import { getProgress, isTreasured } from './calculations.js'
import './ProgressBar.css'

// The bar toward the treasure goal. It turns green once the item is Treasured.
// The text next to it says the same in words, so screen readers skip the bar.
export default function ProgressBar({ item }) {
  return (
    <div className="progress" aria-hidden="true">
      <div
        className={isTreasured(item) ? 'progress-fill treasured' : 'progress-fill'}
        style={{ width: `${getProgress(item) * 100}%` }}
      />
    </div>
  )
}
