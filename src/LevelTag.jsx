import { LEVELS, getLevel } from './calculations.js'
import { useRise } from './useRise.js'
import Icon from './Icon.jsx'
import './LevelTag.css'

// The mark in the corner. New and Familiar don't have one.
const MARKS = { dear: 'heart', treasured: 'star' }

// The item's blob, decorated by level: a stitched ring from Familiar on,
// a heart at Dear and a star at Treasured. small is the size for the cards in the list.
//
// When a use makes the item Familiar, the ring sews itself. At Dear, the heart pops in.
// Treasured has its own celebration. justRose plays that moment right away, for a screen
// that opens after the use.
export default function LevelTag({ item, small = false, justRose = false }) {
  const level = getLevel(item)
  const mark = MARKS[level]
  const rise = useRise(LEVELS.indexOf(level))
  const plays = rise > 0 || justRose

  const classes = ['level-tag', level]
  if (small) classes.push('small')
  if (justRose) classes.push('waits')

  return (
    <span className={classes.join(' ')}>
      <span className={`level-tag-blob category-${item.category}`}>
        <Icon name={item.category} size={small ? 24 : 38} />
        {/* The key draws the ring and the mark from scratch, which starts their movement */}
        {level !== 'new' && (
          <span
            key={rise}
            className={plays && level === 'familiar' ? 'level-tag-ring sews' : 'level-tag-ring'}
          />
        )}
      </span>
      {mark && (
        <span
          key={rise}
          className={plays && level === 'dear' ? 'level-tag-mark pops' : 'level-tag-mark'}
        >
          <Icon name={mark} size={small ? 14 : 20} />
        </span>
      )}
    </span>
  )
}
