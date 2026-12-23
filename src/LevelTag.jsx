import { getLevel } from './calculations.js'
import Icon from './Icon.jsx'
import './LevelTag.css'

// The mark in the corner. New and Familiar don't have one.
const MARKS = { dear: 'heart', treasured: 'star' }

// The item's blob, decorated by level: a stitched ring from Familiar on,
// a heart at Dear and a star at Treasured
export default function LevelTag({ item }) {
  const level = getLevel(item)
  const mark = MARKS[level]

  return (
    <span className={`level-tag ${level}`}>
      <span className={`level-tag-blob category-${item.category}`}>
        <Icon name={item.category} size={38} />
      </span>
      {mark && (
        <span className="level-tag-mark">
          <Icon name={mark} size={20} />
        </span>
      )}
    </span>
  )
}
