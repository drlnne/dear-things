// Remembers if someone is moving around with the keyboard, for the outlines that need to know.
// A browser also outlines a menu after a tap, where the frame is only clutter.
const MOVING_KEYS = ['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
const page = document.documentElement

document.addEventListener(
  'keydown',
  (event) => {
    if (MOVING_KEYS.includes(event.key)) page.dataset.keyboard = 'yes'
  },
  true,
)

document.addEventListener('pointerdown', () => delete page.dataset.keyboard, true)
