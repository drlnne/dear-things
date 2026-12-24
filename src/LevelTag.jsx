import { getLevel } from './calculations.js'
import Icon from './Icon.jsx'
import './LevelTag.css'

// The mark in the corner. New and Familiar don't have one.
const MARKS = { dear: 'heart', treasured: 'star' }

// The item's blob, decorated by level: a stitched ring from Familiar on,
// a heart at Dear and a star at Treasured. small is the size for the cards in the list.
export default function LevelTag({ item, small = false }) {
  const level = getLevel(item)
  const mark = MARKS[level]

  return (
    <span className={`level-tag ${level}${small ? ' small' : ''}`}>
      <span className={`level-tag-blob category-${item.category}`}>
        <Icon name={item.category} size={small ? 24 : 38} />
      </span>
      {mark && (
        <span className="level-tag-mark">
          <Icon name={mark} size={small ? 14 : 20} />
        </span>
      )}
    </span>
  )
}
