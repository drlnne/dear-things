import { useState } from 'react'

// Notices when a number goes up while it is on screen, so something can move once (US32).
// Gives 0 when nothing should play: at first, and after the number went down, like with Undo.
// Each time it goes up, it gives a new number. Used as a key, that starts the movement again.
export function useRise(value) {
  const [last, setLast] = useState({ value, count: 0, isUp: false })
  if (value !== last.value) {
    const isUp = value > last.value
    // React draws again right away with this new state, before anything shows
    setLast({ value, count: last.count + 1, isUp })
  }
  return last.isUp ? last.count : 0
}
