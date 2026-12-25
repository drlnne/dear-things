import { t, tCount } from './i18n/index.js'
import { getLongLife } from './longLife.js'
import Leaf from './Leaf.jsx'
import './LongLife.css'

// The small leaf and its line in an item's details
export default function LongLife({ item }) {
  const longLife = getLongLife(item)
  if (longLife === null) return null

  const { growth, line, count } = longLife
  const key = `longLife.${line}`
  return (
    <p className="long-life">
      <Leaf growth={growth} />
      {count === undefined ? t(key) : tCount(key, count)}
    </p>
  )
}
